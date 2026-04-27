

export const extractViewBox = (svgText) => {
  const vbMatch = svgText.match(/viewBox=["']([^"']+)["']/);
  if (vbMatch) {
    const parts = vbMatch[1].trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4) {
      return {
        minX: parts[0], minY: parts[1],
        width: parts[2], height: parts[3],
        viewBox: vbMatch[1],
      };
    }
  }
  const wMatch = svgText.match(/\bwidth=["']([0-9.]+)/);
  const hMatch = svgText.match(/\bheight=["']([0-9.]+)/);
  const w = wMatch ? parseFloat(wMatch[1]) : 512;
  const h = hMatch ? parseFloat(hMatch[1]) : 512;
  return { minX: 0, minY: 0, width: w, height: h, viewBox: `0 0 ${w} ${h}` };
};

/* ── CSS Class Parser ─────────────────────────────────────── */
/**
 * Extract CSS class definitions from <style> tags in SVG.
 * Returns: { '.st0': { fill: '#fff', ... }, '.st1': { fill: 'black', ... } }
 */
const parseSvgStyles = (svgText) => {
  const styleMap = {};

  // Extract content of <style> tags
  const styleMatch = svgText.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
  if (!styleMatch) return styleMap;

  const css = styleMatch[1];

  // Parse each CSS rule: .className { prop: value; ... }
  const ruleRe = /\.([^{]+)\{([^}]*)\}/g;
  let m;
  while ((m = ruleRe.exec(css)) !== null) {
    const className = '.' + m[1].trim();
    const declarations = m[2];
    const props = {};

    // Parse declarations: fill:#fff; stroke:none; etc.
    const declRe = /([\w-]+)\s*:\s*([^;]+)/g;
    let d;
    while ((d = declRe.exec(declarations)) !== null) {
      props[d[1].trim()] = d[2].trim();
    }

    styleMap[className] = props;
  }

  return styleMap;
};

/**
 * Given an element's class attribute value, merge all matching
 * CSS class rules into one style object (later classes win).
 * E.g. class="st0 st2" → merge st0 props + st2 props
 */
const resolveClassStyles = (classAttr, styleMap) => {
  if (!classAttr) return {};
  const merged = {};
  const classes = classAttr.trim().split(/\s+/);
  for (const cls of classes) {
    const key = '.' + cls;
    if (styleMap[key]) {
      Object.assign(merged, styleMap[key]);
    }
  }
  return merged;
};

/* ── Fill helpers ─────────────────────────────────────────── */
const isBlackFill = (val) => {
  if (!val) return false;
  const v = val.trim().toLowerCase();
  if (v === 'black' || v === '#000' || v === '#000000') return true;
  if (/^rgba?\(\s*0\s*,\s*0\s*,\s*0[\s,)]/i.test(v)) return true;
  return false;
};

const isWhiteFill = (val) => {
  if (!val) return false;
  const v = val.trim().toLowerCase();
  return (
    v === 'white' || v === '#fff' || v === '#ffffff' ||
    /^rgba?\(\s*255\s*,\s*255\s*,\s*255[\s,)]/i.test(v)
  );
};

/**
 * Resolve fill:
 *  - 'none'  → '#FFFFFF' (colorable, transparent bg)
 *  - black   → keep black (outline)
 *  - white   → keep white (colorable)
 *  - null    → SVG default = black (outline)
 *  - other   → '#FFFFFF'
 */
const resolveFill = (fill) => {
  if (fill === null || fill === undefined) return 'black'; // SVG default
  const v = fill.trim().toLowerCase();
  if (v === 'none') return '#FFFFFF';
  if (isBlackFill(fill)) return 'black';
  if (isWhiteFill(fill)) return '#FFFFFF';
  return '#FFFFFF';
};

// const isOutlineFill = (fill) => {
//   if (fill === null || fill === undefined) return true; // SVG default = black
//   return isBlackFill(fill);
// };
const isOutlineFill = (rawFill, attrs, classStyles, parent) => {
  // Outline tab hoga jab:
  // 1. fill="none"
  // 2. Ya sirf stroke ho aur fill na ho
  if (rawFill === 'none') return true;

  // Agar explicit fill black hai → outline nahi
  return false;
};
/* ── Attribute parser ─────────────────────────────────────── */
const parseAttrs = (attrStr = '') => {
  const attrs = {};
  const re = /([\w-]+)=["']([^"']*)["']/g;
  let m;
  while ((m = re.exec(attrStr)) !== null) {
    attrs[m[1]] = m[2];
  }
  return attrs;
};

/**
 * Parse SVG into shape objects.
 *
 * Priority for fill resolution:
 *   1. Own `fill` attribute on element
 *   2. CSS class fill (from <style> tag)
 *   3. Inherited from parent <g> fill
 *   4. SVG default = black
 *
 * Each shape: { id, type, d, fill, stroke, strokeWidth, isOutline, attrs }
 */
export const parseSvgShapes = (svgText) => {
  const shapes  = [];
  let   autoId  = 1;

  // Parse CSS classes from <style> block
  const styleMap = parseSvgStyles(svgText);

  const tokenRe = /<(\/?)(\w+)([^>]*?)(\/?)>/gs;
  const SHAPE_TAGS = new Set(['path', 'circle', 'rect', 'ellipse', 'polygon', 'polyline']);

  // Stack tracks inherited context from <g> parents
  const gStack = [{ fill: null, stroke: null, strokeWidth: null }];

  let match;
  while ((match = tokenRe.exec(svgText)) !== null) {
    const isClose   = match[1] === '/';
    const tag       = match[2].toLowerCase();
    const attrStr   = match[3];
    const selfClose = match[4] === '/';

    // ── <g> open ──────────────────────────────────────────
    if (tag === 'g' && !isClose && !selfClose) {
      const gAttrs      = parseAttrs(attrStr);
      const classStyles = resolveClassStyles(gAttrs.class, styleMap);
      const parent      = gStack[gStack.length - 1];

      // fill: own attr > class style > parent
      const fill = 'fill' in gAttrs
        ? gAttrs.fill
        : (classStyles.fill ?? parent.fill);

      const stroke = gAttrs.stroke
        || classStyles.stroke
        || parent.stroke;

      const strokeWidth = gAttrs['stroke-width']
        || classStyles['stroke-width']
        || parent.strokeWidth;

      gStack.push({ fill: fill ?? null, stroke, strokeWidth });
      continue;
    }

    // ── </g> ──────────────────────────────────────────────
    if (tag === 'g' && isClose) {
      if (gStack.length > 1) gStack.pop();
      continue;
    }

    // ── Shape tags ────────────────────────────────────────
    if (SHAPE_TAGS.has(tag) && !isClose) {
      const attrs       = parseAttrs(attrStr);
      const classStyles = resolveClassStyles(attrs.class, styleMap);
      const parent      = gStack[gStack.length - 1];

      // Skip empty paths
      if (tag === 'path' && (!attrs.d || attrs.d.trim().length < 4)) continue;

      const id = attrs.id || `region_${autoId++}`;

      // Fill priority: own attr > class style > parent g > null (SVG default)
      let rawFill;
      if ('fill' in attrs) {
        rawFill = attrs.fill;
      } else if (classStyles.fill) {
        rawFill = classStyles.fill;
      } else {
        rawFill = parent.fill; // null means SVG default (black)
      }

      const fill      = resolveFill(rawFill);
      const isOutline = isOutlineFill(rawFill);

      // Stroke: own > class > parent > default
      const stroke = attrs.stroke
        || classStyles.stroke
        || parent.stroke
        || '#333333';

      // StrokeWidth: own > class > parent > default
      const strokeWidth = parseFloat(
        attrs['stroke-width']       ||
        attrs['strokeWidth']         ||
        classStyles['stroke-width'] ||
        parent.strokeWidth           ||
        '0.8'
      );

      shapes.push({
        id,
        type: tag,
        d:    attrs.d || '',
        fill,
        stroke,
        strokeWidth,
        isOutline,
        attrs,
      });
    }
  }

  return shapes;
};

/**
 * Apply color to a shape. Skips outline shapes.
 */
export const applyFill = (shapes, targetId, color) =>
  shapes.map(s => {
    if (s.id !== targetId) return s;
    if (s.isOutline) return s;
    return { ...s, fill: color };
  });

/**
 * Reset all non-outline fills to white.
 */
export const resetFills = (shapes) =>
  shapes.map(s => s.isOutline ? s : { ...s, fill: '#FFFFFF' });