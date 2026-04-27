
import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  SafeAreaView, View, TouchableOpacity, StyleSheet,
  Text, Modal, Alert, ScrollView, ActivityIndicator,
  Share, PanResponder, Animated,
  Image,
} from 'react-native';
import Svg, { Path, Circle, Rect, Ellipse, Polygon, G } from 'react-native-svg';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import ColorPicker from 'react-native-wheel-color-picker';
import ViewShot from 'react-native-view-shot';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMusic }       from '../context/MusicContext';
import { getProductById, saveColoredVersion, getColoredVersion, BASE_URL } from '../services/api';
import {
  parseSvgShapes, extractViewBox,
  applyFill, resetFills,
} from '../utils/parseSvgToPaths';
import { useFocusEffect } from '@react-navigation/native';

/* ────────────────────────────────────────────────────────── */
const DEFAULT_PRESET_COLORS = [
  '#FF5A5F', '#FF8C42', '#FBBF24', '#84CC16',
  '#22C55E', '#06B6D4', '#3B82F6', '#8B5CF6',
  '#EC4899', '#000000', '#6B7280', '#FFFFFF',
];

const STORAGE_KEY = '@coloring_app_palette';

/* ── Spray intensity options ─────────────────────────────── */
const SPRAY_OPTIONS = [
  { label: 'XXS', dots: 4,   spread: 10, size: 0.8 },  // Reduced from 6
  { label: 'XS',  dots: 8,  spread: 14, size: 1.0 },   // Reduced from 12
  { label: 'S',   dots: 14,  spread: 19, size: 1.2 },   // Reduced from 20
  { label: 'M',   dots: 20,  spread: 25, size: 1.5 },   // Reduced from 30
  { label: 'L',   dots: 28,  spread: 32, size: 1.9 },   // Reduced from 42
  { label: 'XL',  dots: 38,  spread: 40, size: 2.3 },   // Reduced from 56
  { label: 'XXL', dots: 48,  spread: 49, size: 2.8 },   // Reduced from 72
  { label: 'MAX', dots: 60,  spread: 60, size: 3.3 },   // Reduced from 90
];

/* ── Pencil size options ─────────────────────────────────── */
const PENCIL_SIZES = [
  { label: 'XXS', value: 3,   dot: 4  },
  { label: 'XS',  value: 8,   dot: 6  },
  { label: 'S',   value: 15,  dot: 8  },
  { label: 'M',   value: 30,  dot: 12 },
  { label: 'L',   value: 50,  dot: 16 },
  { label: 'XL',  value: 75,  dot: 20 },
  { label: 'XXL', value: 100, dot: 24 },
  { label: 'MAX', value: 140, dot: 30 },
];

const MIN_SCALE = 1.0;
const MAX_SCALE = 5.0;
const ZOOM_STEP = 0.5;
const TAP_SLOP  = 6;

/* ══════════════════════════════════════════════════════════ */
export default function SvgBucketColoringScreen({ route, navigation }) {
  const { productId, title } = route.params;

  /* ── FIX: Back gesture disable ──────────────────────────── */
  useEffect(() => {
    navigation.setOptions({ gestureEnabled: false, headerLeft: () => null });
  }, [navigation]);

  /* ── App State ──────────────────────────────────────────── */
  const [shapes,          setShapes]          = useState([]);
  const [viewBox,         setViewBox]         = useState({ minX: 0, minY: 0, width: 512, height: 512, viewBox: '0 0 512 512' });
  const [tool,            setTool]            = useState('bucket');
  const [color,           setColor]           = useState('#FF5A5F');
  const [tempColor,       setTempColor]       = useState('#FF5A5F');
  const [pencilSize,      setPencilSize]      = useState(PENCIL_SIZES[1]);
  const [undoStack,       setUndoStack]       = useState([]);
  const [redoStack,       setRedoStack]       = useState([]);
  const [drawnPaths,      setDrawnPaths]      = useState([]);
  const [currentLivePath, setCurrentLivePath] = useState(null);
  
  // OPTIMIZED SPRAY STATES (Replacing array of circles with array of paths)
  const [sprayPaths,      setSprayPaths]      = useState([]);
  const [currentLiveSpray,setCurrentLiveSpray]= useState(null);

  const [showPicker,      setShowPicker]      = useState(false);
  const [loading,         setLoading]         = useState(true);
  const [saving,          setSaving]          = useState(false);
  const [sprayOption,     setSprayOption]     = useState(SPRAY_OPTIONS[1]);
  const [showSizeBar, setShowSizeBar] = useState(false);
  const [showSpraySizeBar, setShowSpraySizeBar] = useState(false);

  /* ── Custom Colors with Persistence ─────────────────────── */
  const [customColors,    setCustomColors]    = useState([]);
  const [presetColors,    setPresetColors]    = useState(DEFAULT_PRESET_COLORS);
  const allColors = [...presetColors, ...customColors];
  const [isPaletteEditMode, setIsPaletteEditMode] = useState(false);

  /* ── Load/Save Palette from AsyncStorage ────────────────── */
  useEffect(() => {
    loadPalette();
  }, []);

  const loadPalette = async () => {
    try {
      const savedPalette = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedPalette) {
        const { preset, custom } = JSON.parse(savedPalette);
        setPresetColors(preset || DEFAULT_PRESET_COLORS);
        setCustomColors(custom || []);
      }
    } catch (error) {
      console.log('Error loading palette:', error);
    }
  };

  const savePalette = useCallback(async (newPreset, newCustom) => {
    try {
      const paletteData = {
        preset: newPreset,
        custom: newCustom,
      };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(paletteData));
    } catch (error) {
      console.log('Error saving palette:', error);
    }
  }, []);
const { playMusic, stopMusic } = useMusic();
useFocusEffect(
  React.useCallback(() => {
    playMusic();
    return () => {
      stopMusic(); // ✅ Jab coloring screen se bahar jao — music band
    };
  }, [playMusic, stopMusic])
);
  // Auto-save whenever palette changes
  useEffect(() => {
    savePalette(presetColors, customColors);
  }, [presetColors, customColors, savePalette]);

  /* ── Reset Palette to Default ───────────────────────────── */
  const resetPalette = () => {
    Alert.alert(
      'Reset Palette',
      'This will restore the default colors and remove all custom colors. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setPresetColors(DEFAULT_PRESET_COLORS);
            setCustomColors([]);
            setColor(DEFAULT_PRESET_COLORS[0]);
          },
        },
      ]
    );
  };

  /* ── Animated transform ─────────────────────────────────── */
  const animScale  = useRef(new Animated.Value(1)).current;
  const animTransX = useRef(new Animated.Value(0)).current;
  const animTransY = useRef(new Animated.Value(0)).current;
  const scaleRef   = useRef(1);
  const transXRef  = useRef(0);
  const transYRef  = useRef(0);
  const layoutRef  = useRef({ width: 1, height: 1 });

  /* Mutable refs — no re-render needed */
  const currentPathRef  = useRef('');
  const currentColorRef = useRef(color);
  const pencilSizeRef   = useRef(pencilSize.value);
  const pathIdCounter   = useRef(0);

  useEffect(() => { currentColorRef.current = color; },         [color]);
  useEffect(() => { pencilSizeRef.current   = pencilSize.value; }, [pencilSize]);

  useEffect(() => {
    const s1 = animScale .addListener(({ value }) => { scaleRef .current = value; });
    const s2 = animTransX.addListener(({ value }) => { transXRef.current = value; });
    const s3 = animTransY.addListener(({ value }) => { transYRef.current = value; });
    return () => {
      animScale .removeListener(s1);
      animTransX.removeListener(s2);
      animTransY.removeListener(s3);
    };
  }, []);

  /* ── Gesture state ref ───────────────────────────────────── */
  const gs = useRef({
    isPinching: false, initDist: 0, initScale: 1,
    initMidX: 0, initMidY: 0, initTransX: 0, initTransY: 0,
    isPanning: false, panStartX: 0, panStartY: 0,
    panInitTransX: 0, panInitTransY: 0,
    grantX: 0, grantY: 0, moved: false,
  });

  const viewShotRef = useRef(null);
  const vbW = viewBox.width;
  const vbH = viewBox.height;
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

  const clampTrans = (tx, ty, sc) => {
    const { width, height } = layoutRef.current;
    const maxX = (width  * (sc - 1)) / 2;
    const maxY = (height * (sc - 1)) / 2;
    return { x: clamp(tx, -maxX, maxX), y: clamp(ty, -maxY, maxY) };
  };

  const applyTransform = (newScale, newTx, newTy, animated = true) => {
    const sc       = clamp(newScale, MIN_SCALE, MAX_SCALE);
    const { x, y } = clampTrans(newTx, newTy, sc);
    if (animated) {
      Animated.parallel([
        Animated.spring(animScale,  { toValue: sc, useNativeDriver: true }),
        Animated.spring(animTransX, { toValue: x,  useNativeDriver: true }),
        Animated.spring(animTransY, { toValue: y,  useNativeDriver: true }),
      ]).start();
    } else {
      animScale.setValue(sc);
      animTransX.setValue(x);
      animTransY.setValue(y);
    }
  };

  const zoomIn    = () => applyTransform(scaleRef.current + ZOOM_STEP, transXRef.current, transYRef.current);
  const zoomOut   = () => applyTransform(scaleRef.current - ZOOM_STEP, transXRef.current, transYRef.current);
  const resetZoom = () => applyTransform(1, 0, 0);

  const touchDist = (t) => {
    const dx = t[0].pageX - t[1].pageX;
    const dy = t[0].pageY - t[1].pageY;
    return Math.sqrt(dx * dx + dy * dy);
  };
  const touchMid = (t) => ({
    x: (t[0].pageX + t[1].pageX) / 2,
    y: (t[0].pageY + t[1].pageY) / 2,
  });

  /* ══════════════════════════════════════════════════════════
     PanResponder — bucket/pan/pinch
  ══════════════════════════════════════════════════════════ */
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder:  () => true,

      onPanResponderGrant: (e) => {
        const g = gs.current;
        const t = e.nativeEvent.touches;
        g.moved = false; g.grantX = t[0].pageX; g.grantY = t[0].pageY;
        if (t.length >= 2) {
          g.isPinching = true; g.isPanning = false;
          g.initDist   = touchDist(t); g.initScale = scaleRef.current;
          const mid    = touchMid(t);
          g.initMidX   = mid.x; g.initMidY   = mid.y;
          g.initTransX = transXRef.current; g.initTransY = transYRef.current;
        } else {
          g.isPinching = false; g.isPanning = false;
          g.panStartX  = t[0].pageX; g.panStartY = t[0].pageY;
          g.panInitTransX = transXRef.current; g.panInitTransY = transYRef.current;
        }
      },

      onPanResponderMove: (e) => {
        const g = gs.current;
        const t = e.nativeEvent.touches;
        if (t.length >= 2) {
          g.isPanning = false; g.isPinching = true; g.moved = true;
          const dist    = touchDist(t);
          const newSc   = clamp(g.initScale * (dist / g.initDist), MIN_SCALE, MAX_SCALE);
          const mid     = touchMid(t);
          const { width, height } = layoutRef.current;
          const ox      = g.initMidX - width  / 2;
          const oy      = g.initMidY - height / 2;
          const sc2     = newSc / g.initScale;
          const { x, y } = clampTrans(
            (g.initTransX - ox) * sc2 + ox + (mid.x - g.initMidX),
            (g.initTransY - oy) * sc2 + oy + (mid.y - g.initMidY),
            newSc,
          );
          animScale.setValue(newSc);
          animTransX.setValue(x);
          animTransY.setValue(y);
        } else if (!g.isPinching) {
          const dx = t[0].pageX - g.panStartX;
          const dy = t[0].pageY - g.panStartY;
          if (Math.sqrt(dx * dx + dy * dy) > TAP_SLOP) { g.moved = true; g.isPanning = true; }
          if (g.isPanning) {
            const { x, y } = clampTrans(g.panInitTransX + dx, g.panInitTransY + dy, scaleRef.current);
            animTransX.setValue(x); animTransY.setValue(y);
          }
        }
      },

      onPanResponderRelease: () => {
        gs.current.isPinching = false; gs.current.isPanning = false;
        setTimeout(() => { gs.current.moved = false; }, 100);
      },
    })
  ).current;

  /* ── Load SVG ────────────────────────────────────────────── */
  useEffect(() => { loadProduct(); }, []);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const res     = await getProductById(productId);
      const product = res.data.product;
      const svgText = await fetch(`${BASE_URL}${product.image}`).then(r => r.text());
      const vb      = extractViewBox(svgText);
      const parsed  = parseSvgShapes(svgText);
      setViewBox(vb);
      try {
        const savedRes = await getColoredVersion(productId);
        const saved    = savedRes.data?.colored;
        if (saved?.svgData) {
          const savedShapes = parseSvgShapes(saved.svgData);
          setShapes(parsed.map(s => {
            const match = savedShapes.find(ss => ss.id === s.id);
            return match ? { ...s, fill: match.fill } : s;
          }));
        } else { setShapes(parsed); }
      } catch { setShapes(parsed); }
    } catch {
      Alert.alert('Error', 'Failed to load the coloring image.');
      navigation.goBack();
    } finally { setLoading(false); }
  };

  const pushUndo = useCallback(() => {
    setUndoStack(s => [
      ...s.slice(-15), // Reduced from 29 to 15 for memory
      {
        shapes: shapes.map(s => ({...s})), // Light clone
        drawnPaths: drawnPaths.map(p => ({...p})),
        sprayPaths: sprayPaths.map(p => ({...p})),
      }
    ]);
    setRedoStack([]);
  }, [shapes, drawnPaths, sprayPaths]);

  const undo = () => {
    if (!undoStack.length) return;
    const previous = undoStack[undoStack.length - 1];
    setRedoStack(s => [
      {
        shapes: shapes.map(s => ({...s})),
        drawnPaths: drawnPaths.map(p => ({...p})),
        sprayPaths: sprayPaths.map(p => ({...p})),
      },
      ...s.slice(0, 15) // Limit redo stack
    ]);
    setShapes(previous.shapes);
    setDrawnPaths(previous.drawnPaths);
    setSprayPaths(previous.sprayPaths);
    setUndoStack(s => s.slice(0, -1));
  };

  const redo = () => {
    if (!redoStack.length) return;
    const next = redoStack[0];
    setUndoStack(s => [
      ...s.slice(-15),
      {
        shapes: shapes.map(s => ({...s})),
        drawnPaths: drawnPaths.map(p => ({...p})),
        sprayPaths: sprayPaths.map(p => ({...p})),
      }
    ]);
    setShapes(next.shapes);
    setDrawnPaths(next.drawnPaths);
    setSprayPaths(next.sprayPaths);
    setRedoStack(s => s.slice(1));
  };

  const fillRegion = (id) => {
    if (gs.current.moved) return;
    pushUndo();
    setShapes(prev => applyFill(prev, id, color));
  };

  const clearAll = () => {
    Alert.alert('Clear All Colors?', 'This will reset the entire image.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear', style: 'destructive', onPress: () => {
          pushUndo();
          setShapes(prev => resetFills(prev));
          setDrawnPaths([]);
          setSprayPaths([]);
          currentPathRef.current = '';
          setCurrentLivePath(null);
          setCurrentLiveSpray(null);
        },
      },
    ]);
  };

  const addCustomColor = (newColor) => {
    if (allColors.includes(newColor)) {
      setColor(newColor);
      return;
    }
    const MAX_COLORS = 12; // Reduced from 14
    setPresetColors(prev => {
      const combined = [newColor, ...prev];
      return combined.slice(0, MAX_COLORS);
    });
    setCustomColors([]); 
  };
  
  const removeColorFromPalette = (colorToRemove) => {
    setPresetColors(prev => prev.filter(c => c !== colorToRemove));
    setCustomColors(prev => prev.filter(c => c !== colorToRemove));
    if (color === colorToRemove) {
      setColor(presetColors[0] || '#FF5A5F');
    }
  };

  /* ── Screen → SVG coords ─────────────────────────────────── */
  const screenToSvg = (lx, ly) => {
    const { width, height } = layoutRef.current;
    const sc = scaleRef.current;
    const tx = transXRef.current;
    const ty = transYRef.current;
    const ux = (lx - width  / 2 - tx) / sc;
    const uy = (ly - height / 2 - ty) / sc;
    return {
      x: clamp((ux + width  / 2) / width  * vbW + viewBox.minX, viewBox.minX, viewBox.minX + vbW),
      y: clamp((uy + height / 2) / height * vbH + viewBox.minY, viewBox.minY, viewBox.minY + vbH),
    };
  };

  /* ── OPTIMIZED Spray Path Generator ──────────────────────── */
  const generateSprayPath = (cx, cy) => {
    const { dots, spread, size } = sprayOption;
    let d = '';
    // Use fixed precision to reduce string size
    for (let i = 0; i < dots; i++) {
      const rx = clamp(cx + (Math.random() * spread - spread / 2), viewBox.minX, viewBox.minX + vbW);
      const ry = clamp(cy + (Math.random() * spread - spread / 2), viewBox.minY, viewBox.minY + vbH);
      const r = Math.random() * size + 0.5;
      
      // Use 1 decimal precision instead of 2
      const r_str = r.toFixed(1);
      const rx_m_r = (rx - r).toFixed(1);
      const ry_str = ry.toFixed(1);
      const r2_str = (r * 2).toFixed(1);
      
      // Draw a full circle using two SVG arcs
      d += `M${rx_m_r} ${ry_str}a${r_str},${r_str} 0 1,0 ${r2_str},0a${r_str},${r_str} 0 1,0 -${r2_str},0`;
    }
    return d;
  };

  const onDrawGrant = (e) => {
    if (gs.current.isPinching) return;
    const { x, y } = screenToSvg(e.nativeEvent.locationX, e.nativeEvent.locationY);
    if (tool === 'pencil') {
      // Use 1 decimal precision
      const d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
      currentPathRef.current = d;
      setCurrentLivePath({ d, color: currentColorRef.current, strokeWidth: pencilSizeRef.current });
    } else if (tool === 'spray') {
      const d = generateSprayPath(x, y);
      currentPathRef.current = d;
      setCurrentLiveSpray({ d, color: currentColorRef.current });
    }
  };

  const onDrawMove = (e) => {
    if (gs.current.isPinching) return;
    const { x, y } = screenToSvg(e.nativeEvent.locationX, e.nativeEvent.locationY);
    if (tool === 'pencil') {
      currentPathRef.current += `L${x.toFixed(1)} ${y.toFixed(1)}`; // Removed space for less memory
      setCurrentLivePath(prev => prev ? { ...prev, d: currentPathRef.current } : null);
    } else if (tool === 'spray') {
      const newD = generateSprayPath(x, y);
      currentPathRef.current += newD;
      setCurrentLiveSpray(prev => prev ? { ...prev, d: currentPathRef.current } : null);
    }
  };

  const onDrawRelease = () => {
    if (tool === 'pencil' && currentPathRef.current) {
      pushUndo();
      const committed = {
        id: `p${++pathIdCounter.current}`,
        d: currentPathRef.current,
        c: currentColorRef.current, // Use 'c' instead of 'color' to save memory
        w: pencilSizeRef.current,    // Use 'w' instead of 'strokeWidth'
      };
      setDrawnPaths(prev => [...prev, committed]);
      setCurrentLivePath(null);
      currentPathRef.current = '';
    } else if (tool === 'spray' && currentPathRef.current) {
      pushUndo();
      const committed = {
        id: `s${++pathIdCounter.current}`,
        d: currentPathRef.current,
        c: currentColorRef.current,
      };
      setSprayPaths(prev => [...prev, committed]);
      setCurrentLiveSpray(null);
      currentPathRef.current = '';
    }
  };

  /* ── Build SVG for saving ────────────────────────────────── */
  const buildColoredSvg = () => {
    const p  = shapes.map(s =>
      `<path id="${s.id}" d="${s.d}" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" />`
    ).join('\n');
    const o  = drawnPaths.map(p =>
      `<path d="${p.d}" stroke="${p.c}" stroke-width="${p.w}" fill="none" stroke-linecap="round" stroke-linejoin="round" />`
    ).join('\n');
    const sp = sprayPaths.map(p =>
      `<path d="${p.d}" fill="${p.c}" />`
    ).join('\n');
    return `<svg viewBox="${viewBox.viewBox}">\n${p}\n${o}\n${sp}\n</svg>`;
  };

  /* ── Save / Export ───────────────────────────────────────── */
  const saveProgress = async () => {
    setSaving(true);
    try {
      const svgData    = buildColoredSvg();
      const colorCount = shapes.filter(s => s.fill !== '#FFFFFF').length;
      await saveColoredVersion(productId, svgData, 'anonymous', colorCount);
      Alert.alert('Saved! ✅', 'Your coloring progress has been saved.');
    } catch {
      Alert.alert('Save Failed', 'Could not save. Check your connection.');
    } finally { setSaving(false); }
  };

  const exportPng = async () => {
    try {
      if (!viewShotRef.current) return;
      const uri = await viewShotRef.current.capture({ format: 'png', quality: 0.85 }); // Reduced quality
      await Share.share({ url: uri, title: `${title} — Colored!` });
    } catch (e) { Alert.alert('Export Failed', e.message); }
  };

  const renderShape = (s) => {
    const pressHandler =
      tool === 'bucket' ? () => fillRegion(s.id) : undefined;

    switch (s.type) {
      case 'path':
        return (
          <Path
            key={s.id}
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth={s.strokeWidth}
            onPress={pressHandler}
            d={s.d}
          />
        );

      case 'circle':
        return (
          <Circle
            key={s.id}
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth={s.strokeWidth}
            onPress={pressHandler}
            cx={s.attrs.cx}
            cy={s.attrs.cy}
            r={s.attrs.r}
          />
        );

      case 'rect':
        return (
          <Rect
            key={s.id}
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth={s.strokeWidth}
            onPress={pressHandler}
            x={s.attrs.x}
            y={s.attrs.y}
            width={s.attrs.width}
            height={s.attrs.height}
            rx={s.attrs.rx}
            ry={s.attrs.ry}
          />
        );

      case 'ellipse':
        return (
          <Ellipse
            key={s.id}
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth={s.strokeWidth}
            onPress={pressHandler}
            cx={s.attrs.cx}
            cy={s.attrs.cy}
            rx={s.attrs.rx}
            ry={s.attrs.ry}
          />
        );

      case 'polygon':
        return (
          <Polygon
            key={s.id}
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth={s.strokeWidth}
            onPress={pressHandler}
            points={s.attrs.points}
          />
        );

      default:
        return null;
    }
  };

  /* ── Loading screen ──────────────────────────────────────── */
  if (loading) {
    return (
      <LinearGradient colors={['#4F7DF3', '#8B5CF6']} style={styles.centered}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>Loading coloring image…</Text>
      </LinearGradient>
    );
  }

  const coloredCount = shapes.filter(s => s.fill !== '#FFFFFF').length;
  const capitalizeFirst = (text = '') =>
    text.charAt(0).toUpperCase() + text.slice(1);

  /* ══════════════════════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════════════════════ */
  return (
    <LinearGradient colors={['#4F7DF3', '#8B5CF6']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>

        {/* ── Header ─────────────────────────────────────────── */}
        <LinearGradient colors={['#FDBA74', '#FB7185']} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
            <Icon name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle} numberOfLines={1}>{capitalizeFirst(title)}</Text>
            <Text style={styles.headerSub}>{coloredCount}/{shapes.length} regions colored</Text>
          </View>
          <View style={styles.headerActions}>
            {/* {saving
              ? <ActivityIndicator size="small" color="#fff" />
              : <TouchableOpacity onPress={saveProgress} style={styles.headerBtn}>
                  <Icon name="save-outline" size={20} color="#fff" />
                </TouchableOpacity>
            } */}
            <TouchableOpacity onPress={exportPng} style={[styles.headerBtn, { padding: 12 ,backgroundColor:'#22C55E',marginRight:20}]}>
              {/* <Icon name="share-outline" size={20} color="#fff" /> */}
              <Image source={require('../../assets/SVGDownload.png')} style={{ width: 20, height: 20, tintColor: '#fff' }} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* ── Canvas ─────────────────────────────────────────── */}
        <View style={styles.topview}>
          <View
            style={styles.canvasWrapper}
            onLayout={e => {
              const { width, height } = e.nativeEvent.layout;
              layoutRef.current = { width, height };
            }}
            {...(tool === 'bucket' ? panResponder.panHandlers : {})}
          >
            <ViewShot
              ref={viewShotRef}
              options={{ format: 'png', quality: 0.9 }}
              style={StyleSheet.absoluteFill}
              pointerEvents="none"
            >
              <Animated.View
                style={[
                  StyleSheet.absoluteFill,
                  { transform: [{ translateX: animTransX }, { translateY: animTransY }, { scale: animScale }] },
                ]}
              >
                <Svg width="100%" height="100%" viewBox={viewBox.viewBox}>
                  <G>{shapes.map(renderShape)}</G>

                  {/* Committed (permanent) pencil paths */}
                  {drawnPaths.map(p => (
                    <Path
                      key={p.id}
                      d={p.d}
                      stroke={p.c}
                      strokeWidth={p.w}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}

                  {/* Live path — only while finger is down */}
                  {currentLivePath && (
                    <Path
                      d={currentLivePath.d}
                      stroke={currentLivePath.color}
                      strokeWidth={currentLivePath.strokeWidth}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}

                  {/* Committed spray paths (OPTIMIZED) */}
                  {sprayPaths.map(p => (
                    <Path
                      key={p.id}
                      d={p.d}
                      fill={p.c}
                    />
                  ))}

                  {/* Live spray path (OPTIMIZED) */}
                  {currentLiveSpray && (
                    <Path
                      d={currentLiveSpray.d}
                      fill={currentLiveSpray.color}
                    />
                  )}
                </Svg>
              </Animated.View>
            </ViewShot>

            {/* Drawing overlay for pencil / spray */}
            {(tool === 'pencil' || tool === 'spray') && (
              <View
                style={StyleSheet.absoluteFill}
                onStartShouldSetResponder={() => true}
                onMoveShouldSetResponder={()  => true}
                onResponderGrant={onDrawGrant}
                onResponderMove={onDrawMove}
                onResponderRelease={onDrawRelease}
                onResponderTerminate={onDrawRelease}
              />
            )}

            {/* Zoom buttons */}
            <View style={styles.zoomGroup} pointerEvents="box-none">
              <TouchableOpacity style={styles.zoomBtn} onPress={zoomIn}  activeOpacity={0.75}>
                <Icon name="add"          size={22} color="#1F2937" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.zoomBtn} onPress={zoomOut} activeOpacity={0.75}>
                <Icon name="remove"       size={22} color="#1F2937" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.zoomBtn, styles.zoomReset]} onPress={resetZoom} activeOpacity={0.75}>
                <Icon name="scan-outline" size={18} color="#3B82F6" />
              </TouchableOpacity>
            </View>
          </View>

          {/* ══════════════════════════════════════════════════════
              PENCIL SIZE BAR
          ══════════════════════════════════════════════════════ */}
          {tool === 'bucket' && (
            <View style={{width:'100%',flexDirection:'row',justifyContent:'center'}}>
              <View style={[styles.sizeBarNew,{width:'50%'}]}>
                <View style={[styles.sizeHeader,]}>
                  <Icon name="brush-outline" size={16} color="#E5E7EB" />
                  <Text style={styles.sizeHeaderText}>PINSEL</Text>
                </View>
              </View>
            </View>
          )}
          {tool === 'pencil' && showSizeBar && (
            <View style={styles.sizeBarNew}>
              <View style={styles.sizeHeader}>
                <Icon name="brush-outline" size={16} color="#E5E7EB" />
                <Text style={styles.sizeHeaderText}>Pencil Size</Text>
              </View>
              <View style={styles.sizeRow}>
                {PENCIL_SIZES.map(sz => {
                  const isActive = pencilSize.value === sz.value;
                  return (
                    <TouchableOpacity
                      key={sz.label}
                      style={styles.sizeItem}
                      activeOpacity={0.8}
                      onPress={() => setPencilSize(sz)}
                    >
                      <View
                        style={[
                          styles.sizeDot,
                          {
                            width: sz.dot,
                            height: sz.dot,
                            borderRadius: sz.dot / 2,
                            backgroundColor: isActive ? color : 'rgba(255,255,255,0.4)',
                          },
                          isActive && styles.sizeDotActive,
                        ]}
                      />
                      <Text style={[
                        styles.sizeText,
                        isActive && styles.sizeTextActive,
                      ]}>
                        {sz.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
          {/* ── Spray Control Bar ───────────────────────────────── */}
          {tool === 'spray' && showSpraySizeBar && (
            <View style={styles.sprayBar}>
              <View style={styles.sprayHeader}>
                <Icon name="water-outline" size={16} color="#E5E7EB" />
                <Text style={styles.sprayHeaderText}>Spray Intensity</Text>
              </View>
              <View style={styles.sprayRow}>
                {SPRAY_OPTIONS.map(opt => {
                  const isActive = sprayOption.label === opt.label;
                  return (
                    <TouchableOpacity
                      key={opt.label}
                      style={[
                        styles.sprayItem,
                        isActive && styles.sprayItemActive
                      ]}
                      onPress={() => setSprayOption(opt)}
                    >
                      <Text style={[
                        styles.sprayText,
                        isActive && styles.sprayTextActive
                      ]}>
                        {opt.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
        </View>
      </SafeAreaView>

      <View style={styles.bottomview}>
        <View style={styles.btngroup}>
          {/* LEFT — Undo, Redo, Clear */}
          <View style={styles.leftbtngroup}>
            <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FFEDD5'}]} onPress={undo} disabled={!undoStack.length}>
              <Image source={require('../../assets/SVG.png')} style={styles.redoIcon} resizeMode="contain" />
            </TouchableOpacity>
            {redoStack.length>0 && 
              <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FFEDD5'}]} onPress={redo} disabled={!redoStack.length}>
                <Image source={require('../../assets/SVG.png')} style={[styles.redoIcon,{transform: [{ scaleX: -1 }]}]} resizeMode="contain" />
              </TouchableOpacity>
            }
            <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FEE2E2'}]} onPress={clearAll}>
              <Image source={require('../../assets/Vector.png')} style={styles.clearIcon} resizeMode="contain" />
            </TouchableOpacity>
          </View>

          {/* RIGHT — Pencil, Spray, Bucket (tool selector) */}
          <View style={styles.rightbtngroup}>
            <TouchableOpacity
              style={[styles.rightbtn, tool === 'bucket' && styles.rightbtnActive]}
              onPress={() => setTool('bucket')}
            >
              <Image source={require('../../assets/paintbrush.png')} style={styles.brushIcon} resizeMode="contain" />
              <Text style={[styles.rightbtnLabel, tool === 'bucket' && styles.rightbtnLabelActive]}>PINSEL</Text>
            </TouchableOpacity>
        
            <TouchableOpacity
              style={[styles.rightbtn, tool === 'pencil' && styles.rightbtnActive]}
              onPress={() => {
                if (tool === 'pencil') {
                  setShowSizeBar(prev => !prev);
                } else {
                  setTool('pencil');
                  setShowSizeBar(true);
                }
              }}
            >
              <Image source={require('../../assets/pencil.png')} style={styles.pencilIcon} resizeMode="contain" />
              <Text style={[styles.rightbtnLabel, tool === 'pencil' && styles.rightbtnLabelActive]}>STIFT</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.rightbtn, tool === 'spray' && styles.rightbtnActive]}
              onPress={() => {
                if (tool === 'spray') {
                  setShowSpraySizeBar(prev => !prev);
                } else {
                  setTool('spray');
                  setShowSpraySizeBar(true);
                }
              }}
            >
              <Image source={require('../../assets/spray.png')} style={styles.sprayIcon} resizeMode="contain" />
              <Text style={[styles.rightbtnLabel, tool === 'spray' && styles.rightbtnLabelActive]}>SPRAY</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.paletteScroll}
        >
          {allColors.map(c => {
            const isCustom = customColors.includes(c);
            return (
              <TouchableOpacity
                key={c}
                style={[
                  styles.colorDot,
                  { backgroundColor: c },
                  c === color && styles.colorDotActive,
                  c === '#FFFFFF' && styles.colorDotWhite,
                ]}
                onPress={() => {
                  setColor(c);
                  if (isPaletteEditMode) setIsPaletteEditMode(false);
                }}
                onLongPress={(e) => {
                  e.stopPropagation();
                  setIsPaletteEditMode(prev => !prev);
                }}
                delayLongPress={500}
              >
                {isPaletteEditMode && (
                  <TouchableOpacity
                    style={styles.customColorBadge}
                    onPress={(e) => {
                      e.stopPropagation();
                      removeColorFromPalette(c);
                    }}
                    activeOpacity={0.8}
                  >
                    <Icon name="close" size={8} color="#fff" />
                  </TouchableOpacity>
                )}
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity
            style={[styles.colorDot, styles.colorDotCustom]}
            onPress={() => { setIsPaletteEditMode(false); setTempColor(color); setShowPicker(true); }}
          >
            <Icon name="add" size={18} color="#6B7280" />
          </TouchableOpacity>
          
          {/* Reset Palette Button */}
          <TouchableOpacity
            style={[styles.colorDot, styles.resetPaletteBtn]}
            onPress={() => {
              resetPalette();
              setIsPaletteEditMode(false);
            }}
          >
            <Icon name="refresh" size={18} color="#fff" />
          </TouchableOpacity>
        </ScrollView>
      </View>
     
      {/* ── Color Picker Modal ──────────────────────────────── */}
      <Modal visible={showPicker} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <LinearGradient colors={['#FDBA74', tempColor]} style={styles.pickerCard}>
            <View style={{alignItems:'center',justifyContent:'center',gap:12,padding:20}}>
              <View style={{ width: 240, height: 240 }}> {/* Reduced from 260 */}
                <ColorPicker
                  style={{ flex: 1 }}
                  color={tempColor}
                  onColorChange={setTempColor}
                  thumbSize={20} // Reduced thumb size
                  sliderSize={18} // Reduced slider size
                  noSnap
                  row={false}
                />
              </View>
              <View style={styles.pickerBtns}>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowPicker(false)}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => { 
                    setColor(tempColor); 
                    addCustomColor(tempColor);
                    setShowPicker(false); 
                  }}
                >
                  <Text style={styles.cancelText}>Apply</Text>
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>
        </View>
      </Modal>
    </LinearGradient>
  );
}

/* ── Styles (unchanged - same as before) ─────────────────── */
const styles = StyleSheet.create({
  btngroup: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 12,
    paddingHorizontal: 4,
  },
  leftbtngroup: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    width: 48,
  },
  leftbtn: {
    width: 44,
    height: 44,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  rightbtngroup: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  rightbtn: {
    flex: 1,
    height: 95,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F9FAFB',
  },
  rightbtnActive: {
    borderColor: '#A855F7',
    backgroundColor: '#FAF5FF',
    borderWidth: 2,
  },
  rightbtnLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#9CA3AF',
    letterSpacing: 0.5,
  },
  rightbtnLabelActive: {
    color: '#A855F7',
  },
  brushIcon:  { width: 32, height: 32 },
  pencilIcon: { width: 32, height: 32 },
  sprayIcon:  { width: 32, height: 32 },
  redoIcon:   { width: 20, height: 20, backgroundColor: '#FFEDD5' },
 clearIcon:  { width: 20, height: 20 },
  centered:    { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { color: '#fff', marginTop: 16, fontSize: 16, fontWeight: '500' },

  header: {
    height: 60, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingHorizontal: 8,
  },
  headerBtn:     { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 20 },
  headerCenter:  { flex: 1, alignItems: 'center' },
  headerTitle:   { color: '#fff', fontSize: 15, fontWeight: '700' },
  headerSub:     { color: '#FFF7ED', fontSize: 11, marginTop: 2 },
  headerActions: { flexDirection: 'row', gap: 4 },
topview:
{flex:2,flexDirection:'column',paddingHorizontal:12,gap:12,paddingVertical:10},
bottomview:{flexDirection:'column',paddingHorizontal:12,gap:12,marginTop:12 , backgroundColor:'#fff',paddingTop:50,borderRadius:50},
  canvasWrapper: {
    //  marginTop: 12,
    borderRadius: 24, overflow: 'hidden',
    backgroundColor: '#fff', aspectRatio: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2, shadowRadius: 12, elevation: 10,
  },

  zoomGroup: {
    position: 'absolute', right: 10, bottom: 10,
    gap: 6, alignItems: 'center',
  },
  zoomBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18, shadowRadius: 4, elevation: 5,
  },
  zoomReset: { marginTop: 2, backgroundColor: 'rgba(239,246,255,0.95)' },

  /* ── Pencil Size Bar ─────────────────────────────────────── */
  sizeBar: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 12, marginTop: 8,
    paddingHorizontal: 14, paddingVertical: 8,
    backgroundColor: 'rgba(0,0,0,0.18)',
    borderRadius: 16,
  },
  sizeLabelText: {
    color: 'rgba(255,255,255,0.85)', fontWeight: '600',
    fontSize: 12, marginRight: 10, flexShrink: 0,
  },
  sizeOptions: {
    flexDirection: 'row', gap: 0, alignItems: 'center', flex: 1, justifyContent: 'center',
  },
  sizeOption: {
    alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 8, paddingVertical: 6,
    borderRadius: 12, minWidth: 42, gap: 4,
  },
  sizeOptionActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.7)',
  },
  sizeName: {
    fontSize: 10, fontWeight: '500', color: 'rgba(255,255,255,0.5)',
  },
  sizeNameActive: {
    color: '#fff', fontWeight: '700',
  },

  /* ── Color Palette ──────────────────────────────────────── */
 paletteScroll: {
  flexDirection: 'row',
  flexWrap: 'wrap',      // 🔥 Important
  paddingHorizontal: 12,
  paddingVertical: 10,
  gap: 10,
},
  colorDot:       { width: 34, height: 34, borderRadius: 17, position: 'relative' },
  colorDotActive: { borderWidth: 3, borderColor: '#1F2937', transform: [{ scale: 1.15 }] },
  colorDotWhite:  { borderWidth: 1.5, borderColor: '#D1D5DB' },
  colorDotCustom: { backgroundColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' },
  customColorDot: { 
    borderWidth: 2, 
    borderColor: '#FFD700',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
  },
  customColorBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#EF4444',
    width: 14,
    height: 14,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#fff',
  },
  resetPaletteBtn: {
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },

  /* ── Tools ──────────────────────────────────────────────── */
  toolsRow: {
    flexDirection: 'row', justifyContent: 'center',
     gap: 6,
  },
  toolBtn: {
    flex: 1, maxWidth: 64, paddingVertical: 8, borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', gap: 4,
  },
  toolBtnActive:   { backgroundColor: '#EFF6FF', borderWidth: 2, borderColor: '#2563EB' },
  toolBtnDisabled: { opacity: 0.35 },
  toolLabel:       { fontSize: 9, fontWeight: '600', color: '#4B5563' },

  /* ── Modal ──────────────────────────────────────────────── */
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', alignItems: 'center' },
  pickerCard:   { width: '88%', backgroundColor: '#ffffff', borderRadius: 24,  alignItems: 'center' },
  pickerTitle:  { fontSize: 18, fontWeight: '700', marginBottom: 20, color: '#1F2937' },
  pickerBtns:   { flexDirection: 'row', gap: 12, marginTop: 20, width: '100%' },
  cancelBtn:    { flex: 1, backgroundColor: '#F3F4F6', paddingVertical: 13, borderRadius: 14, alignItems: 'center' },
  cancelText:   { color: '#6B7280', fontWeight: '600', fontSize: 15 },
  applyBtn:     { flex: 1, paddingVertical: 13, borderRadius: 14, alignItems: 'center' },
  applyText:    { color: '#fff', fontWeight: '700', fontSize: 15 },
  sizeBarNew: {
    // marginHorizontal: 14,
    // marginTop: 10,
    padding: 16,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },

  sizeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    justifyContent:'center',marginBottom:0
  },

  sizeHeaderText: {
    color: '#E5E7EB',
    fontSize: 13,
    fontWeight: '600',
  },

  sizeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },

  sizeItem: {
    alignItems: 'center',
    flex: 1,
  },

  sizeDot: {
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },

  sizeDotActive: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
    transform: [{ scale: 1.15 }],
  },

  sizeText: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '500',
  },

  sizeTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  /* ── Spray Bar ───────────────────────────── */
  sprayBar: {
    
   padding: 16,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },

  sprayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    justifyContent:'center',marginBottom:10
  },

  sprayHeaderText: {
    color: '#E5E7EB',
    fontSize: 13,
    fontWeight: '600',
  },

  sprayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  sprayItem: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 8,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },

  sprayItemActive: {
    backgroundColor: '#EFF6FF',
    borderWidth: 2,
    borderColor: '#2563EB',
  },

  sprayText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.7)',
  },

  sprayTextActive: {
    color: '#2563EB',
  },
});