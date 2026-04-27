

// // import React, { useEffect, useRef, useState, useCallback } from 'react';
// // import {
// //   SafeAreaView, View, TouchableOpacity, StyleSheet,
// //   Text, Modal, Alert, ScrollView, ActivityIndicator,
// //   Share, PanResponder, Animated,
// //   Image,
// // } from 'react-native';
// // import Svg, { Path, Circle, Rect, Ellipse, Polygon, G } from 'react-native-svg';
// // import Icon from 'react-native-vector-icons/Ionicons';
// // import LinearGradient from 'react-native-linear-gradient';
// // import ColorPicker from 'react-native-wheel-color-picker';
// // import ViewShot from 'react-native-view-shot';
// // import AsyncStorage from '@react-native-async-storage/async-storage';

// // import { getProductById, saveColoredVersion, getColoredVersion, BASE_URL } from '../services/api';
// // import {
// //   parseSvgShapes, extractViewBox,
// //   applyFill, resetFills,
// // } from '../utils/parseSvgToPaths';

// // /* ────────────────────────────────────────────────────────── */
// // const DEFAULT_PRESET_COLORS = [
// //   '#FF5A5F', '#FF8C42', '#FBBF24', '#84CC16',
// //   '#22C55E', '#06B6D4', '#3B82F6', '#8B5CF6',
// //   '#EC4899', '#000000', '#6B7280', '#FFFFFF',
// // ];

// // const STORAGE_KEY = '@coloring_app_palette';

// // /* ── Spray intensity options ─────────────────────────────── */
// // const SPRAY_OPTIONS = [
// //   { label: 'XXS', dots: 6,   spread: 10, size: 0.8 },
// //   { label: 'XS',  dots: 12,  spread: 14, size: 1.0 },
// //   { label: 'S',   dots: 20,  spread: 19, size: 1.2 },
// //   { label: 'M',   dots: 30,  spread: 25, size: 1.5 },
// //   { label: 'L',   dots: 42,  spread: 32, size: 1.9 },
// //   { label: 'XL',  dots: 56,  spread: 40, size: 2.3 },
// //   { label: 'XXL', dots: 72,  spread: 49, size: 2.8 },
// //   { label: 'MAX', dots: 90,  spread: 60, size: 3.3 },
// // ];

// // /* ── Pencil size options ─────────────────────────────────── */
// // const PENCIL_SIZES = [
// //   { label: 'XXS', value: 3,   dot: 4  },
// //   { label: 'XS',  value: 8,   dot: 6  },
// //   { label: 'S',   value: 15,  dot: 8  },
// //   { label: 'M',   value: 30,  dot: 12 },
// //   { label: 'L',   value: 50,  dot: 16 },
// //   { label: 'XL',  value: 75,  dot: 20 },
// //   { label: 'XXL', value: 100, dot: 24 },
// //   { label: 'MAX', value: 140, dot: 30 },
// // ];

// // const MIN_SCALE = 1.0;
// // const MAX_SCALE = 5.0;
// // const ZOOM_STEP = 0.5;
// // const TAP_SLOP  = 6;

// // /* ══════════════════════════════════════════════════════════ */
// // export default function SvgBucketColoringScreen({ route, navigation }) {
// //   const { productId, title } = route.params;

// //   /* ── FIX: Back gesture disable ──────────────────────────── */
// //   useEffect(() => {
// //     navigation.setOptions({ gestureEnabled: false, headerLeft: () => null });
// //   }, [navigation]);

// //   /* ── App State ──────────────────────────────────────────── */
// //   const [shapes,          setShapes]          = useState([]);
// //   const [viewBox,         setViewBox]         = useState({ minX: 0, minY: 0, width: 512, height: 512, viewBox: '0 0 512 512' });
// //   const [tool,            setTool]            = useState('bucket');
// //   const [color,           setColor]           = useState('#FF5A5F');
// //   const [tempColor,       setTempColor]       = useState('#FF5A5F');
// //   const [pencilSize,      setPencilSize]      = useState(PENCIL_SIZES[1]);
// //   const [undoStack,       setUndoStack]       = useState([]);
// //   const [redoStack,       setRedoStack]       = useState([]);
// //   const [drawnPaths,      setDrawnPaths]      = useState([]);
// //   const [currentLivePath, setCurrentLivePath] = useState(null);
// //   const [sprayDots,       setSprayDots]       = useState([]);
// //   const [showPicker,      setShowPicker]      = useState(false);
// //   const [loading,         setLoading]         = useState(true);
// //   const [saving,          setSaving]          = useState(false);
// //   const [sprayOption,     setSprayOption]     = useState(SPRAY_OPTIONS[1]);
// //   const [showSizeBar, setShowSizeBar] = useState(false);
// //     const [showSpraySizeBar, setShowSpraySizeBar] = useState(false);

// //   /* ── Custom Colors with Persistence ─────────────────────── */
// //   const [customColors,    setCustomColors]    = useState([]);
// //   const [presetColors,    setPresetColors]    = useState(DEFAULT_PRESET_COLORS);
// //   const allColors = [...presetColors, ...customColors];
// // const [isPaletteEditMode, setIsPaletteEditMode] = useState(false);
// //   /* ── Load/Save Palette from AsyncStorage ────────────────── */
// //   useEffect(() => {
// //     loadPalette();
// //   }, []);

// //   const loadPalette = async () => {
// //     try {
// //       const savedPalette = await AsyncStorage.getItem(STORAGE_KEY);
// //       if (savedPalette) {
// //         const { preset, custom } = JSON.parse(savedPalette);
// //         setPresetColors(preset || DEFAULT_PRESET_COLORS);
// //         setCustomColors(custom || []);
// //       }
// //     } catch (error) {
// //       console.log('Error loading palette:', error);
// //     }
// //   };

// //   const savePalette = useCallback(async (newPreset, newCustom) => {
// //     try {
// //       const paletteData = {
// //         preset: newPreset,
// //         custom: newCustom,
// //       };
// //       await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(paletteData));
// //     } catch (error) {
// //       console.log('Error saving palette:', error);
// //     }
// //   }, []);

// //   // Auto-save whenever palette changes
// //   useEffect(() => {
// //     savePalette(presetColors, customColors);
// //   }, [presetColors, customColors, savePalette]);

// //   /* ── Reset Palette to Default ───────────────────────────── */
// //   const resetPalette = () => {
// //     Alert.alert(
// //       'Reset Palette',
// //       'This will restore the default colors and remove all custom colors. Continue?',
// //       [
// //         { text: 'Cancel', style: 'cancel' },
// //         {
// //           text: 'Reset',
// //           style: 'destructive',
// //           onPress: () => {
// //             setPresetColors(DEFAULT_PRESET_COLORS);
// //             setCustomColors([]);
// //             setColor(DEFAULT_PRESET_COLORS[0]);
// //           },
// //         },
// //       ]
// //     );
// //   };

// //   /* ── Animated transform ─────────────────────────────────── */
// //   const animScale  = useRef(new Animated.Value(1)).current;
// //   const animTransX = useRef(new Animated.Value(0)).current;
// //   const animTransY = useRef(new Animated.Value(0)).current;
// //   const scaleRef   = useRef(1);
// //   const transXRef  = useRef(0);
// //   const transYRef  = useRef(0);
// //   const layoutRef  = useRef({ width: 1, height: 1 });

// //   /* Mutable refs — no re-render needed */
// //   const currentPathRef  = useRef('');
// //   const currentColorRef = useRef(color);
// //   const pencilSizeRef   = useRef(pencilSize.value);
// //   const pathIdCounter   = useRef(0);

// //   useEffect(() => { currentColorRef.current = color; },         [color]);
// //   useEffect(() => { pencilSizeRef.current   = pencilSize.value; }, [pencilSize]);

// //   useEffect(() => {
// //     const s1 = animScale .addListener(({ value }) => { scaleRef .current = value; });
// //     const s2 = animTransX.addListener(({ value }) => { transXRef.current = value; });
// //     const s3 = animTransY.addListener(({ value }) => { transYRef.current = value; });
// //     return () => {
// //       animScale .removeListener(s1);
// //       animTransX.removeListener(s2);
// //       animTransY.removeListener(s3);
// //     };
// //   }, []);

// //   /* ── Gesture state ref ───────────────────────────────────── */
// //   const gs = useRef({
// //     isPinching: false, initDist: 0, initScale: 1,
// //     initMidX: 0, initMidY: 0, initTransX: 0, initTransY: 0,
// //     isPanning: false, panStartX: 0, panStartY: 0,
// //     panInitTransX: 0, panInitTransY: 0,
// //     grantX: 0, grantY: 0, moved: false,
// //   });

// //   const viewShotRef = useRef(null);
// //   const vbW = viewBox.width;
// //   const vbH = viewBox.height;
// //   const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

// //   const clampTrans = (tx, ty, sc) => {
// //     const { width, height } = layoutRef.current;
// //     const maxX = (width  * (sc - 1)) / 2;
// //     const maxY = (height * (sc - 1)) / 2;
// //     return { x: clamp(tx, -maxX, maxX), y: clamp(ty, -maxY, maxY) };
// //   };

// //   const applyTransform = (newScale, newTx, newTy, animated = true) => {
// //     const sc       = clamp(newScale, MIN_SCALE, MAX_SCALE);
// //     const { x, y } = clampTrans(newTx, newTy, sc);
// //     if (animated) {
// //       Animated.parallel([
// //         Animated.spring(animScale,  { toValue: sc, useNativeDriver: true }),
// //         Animated.spring(animTransX, { toValue: x,  useNativeDriver: true }),
// //         Animated.spring(animTransY, { toValue: y,  useNativeDriver: true }),
// //       ]).start();
// //     } else {
// //       animScale.setValue(sc);
// //       animTransX.setValue(x);
// //       animTransY.setValue(y);
// //     }
// //   };

// //   const zoomIn    = () => applyTransform(scaleRef.current + ZOOM_STEP, transXRef.current, transYRef.current);
// //   const zoomOut   = () => applyTransform(scaleRef.current - ZOOM_STEP, transXRef.current, transYRef.current);
// //   const resetZoom = () => applyTransform(1, 0, 0);

// //   const touchDist = (t) => {
// //     const dx = t[0].pageX - t[1].pageX;
// //     const dy = t[0].pageY - t[1].pageY;
// //     return Math.sqrt(dx * dx + dy * dy);
// //   };
// //   const touchMid = (t) => ({
// //     x: (t[0].pageX + t[1].pageX) / 2,
// //     y: (t[0].pageY + t[1].pageY) / 2,
// //   });

// //   /* ══════════════════════════════════════════════════════════
// //      PanResponder — bucket/pan/pinch
// //   ══════════════════════════════════════════════════════════ */
// //   const panResponder = useRef(
// //     PanResponder.create({
// //       onStartShouldSetPanResponder: () => true,
// //       onMoveShouldSetPanResponder:  () => true,

// //       onPanResponderGrant: (e) => {
// //         const g = gs.current;
// //         const t = e.nativeEvent.touches;
// //         g.moved = false; g.grantX = t[0].pageX; g.grantY = t[0].pageY;
// //         if (t.length >= 2) {
// //           g.isPinching = true; g.isPanning = false;
// //           g.initDist   = touchDist(t); g.initScale = scaleRef.current;
// //           const mid    = touchMid(t);
// //           g.initMidX   = mid.x; g.initMidY   = mid.y;
// //           g.initTransX = transXRef.current; g.initTransY = transYRef.current;
// //         } else {
// //           g.isPinching = false; g.isPanning = false;
// //           g.panStartX  = t[0].pageX; g.panStartY = t[0].pageY;
// //           g.panInitTransX = transXRef.current; g.panInitTransY = transYRef.current;
// //         }
// //       },

// //       onPanResponderMove: (e) => {
// //         const g = gs.current;
// //         const t = e.nativeEvent.touches;
// //         if (t.length >= 2) {
// //           g.isPanning = false; g.isPinching = true; g.moved = true;
// //           const dist    = touchDist(t);
// //           const newSc   = clamp(g.initScale * (dist / g.initDist), MIN_SCALE, MAX_SCALE);
// //           const mid     = touchMid(t);
// //           const { width, height } = layoutRef.current;
// //           const ox      = g.initMidX - width  / 2;
// //           const oy      = g.initMidY - height / 2;
// //           const sc2     = newSc / g.initScale;
// //           const { x, y } = clampTrans(
// //             (g.initTransX - ox) * sc2 + ox + (mid.x - g.initMidX),
// //             (g.initTransY - oy) * sc2 + oy + (mid.y - g.initMidY),
// //             newSc,
// //           );
// //           animScale.setValue(newSc);
// //           animTransX.setValue(x);
// //           animTransY.setValue(y);
// //         } else if (!g.isPinching) {
// //           const dx = t[0].pageX - g.panStartX;
// //           const dy = t[0].pageY - g.panStartY;
// //           if (Math.sqrt(dx * dx + dy * dy) > TAP_SLOP) { g.moved = true; g.isPanning = true; }
// //           if (g.isPanning) {
// //             const { x, y } = clampTrans(g.panInitTransX + dx, g.panInitTransY + dy, scaleRef.current);
// //             animTransX.setValue(x); animTransY.setValue(y);
// //           }
// //         }
// //       },

// //       onPanResponderRelease: () => {
// //         gs.current.isPinching = false; gs.current.isPanning = false;
// //         setTimeout(() => { gs.current.moved = false; }, 100);
// //       },
// //     })
// //   ).current;

// //   /* ── Load SVG ────────────────────────────────────────────── */
// //   useEffect(() => { loadProduct(); }, []);

// //   const loadProduct = async () => {
// //     try {
// //       setLoading(true);
// //       const res     = await getProductById(productId);
// //       const product = res.data.product;
// //       const svgText = await fetch(`${BASE_URL}${product.image}`).then(r => r.text());
// //       const vb      = extractViewBox(svgText);
// //       const parsed  = parseSvgShapes(svgText);
// //       setViewBox(vb);
// //       try {
// //         const savedRes = await getColoredVersion(productId);
// //         const saved    = savedRes.data?.colored;
// //         if (saved?.svgData) {
// //           const savedShapes = parseSvgShapes(saved.svgData);
// //           setShapes(parsed.map(s => {
// //             const match = savedShapes.find(ss => ss.id === s.id);
// //             return match ? { ...s, fill: match.fill } : s;
// //           }));
// //         } else { setShapes(parsed); }
// //       } catch { setShapes(parsed); }
// //     } catch {
// //       Alert.alert('Error', 'Failed to load the coloring image.');
// //       navigation.goBack();
// //     } finally { setLoading(false); }
// //   };

// //   const pushUndo = useCallback(() => {
// //     setUndoStack(s => [
// //       ...s.slice(-29),
// //       {
// //         shapes: [...shapes],
// //         drawnPaths: [...drawnPaths],
// //         sprayDots: [...sprayDots],
// //       }
// //     ]);
// //     setRedoStack([]);
// //   }, [shapes, drawnPaths, sprayDots]);

// //   const undo = () => {
// //     if (!undoStack.length) return;
// //     const previous = undoStack[undoStack.length - 1];
// //     setRedoStack(s => [
// //       {
// //         shapes: [...shapes],
// //         drawnPaths: [...drawnPaths],
// //         sprayDots: [...sprayDots],
// //       },
// //       ...s
// //     ]);
// //     setShapes(previous.shapes);
// //     setDrawnPaths(previous.drawnPaths);
// //     setSprayDots(previous.sprayDots);
// //     setUndoStack(s => s.slice(0, -1));
// //   };

// //   const redo = () => {
// //     if (!redoStack.length) return;
// //     const next = redoStack[0];
// //     setUndoStack(s => [
// //       ...s,
// //       {
// //         shapes: [...shapes],
// //         drawnPaths: [...drawnPaths],
// //         sprayDots: [...sprayDots],
// //       }
// //     ]);
// //     setShapes(next.shapes);
// //     setDrawnPaths(next.drawnPaths);
// //     setSprayDots(next.sprayDots);
// //     setRedoStack(s => s.slice(1));
// //   };

// //   const fillRegion = (id) => {
// //     if (gs.current.moved) return;
// //     pushUndo(shapes);
// //     setShapes(prev => applyFill(prev, id, color));
// //   };

// //   const clearAll = () => {
// //     Alert.alert('Clear All Colors?', 'This will reset the entire image.', [
// //       { text: 'Cancel', style: 'cancel' },
// //       {
// //         text: 'Clear', style: 'destructive', onPress: () => {
// //           pushUndo(shapes);
// //           setShapes(prev => resetFills(prev));
// //           setDrawnPaths([]);
// //           setSprayDots([]);
// //           currentPathRef.current = '';
// //           setCurrentLivePath(null);
// //         },
// //       },
// //     ]);
// //   };

 
// // const addCustomColor = (newColor) => {
// //   // Already exists? Skip
// //   if (allColors.includes(newColor)) {
// //     setColor(newColor);
// //     return;
// //   }

// //   const MAX_COLORS = 14; // 2 rows of ~8, minus 2 buttons (+ and reset)

// //   setPresetColors(prev => {
// //     const combined = [newColor, ...prev];
// //     // Agar limit se zyada ho, end se purane hatao
// //     return combined.slice(0, MAX_COLORS);
// //   });
// //   setCustomColors([]); // sab kuch presetColors mein rakho
// // };
  
// // const removeColorFromPalette = (colorToRemove) => {
// //   setPresetColors(prev => prev.filter(c => c !== colorToRemove));
// //   setCustomColors(prev => prev.filter(c => c !== colorToRemove));
// //   if (color === colorToRemove) {
// //     setColor(presetColors[0] || '#FF5A5F');
// //   }
// // };
// //   /* ── Screen → SVG coords ─────────────────────────────────── */
// //   const screenToSvg = (lx, ly) => {
// //     const { width, height } = layoutRef.current;
// //     const sc = scaleRef.current;
// //     const tx = transXRef.current;
// //     const ty = transYRef.current;
// //     const ux = (lx - width  / 2 - tx) / sc;
// //     const uy = (ly - height / 2 - ty) / sc;
// //     return {
// //       x: clamp((ux + width  / 2) / width  * vbW + viewBox.minX, viewBox.minX, viewBox.minX + vbW),
// //       y: clamp((uy + height / 2) / height * vbH + viewBox.minY, viewBox.minY, viewBox.minY + vbH),
// //     };
// //   };


// //   const onDrawGrant = (e) => {
// //   if (gs.current.isPinching) return;
// //   const { x, y } = screenToSvg(e.nativeEvent.locationX, e.nativeEvent.locationY);
// //   if (tool === 'pencil') {
// //     const d = `M ${x.toFixed(2)} ${y.toFixed(2)}`;
// //     currentPathRef.current = d;
// //     setCurrentLivePath({ d, color: currentColorRef.current, strokeWidth: pencilSizeRef.current });
// //   } else if (tool === 'spray') {
// //     pushUndo(); // ✅ Save state BEFORE spray stroke begins
// //     addSpray(x, y);
// //   }
// // };

// //   const onDrawMove = (e) => {
// //     if (gs.current.isPinching) return;
// //     const { x, y } = screenToSvg(e.nativeEvent.locationX, e.nativeEvent.locationY);
// //     if (tool === 'pencil') {
// //       currentPathRef.current += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
// //       setCurrentLivePath(prev => prev ? { ...prev, d: currentPathRef.current } : null);
// //     } else if (tool === 'spray') {
// //       addSpray(x, y);
// //     }
// //   };

  
// // const onDrawRelease = () => {
// //   if (tool === 'pencil' && currentPathRef.current) {
// //     pushUndo();
// //     const committed = {
// //       id: `path_${++pathIdCounter.current}`,
// //       d: currentPathRef.current,
// //       color: currentColorRef.current,
// //       strokeWidth: pencilSizeRef.current,
// //     };
// //     setDrawnPaths(prev => [...prev, committed]);
// //     setCurrentLivePath(null);
// //     currentPathRef.current = '';
// //   }
// //   // ✅ No extra action needed for spray — pushUndo already called on grant
// // };
// //   const addSpray = (cx, cy) => {
// //     const { dots, spread, size } = sprayOption;
// //     const newDots = Array.from({ length: dots }, () => ({
// //       cx: clamp(
// //         cx + (Math.random() * spread - spread / 2),
// //         viewBox.minX,
// //         viewBox.minX + vbW
// //       ),
// //       cy: clamp(
// //         cy + (Math.random() * spread - spread / 2),
// //         viewBox.minY,
// //         viewBox.minY + vbH
// //       ),
// //       r: Math.random() * size + 0.5,
// //       color: currentColorRef.current,
// //     }));
// //     setSprayDots(prev => [...prev, ...newDots]);
// //   };

// //   /* ── Build SVG for saving ────────────────────────────────── */
// //   const buildColoredSvg = () => {
// //     const p  = shapes.map(s =>
// //       `<path id="${s.id}" d="${s.d}" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" />`
// //     ).join('\n');
// //     const o  = drawnPaths.map(p =>
// //       `<path d="${p.d}" stroke="${p.color}" stroke-width="${p.strokeWidth}" fill="none" stroke-linecap="round" stroke-linejoin="round" />`
// //     ).join('\n');
// //     const sp = sprayDots.map(d =>
// //       `<circle cx="${d.cx.toFixed(2)}" cy="${d.cy.toFixed(2)}" r="${d.r.toFixed(2)}" fill="${d.color}" />`
// //     ).join('\n');
// //     return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox.viewBox}">\n${p}\n${o}\n${sp}\n</svg>`;
// //   };

// //   /* ── Save / Export ───────────────────────────────────────── */
// //   const saveProgress = async () => {
// //     setSaving(true);
// //     try {
// //       const svgData    = buildColoredSvg();
// //       const colorCount = shapes.filter(s => s.fill !== '#FFFFFF').length;
// //       await saveColoredVersion(productId, svgData, 'anonymous', colorCount);
// //       Alert.alert('Saved! ✅', 'Your coloring progress has been saved.');
// //     } catch {
// //       Alert.alert('Save Failed', 'Could not save. Check your connection.');
// //     } finally { setSaving(false); }
// //   };

// //   const exportPng = async () => {
// //     try {
// //       if (!viewShotRef.current) return;
// //       const uri = await viewShotRef.current.capture();
// //       await Share.share({ url: uri, title: `${title} — Colored!` });
// //     } catch (e) { Alert.alert('Export Failed', e.message); }
// //   };


// // const renderShape = (s) => {
// //   const pressHandler =
// //     tool === 'bucket' ? () => fillRegion(s.id) : undefined;

// //   switch (s.type) {
// //     case 'path':
// //       return (
// //         <Path
// //           key={s.id}
// //           fill={s.fill}
// //           stroke={s.stroke}
// //           strokeWidth={s.strokeWidth}
// //           onPress={pressHandler}
// //           d={s.d}
// //         />
// //       );

// //     case 'circle':
// //       return (
// //         <Circle
// //           key={s.id}
// //           fill={s.fill}
// //           stroke={s.stroke}
// //           strokeWidth={s.strokeWidth}
// //           onPress={pressHandler}
// //           cx={s.attrs.cx}
// //           cy={s.attrs.cy}
// //           r={s.attrs.r}
// //         />
// //       );

// //     case 'rect':
// //       return (
// //         <Rect
// //           key={s.id}
// //           fill={s.fill}
// //           stroke={s.stroke}
// //           strokeWidth={s.strokeWidth}
// //           onPress={pressHandler}
// //           x={s.attrs.x}
// //           y={s.attrs.y}
// //           width={s.attrs.width}
// //           height={s.attrs.height}
// //           rx={s.attrs.rx}
// //           ry={s.attrs.ry}
// //         />
// //       );

// //     case 'ellipse':
// //       return (
// //         <Ellipse
// //           key={s.id}
// //           fill={s.fill}
// //           stroke={s.stroke}
// //           strokeWidth={s.strokeWidth}
// //           onPress={pressHandler}
// //           cx={s.attrs.cx}
// //           cy={s.attrs.cy}
// //           rx={s.attrs.rx}
// //           ry={s.attrs.ry}
// //         />
// //       );

// //     case 'polygon':
// //       return (
// //         <Polygon
// //           key={s.id}
// //           fill={s.fill}
// //           stroke={s.stroke}
// //           strokeWidth={s.strokeWidth}
// //           onPress={pressHandler}
// //           points={s.attrs.points}
// //         />
// //       );

// //     default:
// //       return null;
// //   }
// // };
// //   /* ── Loading screen ──────────────────────────────────────── */
// //   if (loading) {
// //     return (
// //       <LinearGradient colors={['#4F7DF3', '#8B5CF6']} style={styles.centered}>
// //         <ActivityIndicator size="large" color="#fff" />
// //         <Text style={styles.loadingText}>Loading coloring image…</Text>
// //       </LinearGradient>
// //     );
// //   }

// //   const coloredCount = shapes.filter(s => s.fill !== '#FFFFFF').length;
// //   const capitalizeFirst = (text = '') =>
// //     text.charAt(0).toUpperCase() + text.slice(1);

// //   /* ══════════════════════════════════════════════════════════
// //      RENDER
// //   ══════════════════════════════════════════════════════════ */
// //   return (
// //     <LinearGradient colors={['#4F7DF3', '#8B5CF6']} style={{ flex: 1 }}>
// //       <SafeAreaView style={{ flex: 1 }}>

// //         {/* ── Header ─────────────────────────────────────────── */}
// //         <LinearGradient colors={['#FDBA74', '#FB7185']} style={styles.header}>
// //           <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
// //             <Icon name="arrow-back" size={22} color="#fff" />
// //           </TouchableOpacity>
// //           <View style={styles.headerCenter}>
// //             <Text style={styles.headerTitle} numberOfLines={1}>{capitalizeFirst(title)}</Text>
// //             <Text style={styles.headerSub}>{coloredCount}/{shapes.length} regions colored</Text>
// //           </View>
// //           <View style={styles.headerActions}>
// //             {saving
// //               ? <ActivityIndicator size="small" color="#fff" />
// //               : <TouchableOpacity onPress={saveProgress} style={styles.headerBtn}>
// //                   <Icon name="save-outline" size={20} color="#fff" />
// //                 </TouchableOpacity>
// //             }
// //             <TouchableOpacity onPress={exportPng} style={styles.headerBtn}>
// //               <Icon name="share-outline" size={20} color="#fff" />
// //             </TouchableOpacity>
// //           </View>
// //         </LinearGradient>

// //         {/* ── Canvas ─────────────────────────────────────────── */}
// //         <View style={styles.topview}>
// //         <View
// //           style={styles.canvasWrapper}
// //           onLayout={e => {
// //             const { width, height } = e.nativeEvent.layout;
// //             layoutRef.current = { width, height };
// //           }}
// //           {...(tool === 'bucket' ? panResponder.panHandlers : {})}
// //         >
// //           <ViewShot
// //             ref={viewShotRef}
// //             options={{ format: 'png', quality: 1 }}
// //             style={StyleSheet.absoluteFill}
// //             pointerEvents="none"
// //           >
// //             <Animated.View
// //               style={[
// //                 StyleSheet.absoluteFill,
// //                 { transform: [{ translateX: animTransX }, { translateY: animTransY }, { scale: animScale }] },
// //               ]}
// //             >
// //               <Svg width="100%" height="100%" viewBox={viewBox.viewBox}>
// //                 <G>{shapes.map(renderShape)}</G>

// //                 {/* Committed (permanent) pencil paths */}
// //                 {drawnPaths.map(p => (
// //                   <Path
// //                     key={p.id}
// //                     d={p.d}
// //                     stroke={p.color}
// //                     strokeWidth={p.strokeWidth}
// //                     fill="none"
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                   />
// //                 ))}

// //                 {/* Live path — only while finger is down */}
// //                 {currentLivePath && (
// //                   <Path
// //                     d={currentLivePath.d}
// //                     stroke={currentLivePath.color}
// //                     strokeWidth={currentLivePath.strokeWidth}
// //                     fill="none"
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                   />
// //                 )}

// //                 {sprayDots.map((d, i) => (
// //                   <Circle key={`spray_${i}`} cx={d.cx} cy={d.cy} r={d.r} fill={d.color} />
// //                 ))}
// //               </Svg>
// //             </Animated.View>
// //           </ViewShot>

// //           {/* Drawing overlay for pencil / spray */}
// //           {(tool === 'pencil' || tool === 'spray') && (
// //             <View
// //               style={StyleSheet.absoluteFill}
// //               onStartShouldSetResponder={() => true}
// //               onMoveShouldSetResponder={()  => true}
// //               onResponderGrant={onDrawGrant}
// //               onResponderMove={onDrawMove}
// //               onResponderRelease={onDrawRelease}
// //               onResponderTerminate={onDrawRelease}
// //             />
// //           )}

// //           {/* Zoom buttons */}
// //           <View style={styles.zoomGroup} pointerEvents="box-none">
// //             <TouchableOpacity style={styles.zoomBtn} onPress={zoomIn}  activeOpacity={0.75}>
// //               <Icon name="add"          size={22} color="#1F2937" />
// //             </TouchableOpacity>
// //             <TouchableOpacity style={styles.zoomBtn} onPress={zoomOut} activeOpacity={0.75}>
// //               <Icon name="remove"       size={22} color="#1F2937" />
// //             </TouchableOpacity>
// //             <TouchableOpacity style={[styles.zoomBtn, styles.zoomReset]} onPress={resetZoom} activeOpacity={0.75}>
// //               <Icon name="scan-outline" size={18} color="#3B82F6" />
// //             </TouchableOpacity>
// //           </View>
// //         </View>

// //         {/* ══════════════════════════════════════════════════════
// //             PENCIL SIZE BAR
// //         ══════════════════════════════════════════════════════ */}
// //         {tool === 'bucket' && (
// //           <View style={{width:'100%',flexDirection:'row',justifyContent:'center'}}>
// //           <View style={[styles.sizeBarNew,{width:'50%'}]}>
// //             <View style={[styles.sizeHeader,]}>
// //               <Icon name="brush-outline" size={16} color="#E5E7EB" />
// //               <Text style={styles.sizeHeaderText}>PINSEL</Text>
// //             </View>
// //           </View>
// //           </View>
// //         )}
// // {tool === 'pencil' && showSizeBar && (
// //           <View style={styles.sizeBarNew}>
// //             <View style={styles.sizeHeader}>
// //               <Icon name="brush-outline" size={16} color="#E5E7EB" />
// //               <Text style={styles.sizeHeaderText}>Pencil Size</Text>
// //             </View>
// //             <View style={styles.sizeRow}>
// //               {PENCIL_SIZES.map(sz => {
// //                 const isActive = pencilSize.value === sz.value;
// //                 return (
// //                   <TouchableOpacity
// //                     key={sz.label}
// //                     style={styles.sizeItem}
// //                     activeOpacity={0.8}
// //                     onPress={() => setPencilSize(sz)}
// //                   >
// //                     <View
// //                       style={[
// //                         styles.sizeDot,
// //                         {
// //                           width: sz.dot,
// //                           height: sz.dot,
// //                           borderRadius: sz.dot / 2,
// //                           backgroundColor: isActive ? color : 'rgba(255,255,255,0.4)',
// //                         },
// //                         isActive && styles.sizeDotActive,
// //                       ]}
// //                     />
// //                     <Text style={[
// //                       styles.sizeText,
// //                       isActive && styles.sizeTextActive,
// //                     ]}>
// //                       {sz.label}
// //                     </Text>
// //                   </TouchableOpacity>
// //                 );
// //               })}
// //             </View>
// //           </View>
// //         )}
// //         {/* ── Spray Control Bar ───────────────────────────────── */}
// //         {tool === 'spray' && showSpraySizeBar && (
// //           <View style={styles.sprayBar}>
// //             <View style={styles.sprayHeader}>
// //               <Icon name="water-outline" size={16} color="#E5E7EB" />
// //               <Text style={styles.sprayHeaderText}>Spray Intensity</Text>
// //             </View>
// //             <View style={styles.sprayRow}>
// //               {SPRAY_OPTIONS.map(opt => {
// //                 const isActive = sprayOption.label === opt.label;
// //                 return (
// //                   <TouchableOpacity
// //                     key={opt.label}
// //                     style={[
// //                       styles.sprayItem,
// //                       isActive && styles.sprayItemActive
// //                     ]}
// //                     onPress={() => setSprayOption(opt)}
// //                   >
// //                     <Text style={[
// //                       styles.sprayText,
// //                       isActive && styles.sprayTextActive
// //                     ]}>
// //                       {opt.label}
// //                     </Text>
// //                   </TouchableOpacity>
// //                 );
// //               })}
// //             </View>
// //           </View>
// //         )}
// // </View>
// //  </SafeAreaView>

// // <View style={styles.bottomview}>
       
// // <View style={styles.btngroup}>
// //   {/* LEFT — Undo, Redo, Clear */}
// //   <View style={styles.leftbtngroup}>
   
    
// //      <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FFEDD5'}]} onPress={undo} disabled={!undoStack.length}>
// //       <Image source={require('../../assets/SVG.png')} style={styles.redoIcon} resizeMode="contain" />
// //     </TouchableOpacity>
// //     {redoStack.length>0 && 
// //     <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FFEDD5'}]} onPress={redo} disabled={!redoStack.length}>
// //         <Image source={require('../../assets/SVG.png')} style={[styles.redoIcon,{transform: [{ scaleX: -1 }]}]} resizeMode="contain" />
// //     </TouchableOpacity>}
// //     <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FEE2E2'}]} onPress={clearAll}>
// //       <Image source={require('../../assets/Vector.png')} style={styles.clearIcon} resizeMode="contain" />
// //     </TouchableOpacity>
// //   </View>

// //   {/* RIGHT — Pencil, Spray, Bucket (tool selector) */}
// //   <View style={styles.rightbtngroup}>
// //     <TouchableOpacity
// //       style={[styles.rightbtn, tool === 'bucket' && styles.rightbtnActive]}
// //       onPress={() => setTool('bucket')}
// //     >
// //       <Image source={require('../../assets/paintbrush.png')} style={styles.brushIcon} resizeMode="contain" />
// //       <Text style={[styles.rightbtnLabel, tool === 'bucket' && styles.rightbtnLabelActive]}>PINSEL</Text>
// //     </TouchableOpacity>
 
// //     <TouchableOpacity
// //   style={[styles.rightbtn, tool === 'pencil' && styles.rightbtnActive]}
// //   onPress={() => {
// //     if (tool === 'pencil') {
// //       setShowSizeBar(prev => !prev); // toggle on re-click
// //     } else {
// //       setTool('pencil');
// //       setShowSizeBar(true); // show when switching to pencil
// //     }
// //   }}
// // >
// //       <Image source={require('../../assets/pencil.png')} style={styles.pencilIcon} resizeMode="contain" />
// //       <Text style={[styles.rightbtnLabel, tool === 'pencil' && styles.rightbtnLabelActive]}>STIFT</Text>
// //     </TouchableOpacity>

// //     <TouchableOpacity
// //       style={[styles.rightbtn, tool === 'spray' && styles.rightbtnActive]}
     
// //        onPress={() => {
// //     if (tool === 'spray') {
// //       setShowSpraySizeBar(prev => !prev); // toggle on re-click
// //     } else {
// //       setTool('spray');
// //       setShowSpraySizeBar(true); // show when switching to spray
// //     }
// //   }}
// //     >
// //       <Image source={require('../../assets/spray.png')} style={styles.sprayIcon} resizeMode="contain" />
// //       <Text style={[styles.rightbtnLabel, tool === 'spray' && styles.rightbtnLabelActive]}>SPRAY</Text>
// //     </TouchableOpacity>

    
// //   </View>
// // </View>
           



// //        <ScrollView
// //   showsVerticalScrollIndicator={false}
// //   contentContainerStyle={styles.paletteScroll}
// // >
// //           {allColors.map(c => {
// //             const isCustom = customColors.includes(c);
// //             return (
// //               <TouchableOpacity
// //                 key={c}
// //                 style={[
// //                   styles.colorDot,
// //                   { backgroundColor: c },
// //                   c === color && styles.colorDotActive,
// //                   c === '#FFFFFF' && styles.colorDotWhite,
                 
// //                 ]}
               
// //                 onPress={() => {
// //   setColor(c);
// //   if (isPaletteEditMode) setIsPaletteEditMode(false);
// // }}
               
// //                 onLongPress={(e) => {
// //     e.stopPropagation();
// //     setIsPaletteEditMode(prev => !prev);
// //   }}
// //                 delayLongPress={500}
// //               >
// //              {isPaletteEditMode &&  <TouchableOpacity
// //                   style={styles.customColorBadge}
// //                   onPress={(e) => {
// //                     e.stopPropagation();
// //                     removeColorFromPalette(c);
// //                   }}
                   
// //                   activeOpacity={0.8}
// //                 >
// //                   <Icon name="close" size={8} color="#fff" />
// //                 </TouchableOpacity>}
// //               </TouchableOpacity>
// //             );
// //           })}
// //           <TouchableOpacity
// //             style={[styles.colorDot, styles.colorDotCustom]}
// //             onPress={() => { setIsPaletteEditMode(false);setTempColor(color); setShowPicker(true); }}
// //           >
// //             <Icon name="add" size={18} color="#6B7280" />
// //           </TouchableOpacity>
          
// //           {/* Reset Palette Button */}
// //           <TouchableOpacity
// //             style={[styles.colorDot, styles.resetPaletteBtn]}
// //              onPress={() => {
// //     resetPalette();
// //     setIsPaletteEditMode(false);
// //   }}
// //           >
// //             <Icon name="refresh" size={18} color="#fff" />
// //           </TouchableOpacity>
// //         </ScrollView>

// //         {/* ── Tools Row ───────────────────────────────────────── */}
     
// // </View>
     
// //       {/* ── Color Picker Modal ──────────────────────────────── */}
// //       <Modal visible={showPicker} transparent animationType="fade">
// //         <View style={styles.modalOverlay}>
// //            <LinearGradient colors={['#FDBA74', tempColor]} style={styles.pickerCard}>
// //             <View style={{alignItems:'center',justifyContent:'center',gap:12,padding:20}}>
// //           {/* <View style={styles.pickerCard}> */}
            
           
// //       <View style={{ width: 260, height: 260 }}>
// //   <ColorPicker
// //     style={{ flex: 1 }}
// //     color={tempColor}
// //     onColorChange={setTempColor}
// //     thumbSize={24}
// //     sliderSize={20}
// //     noSnap
// //     row={false}
// //   />
// // </View>
// //             <View style={styles.pickerBtns}>
// //               <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowPicker(false)}>
// //                 <Text style={styles.cancelText}>Cancel</Text>
// //               </TouchableOpacity>
// //               <TouchableOpacity
// //                 // style={[styles.applyBtn, { backgroundColor: tempColor }]}
// //                 style={styles.cancelBtn}
// //                 onPress={() => { 
// //                   setColor(tempColor); 
// //                   addCustomColor(tempColor);
// //                   setShowPicker(false); 
// //                 }}
// //               >
// //                 {/* <Text style={styles.applyText}> */}
// //                    <Text style={styles.cancelText}>Apply</Text>
// //               </TouchableOpacity>
// //             </View>
// //           </View>
// //           </LinearGradient>
// //         </View>
// //       </Modal>
// //     </LinearGradient>
// //   );
// // }

// // /* ── Tool Button component ───────────────────────────────── */
// // function ToolBtn({ icon, label, active, disabled, onPress, danger }) {
// //   return (
// //     <TouchableOpacity
// //       onPress={onPress} disabled={disabled}
// //       style={[styles.toolBtn, active && styles.toolBtnActive, disabled && styles.toolBtnDisabled]}
// //     >
// //       <Icon
// //         name={icon} size={22}
// //         color={active ? '#2563EB' : danger ? '#EF4444' : disabled ? '#9CA3AF' : '#4B5563'}
// //       />
// //       <Text style={[
// //         styles.toolLabel,
// //         active   && { color: '#2563EB' },
// //         danger   && { color: '#EF4444' },
// //         disabled && { color: '#9CA3AF' },
// //       ]}>{label}</Text>
// //     </TouchableOpacity>
// //   );
// // }

// // /* ── Styles ──────────────────────────────────────────────── */
// // const styles = StyleSheet.create({
 
// //   btngroup: {
// //   flexDirection: 'row',
// //   alignItems: 'center',
// //   width: '100%',
// //   gap: 12,
// //   paddingHorizontal: 4,
// // },

// // leftbtngroup: {
// //   flexDirection: 'column',
// //   alignItems: 'center',
// //   gap: 8,
// //   width: 48,
// // },

// // leftbtn: {
// //   width: 44,
// //   height: 44,
// //   borderWidth: 1.5,
// //   borderColor: '#D1D5DB',
// //   justifyContent: 'center',
// //   alignItems: 'center',
// //   borderRadius: 12,
// //   // backgroundColor: '#F9FAFB',
// // },

// // rightbtngroup: {
// //   flex: 1,
// //   flexDirection: 'row',
// //   justifyContent: 'space-between',
// //   gap: 8,
// // },

// // rightbtn: {
// //   flex: 1,
// //   height: 95,
// //   borderWidth: 1.5,
// //   borderColor: '#D1D5DB',
// //   borderRadius: 16,
// //   justifyContent: 'center',
// //   alignItems: 'center',
// //   gap: 6,
// //   backgroundColor: '#F9FAFB',
// // },

// // // Active tool highlight
// // rightbtnActive: {
// //   borderColor: '#A855F7',      // purple — reference screenshot jaisa
// //   backgroundColor: '#FAF5FF',
// //   borderWidth: 2,
// // },

// // rightbtnLabel: {
// //   fontSize: 9,
// //   fontWeight: '700',
// //   color: '#9CA3AF',
// //   letterSpacing: 0.5,
// // },

// // rightbtnLabelActive: {
// //   color: '#A855F7',
// // },

// // brushIcon:  { width: 32, height: 32 },
// // pencilIcon: { width: 32, height: 32 },
// // sprayIcon:  { width: 32, height: 32 },
// // redoIcon:   { width: 20, height: 20 ,backgroundColor:'#FFEDD5'},
// // clearIcon:  { width: 20, height: 20 },
// //   centered:    { flex: 1, alignItems: 'center', justifyContent: 'center' },
// //   loadingText: { color: '#fff', marginTop: 16, fontSize: 16, fontWeight: '500' },

// //   header: {
// //     height: 60, flexDirection: 'row', alignItems: 'center',
// //     justifyContent: 'space-between', paddingHorizontal: 8,
// //   },
// //   headerBtn:     { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 20 },
// //   headerCenter:  { flex: 1, alignItems: 'center' },
// //   headerTitle:   { color: '#fff', fontSize: 15, fontWeight: '700' },
// //   headerSub:     { color: '#FFF7ED', fontSize: 11, marginTop: 2 },
// //   headerActions: { flexDirection: 'row', gap: 4 },
// // topview:
// // {flex:2,flexDirection:'column',paddingHorizontal:12,gap:12,paddingVertical:10},
// // bottomview:{flexDirection:'column',paddingHorizontal:12,gap:12,marginTop:12 , backgroundColor:'#fff',paddingTop:50,borderRadius:50},
// //   canvasWrapper: {
// //     //  marginTop: 12,
// //     borderRadius: 24, overflow: 'hidden',
// //     backgroundColor: '#fff', aspectRatio: 1,
// //     shadowColor: '#000', shadowOffset: { width: 0, height: 6 },
// //     shadowOpacity: 0.2, shadowRadius: 12, elevation: 10,
// //   },

// //   zoomGroup: {
// //     position: 'absolute', right: 10, bottom: 10,
// //     gap: 6, alignItems: 'center',
// //   },
// //   zoomBtn: {
// //     width: 38, height: 38, borderRadius: 19,
// //     backgroundColor: 'rgba(255,255,255,0.92)',
// //     alignItems: 'center', justifyContent: 'center',
// //     shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.18, shadowRadius: 4, elevation: 5,
// //   },
// //   zoomReset: { marginTop: 2, backgroundColor: 'rgba(239,246,255,0.95)' },

// //   /* ── Pencil Size Bar ─────────────────────────────────────── */
// //   sizeBar: {
// //     flexDirection: 'row', alignItems: 'center',
// //     marginHorizontal: 12, marginTop: 8,
// //     paddingHorizontal: 14, paddingVertical: 8,
// //     backgroundColor: 'rgba(0,0,0,0.18)',
// //     borderRadius: 16,
// //   },
// //   sizeLabelText: {
// //     color: 'rgba(255,255,255,0.85)', fontWeight: '600',
// //     fontSize: 12, marginRight: 10, flexShrink: 0,
// //   },
// //   sizeOptions: {
// //     flexDirection: 'row', gap: 0, alignItems: 'center', flex: 1, justifyContent: 'center',
// //   },
// //   sizeOption: {
// //     alignItems: 'center', justifyContent: 'center',
// //     paddingHorizontal: 8, paddingVertical: 6,
// //     borderRadius: 12, minWidth: 42, gap: 4,
// //   },
// //   sizeOptionActive: {
// //     backgroundColor: 'rgba(255,255,255,0.2)',
// //     borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.7)',
// //   },
// //   sizeName: {
// //     fontSize: 10, fontWeight: '500', color: 'rgba(255,255,255,0.5)',
// //   },
// //   sizeNameActive: {
// //     color: '#fff', fontWeight: '700',
// //   },

// //   /* ── Color Palette ──────────────────────────────────────── */
// //  paletteScroll: {
// //   flexDirection: 'row',
// //   flexWrap: 'wrap',      // 🔥 Important
// //   paddingHorizontal: 12,
// //   paddingVertical: 10,
// //   gap: 10,
// // },
// //   colorDot:       { width: 34, height: 34, borderRadius: 17, position: 'relative' },
// //   colorDotActive: { borderWidth: 3, borderColor: '#1F2937', transform: [{ scale: 1.15 }] },
// //   colorDotWhite:  { borderWidth: 1.5, borderColor: '#D1D5DB' },
// //   colorDotCustom: { backgroundColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' },
// //   customColorDot: { 
// //     borderWidth: 2, 
// //     borderColor: '#FFD700',
// //     shadowColor: '#FFD700',
// //     shadowOffset: { width: 0, height: 0 },
// //     shadowOpacity: 0.5,
// //     shadowRadius: 4,
// //     elevation: 5,
// //   },
// //   customColorBadge: {
// //     position: 'absolute',
// //     top: -4,
// //     right: -4,
// //     backgroundColor: '#EF4444',
// //     width: 14,
// //     height: 14,
// //     borderRadius: 7,
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //     borderWidth: 1,
// //     borderColor: '#fff',
// //   },
// //   resetPaletteBtn: {
// //     backgroundColor: '#EF4444',
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //     borderWidth: 2,
// //     borderColor: '#fff',
// //   },

// //   /* ── Tools ──────────────────────────────────────────────── */
// //   toolsRow: {
// //     flexDirection: 'row', justifyContent: 'center',
// //      gap: 6,
// //   },
// //   toolBtn: {
// //     flex: 1, maxWidth: 64, paddingVertical: 8, borderRadius: 14,
// //     backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', gap: 4,
// //   },
// //   toolBtnActive:   { backgroundColor: '#EFF6FF', borderWidth: 2, borderColor: '#2563EB' },
// //   toolBtnDisabled: { opacity: 0.35 },
// //   toolLabel:       { fontSize: 9, fontWeight: '600', color: '#4B5563' },

// //   /* ── Modal ──────────────────────────────────────────────── */
// //   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', alignItems: 'center' },
// //   pickerCard:   { width: '88%', backgroundColor: '#ffffff', borderRadius: 24,  alignItems: 'center' },
// //   pickerTitle:  { fontSize: 18, fontWeight: '700', marginBottom: 20, color: '#1F2937' },
// //   pickerBtns:   { flexDirection: 'row', gap: 12, marginTop: 20, width: '100%' },
// //   cancelBtn:    { flex: 1, backgroundColor: '#F3F4F6', paddingVertical: 13, borderRadius: 14, alignItems: 'center' },
// //   cancelText:   { color: '#6B7280', fontWeight: '600', fontSize: 15 },
// //   applyBtn:     { flex: 1, paddingVertical: 13, borderRadius: 14, alignItems: 'center' },
// //   applyText:    { color: '#fff', fontWeight: '700', fontSize: 15 },
// //   sizeBarNew: {
// //     // marginHorizontal: 14,
// //     // marginTop: 10,
// //     padding: 16,
// //     borderRadius: 22,
// //     backgroundColor: 'rgba(255,255,255,0.12)',
// //   },

// //   sizeHeader: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     gap: 6,
// //     justifyContent:'center',marginBottom:0
// //   },

// //   sizeHeaderText: {
// //     color: '#E5E7EB',
// //     fontSize: 13,
// //     fontWeight: '600',
// //   },

// //   sizeRow: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     alignItems: 'flex-end',
// //   },

// //   sizeItem: {
// //     alignItems: 'center',
// //     flex: 1,
// //   },

// //   sizeDot: {
// //     marginBottom: 4,
// //     borderWidth: 1,
// //     borderColor: 'rgba(255,255,255,0.35)',
// //   },

// //   sizeDotActive: {
// //     borderWidth: 2,
// //     borderColor: '#FFFFFF',
// //     transform: [{ scale: 1.15 }],
// //   },

// //   sizeText: {
// //     fontSize: 10,
// //     color: 'rgba(255,255,255,0.6)',
// //     fontWeight: '500',
// //   },

// //   sizeTextActive: {
// //     color: '#FFFFFF',
// //     fontWeight: '700',
// //   },
// //   /* ── Spray Bar ───────────────────────────── */
// //   sprayBar: {
    
// //    padding: 16,
// //     borderRadius: 22,
// //     backgroundColor: 'rgba(255,255,255,0.12)',
// //   },

// //   sprayHeader: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     gap: 6,
// //     justifyContent:'center',marginBottom:10
// //   },

// //   sprayHeaderText: {
// //     color: '#E5E7EB',
// //     fontSize: 13,
// //     fontWeight: '600',
// //   },

// //   sprayRow: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //   },

// //   sprayItem: {
// //     flex: 1,
// //     marginHorizontal: 4,
// //     paddingVertical: 8,
// //     borderRadius: 14,
// //     alignItems: 'center',
// //     backgroundColor: 'rgba(255,255,255,0.15)',
// //   },

// //   sprayItemActive: {
// //     backgroundColor: '#EFF6FF',
// //     borderWidth: 2,
// //     borderColor: '#2563EB',
// //   },

// //   sprayText: {
// //     fontSize: 12,
// //     fontWeight: '600',
// //     color: 'rgba(255,255,255,0.7)',
// //   },

// //   sprayTextActive: {
// //     color: '#2563EB',
// //   },
// // });
// // 


// import React, { useEffect, useRef, useState, useCallback } from 'react';
// import {
//   SafeAreaView, View, TouchableOpacity, StyleSheet,
//   Text, Modal, Alert, ScrollView, ActivityIndicator,
//   Share, PanResponder, Animated, Image,
// } from 'react-native';
// import Svg, {
//   Path, Circle, Rect, Ellipse, Polygon, G,
//   Defs, Pattern, Line,
//   Filter, FeTurbulence, FeColorMatrix, FeBlend, FeComposite,
// } from 'react-native-svg';
// import Icon from 'react-native-vector-icons/Ionicons';
// import LinearGradient from 'react-native-linear-gradient';
// import ColorPicker from 'react-native-wheel-color-picker';
// import ViewShot from 'react-native-view-shot';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// import { getProductById, saveColoredVersion, getColoredVersion, BASE_URL } from '../services/api';
// import { parseSvgShapes, extractViewBox, applyFill, resetFills } from '../utils/parseSvgToPaths';

// /* ────────────────────────────────────────────────────────── */
// const DEFAULT_PRESET_COLORS = [
//   '#FF5A5F', '#FF8C42', '#FBBF24', '#84CC16',
//   '#22C55E', '#06B6D4', '#3B82F6', '#8B5CF6',
//   '#EC4899', '#000000', '#6B7280', '#FFFFFF',
// ];
// const STORAGE_KEY = '@coloring_app_palette';

// /* ══════════════════════════════════════════════════════════
//    PATTERN SYSTEM
// ══════════════════════════════════════════════════════════ */
// const FILL_PATTERNS = [
//   { id: 'solid',         label: 'Solid',   },
//   { id: 'pencil_light',  label: 'Pencil',  },
//   { id: 'pencil_medium', label: 'Crayon',  },
//   { id: 'pencil_rough',  label: 'Sketch',  },
//   { id: 'dots',          label: 'Dots',    },
//   { id: 'stripes_h',     label: 'Lines',   },
//   { id: 'stripes_d',     label: 'Diag',    },
//   { id: 'crosshatch',    label: 'Grid',    },
//   { id: 'checker',       label: 'Chess',   },
//   { id: 'zigzag',        label: 'Zigzag',  },
//   { id: 'diamonds',      label: 'Diamond', },
//   { id: 'bricks',        label: 'Bricks',  },
//   { id: 'waves',         label: 'Waves',   },
// ];

// const colorToId    = (hex) => hex.replace('#', '').toUpperCase();
// const patternFillId = (type, color) => `pat_${type}_${colorToId(color)}`;
// const makeFillValue = (type, color) =>
//   (!type || type === 'solid') ? color : `url(#${patternFillId(type, color)})`;

// /* ── Seeded deterministic RNG — same result every render ─── */
// const makeRand = (seed) => {
//   let s = seed >>> 0;
//   return () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 0x100000000; };
// };
// const pidSeed = (pid) =>
//   pid.split('').reduce((a, c) => (Math.imul(31, a) + c.charCodeAt(0)) >>> 0, 0);

// /* ── Pencil stroke JSX lines (deterministic) ─────────────── */
// const makePencilJSX = (pid, count, S, opacity, sw, range = 30) => {
//   const rand = makeRand(pidSeed(pid));
//   return Array.from({ length: count }, (_, i) => {
//     const x1 = rand() * S, y1 = rand() * S;
//     const len = S * 0.22 + rand() * S * 0.55;
//     const a   = (rand() * range * 2 - range) * (Math.PI / 180);
//     return (
//       <Line key={i}
//         x1={x1.toFixed(1)} y1={y1.toFixed(1)}
//         x2={(x1 + Math.cos(a) * len).toFixed(1)}
//         y2={(y1 + Math.sin(a) * len).toFixed(1)}
//         stroke={`rgba(0,0,0,${opacity})`} strokeWidth={sw} strokeLinecap="round" />
//     );
//   });
// };

// /* ── Pencil stroke SVG strings (for file saving) ─────────── */
// const makePencilStr = (pid, count, S, opacity, sw, range = 30) => {
//   const rand = makeRand(pidSeed(pid));
//   return Array.from({ length: count }, () => {
//     const x1 = rand() * S, y1 = rand() * S;
//     const len = S * 0.22 + rand() * S * 0.55;
//     const a   = (rand() * range * 2 - range) * (Math.PI / 180);
//     return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x1+Math.cos(a)*len).toFixed(1)}" y2="${(y1+Math.sin(a)*len).toFixed(1)}" stroke="rgba(0,0,0,${opacity})" stroke-width="${sw}" stroke-linecap="round"/>`;
//   }).join('');
// };

// /* ── Build JSX pattern element ───────────────────────────── */
// const buildPatternJSX = (pid, type, color) => {
//   switch (type) {

//     /* ✅ SUPER FIXED: pencil_light with 64x larger size */
//     case 'pencil_light': {
//       const S = 2000;  // ← CHANGED FROM 208 TO 1664 (64x original)
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width={S} height={S} patternUnits="userSpaceOnUse"
        
//         >
//           <Rect width={S} height={S} fill={color} />
//           <Rect width={S} height={S} fill="rgba(255,255,255,0.20)" />
//           {makePencilJSX(pid+'a', 1408, S, 0.09, 0.8, 20)}  {/* ← CHANGED FROM 176 TO 1408 (64x) */}
//           {makePencilJSX(pid+'b', 768, S, 0.06, 0.6, 25)}   {/* ← CHANGED FROM 96 TO 768 (64x) */}
//         </Pattern>
//       );
//     }

//     /* ✅ SUPER FIXED: pencil_medium with 64x larger size */
//     case 'pencil_medium': {
//       const S = 2000;  // ← CHANGED FROM 240 TO 1920 (64x original)
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width={S} height={S} patternUnits="userSpaceOnUse">
//           <Rect width={S} height={S} fill={color} />
//           <Rect width={S} height={S} fill="rgba(255,255,255,0.14)" />
//           {makePencilJSX(pid+'a', 1600, S, 0.15, 2.0, 22)}   {/* ← CHANGED FROM 200 TO 1600 (64x) */}
//           {makePencilJSX(pid+'b', 960, S, 0.09, 1.4, 18)}    {/* ← CHANGED FROM 120 TO 960 (64x) */}
//           {makePencilJSX(pid+'c', 512, S, 0.06, 2.8, 30)}    {/* ← CHANGED FROM 64 TO 512 (64x) */}
//         </Pattern>
//       );
//     }

//     /* ✅ SUPER FIXED: pencil_rough with 64x larger size */
//     case 'pencil_rough': {
//       const S = 2000;  // ← CHANGED FROM 272 TO 2176 (64x original)
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width={S} height={S} patternUnits="userSpaceOnUse">
//           <Rect width={S} height={S} fill={color} />
//           <Rect width={S} height={S} fill="rgba(255,255,255,0.08)" />
//           {makePencilJSX(pid+'a', 2048, S, 0.17, 1.5, 40)}   {/* ← CHANGED FROM 256 TO 2048 (64x) */}
//           {makePencilJSX(pid+'b', 1280, S, 0.11, 1.0, 35)}   {/* ← CHANGED FROM 160 TO 1280 (64x) */}
//           {makePencilJSX(pid+'c', 768, S, 0.22, 2.2, 45)}    {/* ← CHANGED FROM 96 TO 768 (64x) */}
//           {makePencilJSX(pid+'w', 320, S, -0.18, 0.7, 25)}   {/* ← CHANGED FROM 40 TO 320 (64x) */}
//         </Pattern>
//       );
//     }

//     case 'dots':
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
//           <Rect width="28" height="28" fill={color} />
//           <Circle cx="14" cy="14" r="7" fill="rgba(0,0,0,0.30)" />
//         </Pattern>
//       );
//     case 'stripes_h':
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
//           <Rect width="28" height="28" fill={color} />
//           <Line x1="0" y1="9"  x2="28" y2="9"  stroke="rgba(0,0,0,0.30)" strokeWidth="5" />
//           <Line x1="0" y1="23" x2="28" y2="23" stroke="rgba(0,0,0,0.30)" strokeWidth="5" />
//         </Pattern>
//       );
//     case 'stripes_d':
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width="28" height="28"
//           patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
//           <Rect width="28" height="28" fill={color} />
//           <Line x1="0" y1="9"  x2="28" y2="9"  stroke="rgba(0,0,0,0.30)" strokeWidth="5" />
//           <Line x1="0" y1="23" x2="28" y2="23" stroke="rgba(0,0,0,0.30)" strokeWidth="5" />
//         </Pattern>
//       );
//     case 'crosshatch':
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
//           <Rect width="24" height="24" fill={color} />
//           <Line x1="0"  y1="0"  x2="24" y2="24" stroke="rgba(0,0,0,0.28)" strokeWidth="3.5" />
//           <Line x1="24" y1="0"  x2="0"  y2="24" stroke="rgba(0,0,0,0.28)" strokeWidth="3.5" />
//         </Pattern>
//       );
//     case 'checker':
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
//           <Rect width="24" height="24" fill={color} />
//           <Rect x="0"  y="0"  width="12" height="12" fill="rgba(0,0,0,0.22)" />
//           <Rect x="12" y="12" width="12" height="12" fill="rgba(0,0,0,0.22)" />
//         </Pattern>
//       );
//     case 'zigzag':
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width="28" height="14" patternUnits="userSpaceOnUse">
//           <Rect width="28" height="14" fill={color} />
//           <Path d="M0,7 L7,0 L14,7 L21,0 L28,7"   stroke="rgba(0,0,0,0.32)" strokeWidth="3" fill="none" />
//           <Path d="M0,14 L7,7 L14,14 L21,7 L28,14" stroke="rgba(0,0,0,0.32)" strokeWidth="3" fill="none" />
//         </Pattern>
//       );
//     case 'diamonds':
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width="26" height="26" patternUnits="userSpaceOnUse">
//           <Rect width="26" height="26" fill={color} />
//           <Path d="M13,1 L25,13 L13,25 L1,13 Z" fill="rgba(0,0,0,0.26)" />
//         </Pattern>
//       );
//     case 'bricks':
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width="30" height="18" patternUnits="userSpaceOnUse">
//           <Rect width="30" height="18" fill={color} />
//           <Line x1="0"  y1="0"  x2="30" y2="0"  stroke="rgba(0,0,0,0.28)" strokeWidth="2.5" />
//           <Line x1="0"  y1="9"  x2="30" y2="9"  stroke="rgba(0,0,0,0.28)" strokeWidth="2.5" />
//           <Line x1="0"  y1="18" x2="30" y2="18" stroke="rgba(0,0,0,0.28)" strokeWidth="2.5" />
//           <Line x1="15" y1="0"  x2="15" y2="9"  stroke="rgba(0,0,0,0.28)" strokeWidth="2.5" />
//           <Line x1="0"  y1="9"  x2="0"  y2="18" stroke="rgba(0,0,0,0.28)" strokeWidth="2.5" />
//           <Line x1="30" y1="9"  x2="30" y2="18" stroke="rgba(0,0,0,0.28)" strokeWidth="2.5" />
//         </Pattern>
//       );
//     case 'waves':
//       return (
//         <Pattern key={pid} id={pid} x="0" y="0" width="30" height="20" patternUnits="userSpaceOnUse">
//           <Rect width="30" height="20" fill={color} />
//           <Path d="M0,5 Q7.5,0 15,5 Q22.5,10 30,5"    stroke="rgba(0,0,0,0.30)" strokeWidth="3" fill="none" />
//           <Path d="M0,15 Q7.5,10 15,15 Q22.5,20 30,15" stroke="rgba(0,0,0,0.30)" strokeWidth="3" fill="none" />
//         </Pattern>
//       );
//     default:
//       return null;
//   }
// };

// /* ── Build SVG string pattern (for file saving) ──────────── */
// const buildPatternString = (id, type, color) => {
//   switch (type) {
//     /* ✅ SUPER FIXED: pencil_light with 64x larger size */
//     case 'pencil_light': {
//       const S = 1664;  // ← CHANGED FROM 208 TO 1664 (64x original)
//       return `<pattern id="${id}" x="0" y="0" width="${S}" height="${S}" patternUnits="userSpaceOnUse"><rect width="${S}" height="${S}" fill="${color}"/><rect width="${S}" height="${S}" fill="rgba(255,255,255,0.20)"/>${makePencilStr(id+'a',1408,S,0.09,0.8,20)}${makePencilStr(id+'b',768,S,0.06,0.6,25)}</pattern>`;
//     }
//     /* ✅ SUPER FIXED: pencil_medium with 64x larger size */
//     case 'pencil_medium': {
//       const S = 1920;  // ← CHANGED FROM 240 TO 1920 (64x original)
//       return `<pattern id="${id}" x="0" y="0" width="${S}" height="${S}" patternUnits="userSpaceOnUse"><rect width="${S}" height="${S}" fill="${color}"/><rect width="${S}" height="${S}" fill="rgba(255,255,255,0.14)"/>${makePencilStr(id+'a',1600,S,0.15,2.0,22)}${makePencilStr(id+'b',960,S,0.09,1.4,18)}${makePencilStr(id+'c',512,S,0.06,2.8,30)}</pattern>`;
//     }
//     /* ✅ SUPER FIXED: pencil_rough with 64x larger size */
//     case 'pencil_rough': {
//       const S = 2176;  // ← CHANGED FROM 272 TO 2176 (64x original)
//       return `<pattern id="${id}" x="0" y="0" width="${S}" height="${S}" patternUnits="userSpaceOnUse"><rect width="${S}" height="${S}" fill="${color}"/><rect width="${S}" height="${S}" fill="rgba(255,255,255,0.08)"/>${makePencilStr(id+'a',2048,S,0.17,1.5,40)}${makePencilStr(id+'b',1280,S,0.11,1.0,35)}${makePencilStr(id+'c',768,S,0.22,2.2,45)}</pattern>`;
//     }
//     case 'dots':        return `<pattern id="${id}" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="${color}"/><circle cx="14" cy="14" r="7" fill="rgba(0,0,0,0.30)"/></pattern>`;
//     case 'stripes_h':   return `<pattern id="${id}" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="${color}"/><line x1="0" y1="9" x2="28" y2="9" stroke="rgba(0,0,0,0.30)" stroke-width="5"/><line x1="0" y1="23" x2="28" y2="23" stroke="rgba(0,0,0,0.30)" stroke-width="5"/></pattern>`;
//     case 'stripes_d':   return `<pattern id="${id}" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="28" height="28" fill="${color}"/><line x1="0" y1="9" x2="28" y2="9" stroke="rgba(0,0,0,0.30)" stroke-width="5"/><line x1="0" y1="23" x2="28" y2="23" stroke="rgba(0,0,0,0.30)" stroke-width="5"/></pattern>`;
//     case 'crosshatch':  return `<pattern id="${id}" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="${color}"/><line x1="0" y1="0" x2="24" y2="24" stroke="rgba(0,0,0,0.28)" stroke-width="3.5"/><line x1="24" y1="0" x2="0" y2="24" stroke="rgba(0,0,0,0.28)" stroke-width="3.5"/></pattern>`;
//     case 'checker':     return `<pattern id="${id}" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="${color}"/><rect x="0" y="0" width="12" height="12" fill="rgba(0,0,0,0.22)"/><rect x="12" y="12" width="12" height="12" fill="rgba(0,0,0,0.22)"/></pattern>`;
//     case 'zigzag':      return `<pattern id="${id}" x="0" y="0" width="28" height="14" patternUnits="userSpaceOnUse"><rect width="28" height="14" fill="${color}"/><path d="M0,7 L7,0 L14,7 L21,0 L28,7" stroke="rgba(0,0,0,0.32)" stroke-width="3" fill="none"/><path d="M0,14 L7,7 L14,14 L21,7 L28,14" stroke="rgba(0,0,0,0.32)" stroke-width="3" fill="none"/></pattern>`;
//     case 'diamonds':    return `<pattern id="${id}" x="0" y="0" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="${color}"/><path d="M13,1 L25,13 L13,25 L1,13 Z" fill="rgba(0,0,0,0.26)"/></pattern>`;
//     case 'bricks':      return `<pattern id="${id}" x="0" y="0" width="30" height="18" patternUnits="userSpaceOnUse"><rect width="30" height="18" fill="${color}"/><line x1="0" y1="0" x2="30" y2="0" stroke="rgba(0,0,0,0.28)" stroke-width="2.5"/><line x1="0" y1="9" x2="30" y2="9" stroke="rgba(0,0,0,0.28)" stroke-width="2.5"/><line x1="0" y1="18" x2="30" y2="18" stroke="rgba(0,0,0,0.28)" stroke-width="2.5"/><line x1="15" y1="0" x2="15" y2="9" stroke="rgba(0,0,0,0.28)" stroke-width="2.5"/><line x1="0" y1="9" x2="0" y2="18" stroke="rgba(0,0,0,0.28)" stroke-width="2.5"/><line x1="30" y1="9" x2="30" y2="18" stroke="rgba(0,0,0,0.28)" stroke-width="2.5"/></pattern>`;
//     case 'waves':       return `<pattern id="${id}" x="0" y="0" width="30" height="20" patternUnits="userSpaceOnUse"><rect width="30" height="20" fill="${color}"/><path d="M0,5 Q7.5,0 15,5 Q22.5,10 30,5" stroke="rgba(0,0,0,0.30)" stroke-width="3" fill="none"/><path d="M0,15 Q7.5,10 15,15 Q22.5,20 30,15" stroke="rgba(0,0,0,0.30)" stroke-width="3" fill="none"/></pattern>`;
//     default: return '';
//   }
// };

// /* ── Tool options ────────────────────────────────────────── */
// const SPRAY_OPTIONS = [
//   { label: 'XXS', dots: 6,   spread: 10, size: 0.8 },
//   { label: 'XS',  dots: 12,  spread: 14, size: 1.0 },
//   { label: 'S',   dots: 20,  spread: 19, size: 1.2 },
//   { label: 'M',   dots: 30,  spread: 25, size: 1.5 },
//   { label: 'L',   dots: 42,  spread: 32, size: 1.9 },
//   { label: 'XL',  dots: 56,  spread: 40, size: 2.3 },
//   { label: 'XXL', dots: 72,  spread: 49, size: 2.8 },
//   { label: 'MAX', dots: 90,  spread: 60, size: 3.3 },
// ];
// const PENCIL_SIZES = [
//   { label: 'XXS', value: 3,   dot: 4  },
//   { label: 'XS',  value: 8,   dot: 6  },
//   { label: 'S',   value: 15,  dot: 8  },
//   { label: 'M',   value: 30,  dot: 12 },
//   { label: 'L',   value: 50,  dot: 16 },
//   { label: 'XL',  value: 75,  dot: 20 },
//   { label: 'XXL', value: 100, dot: 24 },
//   { label: 'MAX', value: 140, dot: 30 },
// ];

// const PENCIL_PATTERN_IDS = new Set(['pencil_light', 'pencil_medium', 'pencil_rough']);

// const MIN_SCALE = 1.0, MAX_SCALE = 5.0, ZOOM_STEP = 0.5, TAP_SLOP = 6;

// /* ══════════════════════════════════════════════════════════ */
// export default function SvgBucketColoringScreen({ route, navigation }) {
//   const { productId, title } = route.params;
//   useEffect(() => { navigation.setOptions({ gestureEnabled: false, headerLeft: () => null }); }, [navigation]);

//   const [shapes,           setShapes]           = useState([]);
//   const [viewBox,          setViewBox]          = useState({ minX: 0, minY: 0, width: 512, height: 512, viewBox: '0 0 512 512' });
//   const [tool,             setTool]             = useState('bucket');
//   const [color,            setColor]            = useState('#FF5A5F');
//   const [tempColor,        setTempColor]        = useState('#FF5A5F');
//   const [selectedPattern,  setSelectedPattern]  = useState('solid');
//   const [pencilSize,       setPencilSize]       = useState(PENCIL_SIZES[1]);
//   const [undoStack,        setUndoStack]        = useState([]);
//   const [redoStack,        setRedoStack]        = useState([]);
//   const [drawnPaths,       setDrawnPaths]       = useState([]);
//   const [currentLivePath,  setCurrentLivePath]  = useState(null);
//   const [sprayDots,        setSprayDots]        = useState([]);
//   const [showPicker,       setShowPicker]       = useState(false);
//   const [loading,          setLoading]          = useState(true);
//   const [saving,           setSaving]           = useState(false);
//   const [sprayOption,      setSprayOption]      = useState(SPRAY_OPTIONS[1]);
//   const [showSizeBar,      setShowSizeBar]      = useState(false);
//   const [showSpraySizeBar, setShowSpraySizeBar] = useState(false);
//   const [customColors,     setCustomColors]     = useState([]);
//   const [presetColors,     setPresetColors]     = useState(DEFAULT_PRESET_COLORS);
//   const [isPaletteEditMode,setIsPaletteEditMode]= useState(false);
//   const allColors = [...presetColors, ...customColors];

//   /* ── Palette persistence ─────────────────────────────────── */
//   useEffect(() => { loadPalette(); }, []);
//   const loadPalette = async () => {
//     try {
//       const saved = await AsyncStorage.getItem(STORAGE_KEY);
//       if (saved) { const { preset, custom } = JSON.parse(saved); setPresetColors(preset || DEFAULT_PRESET_COLORS); setCustomColors(custom || []); }
//     } catch {}
//   };
//   const savePalette = useCallback(async (p, c) => {
//     try { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ preset: p, custom: c })); } catch {}
//   }, []);
//   useEffect(() => { savePalette(presetColors, customColors); }, [presetColors, customColors, savePalette]);

//   const resetPalette = () => {
//     Alert.alert('Reset Palette', 'Restore default colors?', [
//       { text: 'Cancel', style: 'cancel' },
//       { text: 'Reset', style: 'destructive', onPress: () => { setPresetColors(DEFAULT_PRESET_COLORS); setCustomColors([]); setColor(DEFAULT_PRESET_COLORS[0]); } },
//     ]);
//   };

//   /* ── Animated transform ─────────────────────────────────── */
//   const animScale  = useRef(new Animated.Value(1)).current;
//   const animTransX = useRef(new Animated.Value(0)).current;
//   const animTransY = useRef(new Animated.Value(0)).current;
//   const scaleRef   = useRef(1);
//   const transXRef  = useRef(0);
//   const transYRef  = useRef(0);
//   const layoutRef  = useRef({ width: 1, height: 1 });
//   const currentPathRef  = useRef('');
//   const currentColorRef = useRef(color);
//   const pencilSizeRef   = useRef(pencilSize.value);
//   const pathIdCounter   = useRef(0);
//   const viewShotRef     = useRef(null);

//   useEffect(() => { currentColorRef.current = color; },          [color]);
//   useEffect(() => { pencilSizeRef.current   = pencilSize.value; }, [pencilSize]);
//   useEffect(() => {
//     const s1 = animScale.addListener(({ value }) => { scaleRef.current = value; });
//     const s2 = animTransX.addListener(({ value }) => { transXRef.current = value; });
//     const s3 = animTransY.addListener(({ value }) => { transYRef.current = value; });
//     return () => { animScale.removeListener(s1); animTransX.removeListener(s2); animTransY.removeListener(s3); };
//   }, []);

//   const vbW = viewBox.width, vbH = viewBox.height;
//   const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
//   const clampTrans = (tx, ty, sc) => {
//     const { width, height } = layoutRef.current;
//     return {
//       x: clamp(tx, -(width  * (sc-1))/2, (width  * (sc-1))/2),
//       y: clamp(ty, -(height * (sc-1))/2, (height * (sc-1))/2),
//     };
//   };
//   const applyTransform = (newScale, newTx, newTy, animated = true) => {
//     const sc = clamp(newScale, MIN_SCALE, MAX_SCALE);
//     const { x, y } = clampTrans(newTx, newTy, sc);
//     if (animated) {
//       Animated.parallel([
//         Animated.spring(animScale,  { toValue: sc, useNativeDriver: true }),
//         Animated.spring(animTransX, { toValue: x,  useNativeDriver: true }),
//         Animated.spring(animTransY, { toValue: y,  useNativeDriver: true }),
//       ]).start();
//     } else { animScale.setValue(sc); animTransX.setValue(x); animTransY.setValue(y); }
//   };
//   const zoomIn    = () => applyTransform(scaleRef.current + ZOOM_STEP, transXRef.current, transYRef.current);
//   const zoomOut   = () => applyTransform(scaleRef.current - ZOOM_STEP, transXRef.current, transYRef.current);
//   const resetZoom = () => applyTransform(1, 0, 0);
//   const touchDist = (t) => Math.sqrt((t[0].pageX-t[1].pageX)**2+(t[0].pageY-t[1].pageY)**2);
//   const touchMid  = (t) => ({ x:(t[0].pageX+t[1].pageX)/2, y:(t[0].pageY+t[1].pageY)/2 });

//   const gs = useRef({
//     isPinching:false,initDist:0,initScale:1,initMidX:0,initMidY:0,initTransX:0,initTransY:0,
//     isPanning:false,panStartX:0,panStartY:0,panInitTransX:0,panInitTransY:0,grantX:0,grantY:0,moved:false,
//   });

//   const panResponder = useRef(PanResponder.create({
//     onStartShouldSetPanResponder: () => true,
//     onMoveShouldSetPanResponder:  () => true,
//     onPanResponderGrant: (e) => {
//       const g = gs.current, t = e.nativeEvent.touches;
//       g.moved=false; g.grantX=t[0].pageX; g.grantY=t[0].pageY;
//       if (t.length >= 2) {
//         g.isPinching=true; g.isPanning=false;
//         g.initDist=touchDist(t); g.initScale=scaleRef.current;
//         const mid=touchMid(t); g.initMidX=mid.x; g.initMidY=mid.y;
//         g.initTransX=transXRef.current; g.initTransY=transYRef.current;
//       } else {
//         g.isPinching=false; g.isPanning=false;
//         g.panStartX=t[0].pageX; g.panStartY=t[0].pageY;
//         g.panInitTransX=transXRef.current; g.panInitTransY=transYRef.current;
//       }
//     },
//     onPanResponderMove: (e) => {
//       const g=gs.current, t=e.nativeEvent.touches;
//       if (t.length >= 2) {
//         g.isPanning=false; g.isPinching=true; g.moved=true;
//         const dist=touchDist(t), newSc=clamp(g.initScale*(dist/g.initDist),MIN_SCALE,MAX_SCALE);
//         const mid=touchMid(t), {width,height}=layoutRef.current;
//         const ox=g.initMidX-width/2, oy=g.initMidY-height/2, sc2=newSc/g.initScale;
//         const {x,y}=clampTrans((g.initTransX-ox)*sc2+ox+(mid.x-g.initMidX),(g.initTransY-oy)*sc2+oy+(mid.y-g.initMidY),newSc);
//         animScale.setValue(newSc); animTransX.setValue(x); animTransY.setValue(y);
//       } else if (!g.isPinching) {
//         const dx=t[0].pageX-g.panStartX, dy=t[0].pageY-g.panStartY;
//         if (Math.sqrt(dx*dx+dy*dy)>TAP_SLOP){g.moved=true;g.isPanning=true;}
//         if (g.isPanning){const{x,y}=clampTrans(g.panInitTransX+dx,g.panInitTransY+dy,scaleRef.current);animTransX.setValue(x);animTransY.setValue(y);}
//       }
//     },
//     onPanResponderRelease: () => { gs.current.isPinching=false; gs.current.isPanning=false; setTimeout(()=>{gs.current.moved=false;},100); },
//   })).current;

//   useEffect(() => { loadProduct(); }, []);
//   const loadProduct = async () => {
//     try {
//       setLoading(true);
//       const res=await getProductById(productId);
//       const svgText=await fetch(`${BASE_URL}${res.data.product.image}`).then(r=>r.text());
//       const vb=extractViewBox(svgText), parsed=parseSvgShapes(svgText);
//       setViewBox(vb);
//       try {
//         const savedRes=await getColoredVersion(productId);
//         const saved=savedRes.data?.colored;
//         if (saved?.svgData) {
//           const ss=parseSvgShapes(saved.svgData);
//           setShapes(parsed.map(s=>{const m=ss.find(x=>x.id===s.id);return m?{...s,fill:m.fill}:s;}));
//         } else setShapes(parsed);
//       } catch { setShapes(parsed); }
//     } catch { Alert.alert('Error','Failed to load the coloring image.'); navigation.goBack(); }
//     finally { setLoading(false); }
//   };

//   const pushUndo = useCallback(() => {
//     setUndoStack(s=>[...s.slice(-29),{shapes:[...shapes],drawnPaths:[...drawnPaths],sprayDots:[...sprayDots]}]);
//     setRedoStack([]);
//   }, [shapes,drawnPaths,sprayDots]);

//   const undo = () => {
//     if (!undoStack.length) return;
//     const prev=undoStack[undoStack.length-1];
//     setRedoStack(s=>[{shapes:[...shapes],drawnPaths:[...drawnPaths],sprayDots:[...sprayDots]},...s]);
//     setShapes(prev.shapes); setDrawnPaths(prev.drawnPaths); setSprayDots(prev.sprayDots);
//     setUndoStack(s=>s.slice(0,-1));
//   };
//   const redo = () => {
//     if (!redoStack.length) return;
//     const next=redoStack[0];
//     setUndoStack(s=>[...s,{shapes:[...shapes],drawnPaths:[...drawnPaths],sprayDots:[...sprayDots]}]);
//     setShapes(next.shapes); setDrawnPaths(next.drawnPaths); setSprayDots(next.sprayDots);
//     setRedoStack(s=>s.slice(1));
//   };

//   const fillRegion = (id) => {
//     if (gs.current.moved) return;
//     pushUndo();
//     setShapes(prev => applyFill(prev, id, makeFillValue(selectedPattern, color)));
//   };

//   const clearAll = () => {
//     Alert.alert('Clear All Colors?','This will reset the entire image.',[
//       {text:'Cancel',style:'cancel'},
//       {text:'Clear',style:'destructive',onPress:()=>{
//         pushUndo(); setShapes(prev=>resetFills(prev)); setDrawnPaths([]); setSprayDots([]);
//         currentPathRef.current=''; setCurrentLivePath(null);
//       }},
//     ]);
//   };

//   const addCustomColor = (newColor) => {
//     if (allColors.includes(newColor)){setColor(newColor);return;}
//     setPresetColors(prev=>[newColor,...prev].slice(0,14)); setCustomColors([]);
//   };
//   const removeColorFromPalette = (c) => {
//     setPresetColors(prev=>prev.filter(x=>x!==c)); setCustomColors(prev=>prev.filter(x=>x!==c));
//     if (color===c) setColor(presetColors[0]||'#FF5A5F');
//   };

//   const screenToSvg = (lx, ly) => {
//     const {width,height}=layoutRef.current, sc=scaleRef.current, tx=transXRef.current, ty=transYRef.current;
//     const ux=(lx-width/2-tx)/sc, uy=(ly-height/2-ty)/sc;
//     return {
//       x: clamp((ux+width/2)/width*vbW+viewBox.minX, viewBox.minX, viewBox.minX+vbW),
//       y: clamp((uy+height/2)/height*vbH+viewBox.minY, viewBox.minY, viewBox.minY+vbH),
//     };
//   };

//   const onDrawGrant = (e) => {
//     if (gs.current.isPinching) return;
//     const {x,y}=screenToSvg(e.nativeEvent.locationX,e.nativeEvent.locationY);
//     if (tool==='pencil'){const d=`M ${x.toFixed(2)} ${y.toFixed(2)}`;currentPathRef.current=d;setCurrentLivePath({d,color:currentColorRef.current,strokeWidth:pencilSizeRef.current});}
//     else if (tool==='spray'){pushUndo();addSpray(x,y);}
//   };
//   const onDrawMove = (e) => {
//     if (gs.current.isPinching) return;
//     const {x,y}=screenToSvg(e.nativeEvent.locationX,e.nativeEvent.locationY);
//     if (tool==='pencil'){currentPathRef.current+=` L ${x.toFixed(2)} ${y.toFixed(2)}`;setCurrentLivePath(prev=>prev?{...prev,d:currentPathRef.current}:null);}
//     else if (tool==='spray') addSpray(x,y);
//   };
//   const onDrawRelease = () => {
//     if (tool==='pencil'&&currentPathRef.current){
//       pushUndo();
//       setDrawnPaths(prev=>[...prev,{id:`path_${++pathIdCounter.current}`,d:currentPathRef.current,color:currentColorRef.current,strokeWidth:pencilSizeRef.current}]);
//       setCurrentLivePath(null); currentPathRef.current='';
//     }
//   };
//   const addSpray = (cx, cy) => {
//     const {dots,spread,size}=sprayOption;
//     setSprayDots(prev=>[...prev,...Array.from({length:dots},()=>({
//       cx:clamp(cx+(Math.random()*spread-spread/2),viewBox.minX,viewBox.minX+vbW),
//       cy:clamp(cy+(Math.random()*spread-spread/2),viewBox.minY,viewBox.minY+vbH),
//       r:Math.random()*size+0.5,color:currentColorRef.current,
//     }))]);
//   };

//   const collectPatternDefs = () => {
//     const needed = new Map();
//     shapes.forEach(s => {
//       if (s.fill?.startsWith('url(#pat_')) {
//         const m = s.fill.match(/url\(#(pat_(\w+)_([A-F0-9]{6}))\)/);
//         if (m) needed.set(m[1], { type: m[2], color: '#'+m[3] });
//       }
//     });
//     if (selectedPattern && selectedPattern !== 'solid') {
//       const pid = patternFillId(selectedPattern, color);
//       needed.set(pid, { type: selectedPattern, color });
//     }
//     return needed;
//   };

//   const buildColoredSvg = () => {
//     const defs = collectPatternDefs();
//     const defsStr = defs.size>0 ? `<defs>${[...defs.entries()].map(([pid,{type,color:c}])=>buildPatternString(pid,type,c)).join('')}</defs>` : '';
//     const p  = shapes.map(s=>`<path id="${s.id}" d="${s.d}" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/>`).join('');
//     const o  = drawnPaths.map(dp=>`<path d="${dp.d}" stroke="${dp.color}" stroke-width="${dp.strokeWidth}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
//     const sp = sprayDots.map(d=>`<circle cx="${d.cx.toFixed(2)}" cy="${d.cy.toFixed(2)}" r="${d.r.toFixed(2)}" fill="${d.color}"/>`).join('');
//     return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox.viewBox}">${defsStr}${p}${o}${sp}</svg>`;
//   };

//   const saveProgress = async () => {
//     setSaving(true);
//     try {
//       await saveColoredVersion(productId, buildColoredSvg(), 'anonymous', shapes.filter(s=>s.fill!=='#FFFFFF').length);
//       Alert.alert('Saved! ✅','Your coloring progress has been saved.');
//     } catch { Alert.alert('Save Failed','Could not save.'); } finally { setSaving(false); }
//   };
//   const exportPng = async () => {
//     try { const uri=await viewShotRef.current?.capture(); if(uri) await Share.share({url:uri,title:`${title} — Colored!`}); }
//     catch (e) { Alert.alert('Export Failed',e.message); }
//   };

//   const renderShape = (s) => {
//     const onPress = tool==='bucket' ? ()=>fillRegion(s.id) : undefined;
//     const p = { key:s.id, fill:s.fill, stroke:s.stroke, strokeWidth:s.strokeWidth, onPress };
//     switch (s.type) {
//       case 'path':    return <Path    {...p} d={s.d} />;
//       case 'circle':  return <Circle  {...p} cx={s.attrs.cx} cy={s.attrs.cy} r={s.attrs.r} />;
//       case 'rect':    return <Rect    {...p} x={s.attrs.x} y={s.attrs.y} width={s.attrs.width} height={s.attrs.height} rx={s.attrs.rx} ry={s.attrs.ry} />;
//       case 'ellipse': return <Ellipse {...p} cx={s.attrs.cx} cy={s.attrs.cy} rx={s.attrs.rx} ry={s.attrs.ry} />;
//       case 'polygon': return <Polygon {...p} points={s.attrs.points} />;
//       default: return null;
//     }
//   };

//   if (loading) {
//     return (
//       <LinearGradient colors={['#4F7DF3','#8B5CF6']} style={styles.centered}>
//         <ActivityIndicator size="large" color="#fff" />
//         <Text style={styles.loadingText}>Loading coloring image…</Text>
//       </LinearGradient>
//     );
//   }

//   const coloredCount    = shapes.filter(s=>s.fill!=='#FFFFFF').length;
//   const capitalizeFirst = (t='') => t.charAt(0).toUpperCase()+t.slice(1);
//   const patternDefsMap  = collectPatternDefs();
//   const isPencilPattern = PENCIL_PATTERN_IDS.has(selectedPattern);

//   return (
//     <LinearGradient colors={['#4F7DF3','#8B5CF6']} style={{flex:1}}>
//       <SafeAreaView style={{flex:1}}>

//         {/* Header */}
//         <LinearGradient colors={['#FDBA74','#FB7185']} style={styles.header}>
//           <TouchableOpacity onPress={()=>navigation.goBack()} style={styles.headerBtn}>
//             <Icon name="arrow-back" size={22} color="#fff" />
//           </TouchableOpacity>
//           <View style={styles.headerCenter}>
//             <Text style={styles.headerTitle} numberOfLines={1}>{capitalizeFirst(title)}</Text>
//             <Text style={styles.headerSub}>{coloredCount}/{shapes.length} regions colored</Text>
//           </View>
//           <View style={styles.headerActions}>
//             {saving ? <ActivityIndicator size="small" color="#fff" /> :
//               <TouchableOpacity onPress={saveProgress} style={styles.headerBtn}><Icon name="save-outline" size={20} color="#fff" /></TouchableOpacity>}
//             <TouchableOpacity onPress={exportPng} style={styles.headerBtn}><Icon name="share-outline" size={20} color="#fff" /></TouchableOpacity>
//           </View>
//         </LinearGradient>

//         <View style={styles.topview}>
//           {/* Canvas */}
//           <View style={styles.canvasWrapper}
//             onLayout={e=>{const{width,height}=e.nativeEvent.layout;layoutRef.current={width,height};}}
//             {...(tool==='bucket'?panResponder.panHandlers:{})}>
//             <ViewShot ref={viewShotRef} options={{format:'png',quality:1}} style={StyleSheet.absoluteFill} pointerEvents="none">
//               <Animated.View style={[StyleSheet.absoluteFill,
//                 {transform:[{translateX:animTransX},{translateY:animTransY},{scale:animScale}]}]}>
//                 <Svg width="100%" height="100%" viewBox={viewBox.viewBox}>
//                   <Defs>
//                     {/* Paper grain filter for pencil patterns */}
//                     <Filter id="pencil_grain" x="-5%" y="-5%" width="110%" height="110%">
//                       <FeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" result="noise" />
//                       <FeColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
//                       <FeBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended" />
//                       <FeComposite in="blended" in2="SourceGraphic" operator="in" />
//                     </Filter>
//                     {[...patternDefsMap.entries()].map(([pid,{type,color:c}])=>buildPatternJSX(pid,type,c))}
//                   </Defs>

//                   {/* Shapes — wrapped in grain filter group when pencil pattern active */}
//                   <G filter={isPencilPattern ? 'url(#pencil_grain)' : undefined}>
//                     {shapes.map(renderShape)}
//                   </G>

//                   {/* Drawn paths */}
//                   {drawnPaths.map(p=>(
//                     <Path key={p.id} d={p.d} stroke={p.color} strokeWidth={p.strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round" />
//                   ))}
//                   {currentLivePath&&(
//                     <Path d={currentLivePath.d} stroke={currentLivePath.color} strokeWidth={currentLivePath.strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round" />
//                   )}
//                   {sprayDots.map((d,i)=>(
//                     <Circle key={`sp_${i}`} cx={d.cx} cy={d.cy} r={d.r} fill={d.color} />
//                   ))}
//                 </Svg>
//               </Animated.View>
//             </ViewShot>

//             {(tool==='pencil'||tool==='spray')&&(
//               <View style={StyleSheet.absoluteFill} onStartShouldSetResponder={()=>true} onMoveShouldSetResponder={()=>true}
//                 onResponderGrant={onDrawGrant} onResponderMove={onDrawMove}
//                 onResponderRelease={onDrawRelease} onResponderTerminate={onDrawRelease} />
//             )}

//             <View style={styles.zoomGroup} pointerEvents="box-none">
//               <TouchableOpacity style={styles.zoomBtn} onPress={zoomIn} activeOpacity={0.75}><Icon name="add" size={22} color="#1F2937" /></TouchableOpacity>
//               <TouchableOpacity style={styles.zoomBtn} onPress={zoomOut} activeOpacity={0.75}><Icon name="remove" size={22} color="#1F2937" /></TouchableOpacity>
//               <TouchableOpacity style={[styles.zoomBtn,styles.zoomReset]} onPress={resetZoom} activeOpacity={0.75}><Icon name="scan-outline" size={18} color="#3B82F6" /></TouchableOpacity>
//             </View>
//           </View>

//           {/* Pattern Selector */}
//           {tool==='bucket'&&(
//             <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.patternBar}>
//               {FILL_PATTERNS.map(p=>{
//                 const isActive=selectedPattern===p.id;
//                 const isPencil=PENCIL_PATTERN_IDS.has(p.id);
//                 return (
//                   <TouchableOpacity key={p.id}
//                     style={[styles.patternBtn, isActive&&styles.patternBtnActive,
//                       isPencil&&styles.patternBtnPencil, isActive&&isPencil&&styles.patternBtnPencilActive]}
//                     onPress={()=>setSelectedPattern(p.id)} activeOpacity={0.75}>
//                     <View style={[styles.patternPreview,{overflow:'hidden'}]}>
//                       {p.id==='solid' ? (
//                         <View style={[StyleSheet.absoluteFill,{backgroundColor:color,borderRadius:6}]} />
//                       ) : (
//                         <Svg width="32" height="32">
//                           <Defs>{buildPatternJSX(`mini_${p.id}_${colorToId(color)}`,p.id,color)}</Defs>
//                           <Rect x="0" y="0" width="32" height="32" fill={`url(#mini_${p.id}_${colorToId(color)})`} rx="5" />
//                         </Svg>
//                       )}
//                     </View>
//                     <Text style={[styles.patternLabel, isActive&&styles.patternLabelActive, isPencil&&styles.patternLabelPencil]}>
//                       {p.label}
//                     </Text>
//                   </TouchableOpacity>
//                 );
//               })}
//             </ScrollView>
//           )}

//           {tool==='pencil'&&showSizeBar&&(
//             <View style={styles.sizeBarNew}>
//               <View style={styles.sizeHeader}><Icon name="brush-outline" size={16} color="#E5E7EB" /><Text style={styles.sizeHeaderText}>Pencil Size</Text></View>
//               <View style={styles.sizeRow}>
//                 {PENCIL_SIZES.map(sz=>{
//                   const isActive=pencilSize.value===sz.value;
//                   return (
//                     <TouchableOpacity key={sz.label} style={styles.sizeItem} onPress={()=>setPencilSize(sz)}>
//                       <View style={[styles.sizeDot,{width:sz.dot,height:sz.dot,borderRadius:sz.dot/2,backgroundColor:isActive?color:'rgba(255,255,255,0.4)'},isActive&&styles.sizeDotActive]} />
//                       <Text style={[styles.sizeText,isActive&&styles.sizeTextActive]}>{sz.label}</Text>
//                     </TouchableOpacity>
//                   );
//                 })}
//               </View>
//             </View>
//           )}

//           {tool==='spray'&&showSpraySizeBar&&(
//             <View style={styles.sprayBar}>
//               <View style={styles.sprayHeader}><Icon name="water-outline" size={16} color="#E5E7EB" /><Text style={styles.sprayHeaderText}>Spray Intensity</Text></View>
//               <View style={styles.sprayRow}>
//                 {SPRAY_OPTIONS.map(opt=>{
//                   const isActive=sprayOption.label===opt.label;
//                   return (
//                     <TouchableOpacity key={opt.label} style={[styles.sprayItem,isActive&&styles.sprayItemActive]} onPress={()=>setSprayOption(opt)}>
//                       <Text style={[styles.sprayText,isActive&&styles.sprayTextActive]}>{opt.label}</Text>
//                     </TouchableOpacity>
//                   );
//                 })}
//               </View>
//             </View>
//           )}
//         </View>
//       </SafeAreaView>

//       {/* Bottom Panel */}
//       <View style={styles.bottomview}>
//         <View style={styles.btngroup}>
//           <View style={styles.leftbtngroup}>
//             <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FFEDD5'}]} onPress={undo} disabled={!undoStack.length}>
//               <Image source={require('../../assets/SVG.png')} style={styles.redoIcon} resizeMode="contain" />
//             </TouchableOpacity>
//             {redoStack.length>0&&(
//               <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FFEDD5'}]} onPress={redo}>
//                 <Image source={require('../../assets/SVG.png')} style={[styles.redoIcon,{transform:[{scaleX:-1}]}]} resizeMode="contain" />
//               </TouchableOpacity>
//             )}
//             <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FEE2E2'}]} onPress={clearAll}>
//               <Image source={require('../../assets/Vector.png')} style={styles.clearIcon} resizeMode="contain" />
//             </TouchableOpacity>
//           </View>
//           <View style={styles.rightbtngroup}>
//             <TouchableOpacity style={[styles.rightbtn,tool==='bucket'&&styles.rightbtnActive]} onPress={()=>setTool('bucket')}>
//               <Image source={require('../../assets/paintbrush.png')} style={styles.brushIcon} resizeMode="contain" />
//               <Text style={[styles.rightbtnLabel,tool==='bucket'&&styles.rightbtnLabelActive]}>PINSEL</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={[styles.rightbtn,tool==='pencil'&&styles.rightbtnActive]}
//               onPress={()=>{if(tool==='pencil')setShowSizeBar(p=>!p);else{setTool('pencil');setShowSizeBar(true);}}}>
//               <Image source={require('../../assets/pencil.png')} style={styles.pencilIcon} resizeMode="contain" />
//               <Text style={[styles.rightbtnLabel,tool==='pencil'&&styles.rightbtnLabelActive]}>STIFT</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={[styles.rightbtn,tool==='spray'&&styles.rightbtnActive]}
//               onPress={()=>{if(tool==='spray')setShowSpraySizeBar(p=>!p);else{setTool('spray');setShowSpraySizeBar(true);}}}>
//               <Image source={require('../../assets/spray.png')} style={styles.sprayIcon} resizeMode="contain" />
//               <Text style={[styles.rightbtnLabel,tool==='spray'&&styles.rightbtnLabelActive]}>SPRAY</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.paletteScroll}>
//           {allColors.map(c=>(
//             <TouchableOpacity key={c}
//               style={[styles.colorDot,{backgroundColor:c},c===color&&styles.colorDotActive,c==='#FFFFFF'&&styles.colorDotWhite]}
//               onPress={()=>{setColor(c);if(isPaletteEditMode)setIsPaletteEditMode(false);}}
//               onLongPress={()=>setIsPaletteEditMode(p=>!p)} delayLongPress={500}>
//               {isPaletteEditMode&&(
//                 <TouchableOpacity style={styles.customColorBadge} onPress={(e)=>{e.stopPropagation();removeColorFromPalette(c);}}>
//                   <Icon name="close" size={8} color="#fff" />
//                 </TouchableOpacity>
//               )}
//             </TouchableOpacity>
//           ))}
//           <TouchableOpacity style={[styles.colorDot,styles.colorDotCustom]}
//             onPress={()=>{setIsPaletteEditMode(false);setTempColor(color);setShowPicker(true);}}>
//             <Icon name="add" size={18} color="#6B7280" />
//           </TouchableOpacity>
//           <TouchableOpacity style={[styles.colorDot,styles.resetPaletteBtn]}
//             onPress={()=>{resetPalette();setIsPaletteEditMode(false);}}>
//             <Icon name="refresh" size={18} color="#fff" />
//           </TouchableOpacity>
//         </ScrollView>
//       </View>

//       {/* Color Picker Modal */}
//       <Modal visible={showPicker} transparent animationType="fade">
//         <View style={styles.modalOverlay}>
//           <LinearGradient colors={['#FDBA74',tempColor]} style={styles.pickerCard}>
//             <View style={{alignItems:'center',gap:12,padding:20}}>
//               <View style={{width:260,height:260}}>
//                 <ColorPicker style={{flex:1}} color={tempColor} onColorChange={setTempColor} thumbSize={24} sliderSize={20} noSnap row={false} />
//               </View>
//               <View style={styles.pickerBtns}>
//                 <TouchableOpacity style={styles.cancelBtn} onPress={()=>setShowPicker(false)}>
//                   <Text style={styles.cancelText}>Cancel</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.cancelBtn} onPress={()=>{setColor(tempColor);addCustomColor(tempColor);setShowPicker(false);}}>
//                   <Text style={styles.cancelText}>Apply</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </LinearGradient>
//         </View>
//       </Modal>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   btngroup:      {flexDirection:'row',alignItems:'center',width:'100%',gap:12,paddingHorizontal:4},
//   leftbtngroup:  {flexDirection:'column',alignItems:'center',gap:8,width:48},
//   leftbtn:       {width:44,height:44,borderWidth:1.5,borderColor:'#D1D5DB',justifyContent:'center',alignItems:'center',borderRadius:12},
//   rightbtngroup: {flex:1,flexDirection:'row',justifyContent:'space-between',gap:8},
//   rightbtn:      {flex:1,height:95,borderWidth:1.5,borderColor:'#D1D5DB',borderRadius:16,justifyContent:'center',alignItems:'center',gap:6,backgroundColor:'#F9FAFB'},
//   rightbtnActive:      {borderColor:'#A855F7',backgroundColor:'#FAF5FF',borderWidth:2},
//   rightbtnLabel:       {fontSize:9,fontWeight:'700',color:'#9CA3AF',letterSpacing:0.5},
//   rightbtnLabelActive: {color:'#A855F7'},
//   brushIcon:{width:32,height:32}, pencilIcon:{width:32,height:32}, sprayIcon:{width:32,height:32},
//   redoIcon: {width:20,height:20,backgroundColor:'#FFEDD5'}, clearIcon:{width:20,height:20},
//   centered:    {flex:1,alignItems:'center',justifyContent:'center'},
//   loadingText: {color:'#fff',marginTop:16,fontSize:16,fontWeight:'500'},
//   header:        {height:60,flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:8},
//   headerBtn:     {width:40,height:40,alignItems:'center',justifyContent:'center',borderRadius:20},
//   headerCenter:  {flex:1,alignItems:'center'},
//   headerTitle:   {color:'#fff',fontSize:15,fontWeight:'700'},
//   headerSub:     {color:'#FFF7ED',fontSize:11,marginTop:2},
//   headerActions: {flexDirection:'row',gap:4},
//   topview:    {flex:2,flexDirection:'column',paddingHorizontal:12,gap:8,paddingVertical:10},
//   bottomview: {flexDirection:'column',paddingHorizontal:12,gap:12,marginTop:12,backgroundColor:'#fff',paddingTop:50,borderRadius:50},
//   canvasWrapper: {
//     borderRadius:24,overflow:'hidden',backgroundColor:'#fff',aspectRatio:1,
//     shadowColor:'#000',shadowOffset:{width:0,height:6},shadowOpacity:0.2,shadowRadius:12,elevation:10,
//   },
//   zoomGroup: {position:'absolute',right:10,bottom:10,gap:6,alignItems:'center'},
//   zoomBtn: {width:38,height:38,borderRadius:19,backgroundColor:'rgba(255,255,255,0.92)',alignItems:'center',justifyContent:'center',shadowColor:'#000',shadowOffset:{width:0,height:2},shadowOpacity:0.18,shadowRadius:4,elevation:5},
//   zoomReset: {marginTop:2,backgroundColor:'rgba(239,246,255,0.95)'},

//   /* Pattern Bar */
//   patternBar: {flexDirection:'row',gap:6,paddingHorizontal:4,paddingVertical:4,alignItems:'center'},
//   patternBtn: {alignItems:'center',gap:3,padding:5,borderRadius:12,borderWidth:2,borderColor:'transparent',minWidth:50},
//   patternBtnActive:       {borderColor:'#fff',backgroundColor:'rgba(255,255,255,0.2)'},
//   patternBtnPencil:       {borderColor:'rgba(253,230,138,0.3)',backgroundColor:'rgba(253,230,138,0.06)'},
//   patternBtnPencilActive: {borderColor:'#FDE68A',backgroundColor:'rgba(253,230,138,0.22)'},
//   patternPreview:     {width:32,height:32,borderRadius:7,borderWidth:1,borderColor:'rgba(255,255,255,0.35)'},
//   patternLabel:       {fontSize:9,fontWeight:'600',color:'rgba(255,255,255,0.6)'},
//   patternLabelActive: {color:'#fff',fontWeight:'700'},
//   patternLabelPencil: {color:'#FDE68A'},

//   /* Size/Spray bars */
//   sizeBarNew:     {padding:16,borderRadius:22,backgroundColor:'rgba(255,255,255,0.12)'},
//   sizeHeader:     {flexDirection:'row',alignItems:'center',gap:6,justifyContent:'center',marginBottom:0},
//   sizeHeaderText: {color:'#E5E7EB',fontSize:13,fontWeight:'600'},
//   sizeRow:        {flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end'},
//   sizeItem:       {alignItems:'center',flex:1},
//   sizeDot:        {marginBottom:4,borderWidth:1,borderColor:'rgba(255,255,255,0.35)'},
//   sizeDotActive:  {borderWidth:2,borderColor:'#FFFFFF',transform:[{scale:1.15}]},
//   sizeText:       {fontSize:10,color:'rgba(255,255,255,0.6)',fontWeight:'500'},
//   sizeTextActive: {color:'#FFFFFF',fontWeight:'700'},
//   sprayBar:        {padding:16,borderRadius:22,backgroundColor:'rgba(255,255,255,0.12)'},
//   sprayHeader:     {flexDirection:'row',alignItems:'center',gap:6,justifyContent:'center',marginBottom:10},
//   sprayHeaderText: {color:'#E5E7EB',fontSize:13,fontWeight:'600'},
//   sprayRow:        {flexDirection:'row',justifyContent:'space-between'},
//   sprayItem:       {flex:1,marginHorizontal:4,paddingVertical:8,borderRadius:14,alignItems:'center',backgroundColor:'rgba(255,255,255,0.15)'},
//   sprayItemActive: {backgroundColor:'#EFF6FF',borderWidth:2,borderColor:'#2563EB'},
//   sprayText:       {fontSize:12,fontWeight:'600',color:'rgba(255,255,255,0.7)'},
//   sprayTextActive: {color:'#2563EB'},

//   /* Palette */
//   paletteScroll:    {flexDirection:'row',flexWrap:'wrap',paddingHorizontal:12,paddingVertical:10,gap:10},
//   colorDot:         {width:34,height:34,borderRadius:17,position:'relative'},
//   colorDotActive:   {borderWidth:3,borderColor:'#1F2937',transform:[{scale:1.15}]},
//   colorDotWhite:    {borderWidth:1.5,borderColor:'#D1D5DB'},
//   colorDotCustom:   {backgroundColor:'#E5E7EB',alignItems:'center',justifyContent:'center'},
//   customColorBadge: {position:'absolute',top:-4,right:-4,backgroundColor:'#EF4444',width:14,height:14,borderRadius:7,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'#fff'},
//   resetPaletteBtn:  {backgroundColor:'#EF4444',alignItems:'center',justifyContent:'center',borderWidth:2,borderColor:'#fff'},

//   /* Modal */
//   modalOverlay: {flex:1,backgroundColor:'rgba(0,0,0,0.55)',justifyContent:'center',alignItems:'center'},
//   pickerCard:   {width:'88%',backgroundColor:'#ffffff',borderRadius:24,alignItems:'center'},
//   pickerBtns:   {flexDirection:'row',gap:12,marginTop:20,width:'100%'},
//   cancelBtn:    {flex:1,backgroundColor:'#F3F4F6',paddingVertical:13,borderRadius:14,alignItems:'center'},
//   cancelText:   {color:'#6B7280',fontWeight:'600',fontSize:15},
//   applyBtn:     {flex:1,paddingVertical:13,borderRadius:14,alignItems:'center'},
//   applyText:    {color:'#fff',fontWeight:'700',fontSize:15},
// });



import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  SafeAreaView, View, TouchableOpacity, StyleSheet,
  Text, Modal, Alert, ScrollView, ActivityIndicator,
  Share, PanResponder, Animated, Image,
} from 'react-native';
import Svg, {
  Path, Circle, Rect, Ellipse, Polygon, G,
  Defs, Pattern, Line,
  Filter, FeTurbulence, FeColorMatrix, FeBlend, FeComposite,
} from 'react-native-svg';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import ColorPicker from 'react-native-wheel-color-picker';
import ViewShot from 'react-native-view-shot';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { getProductById, saveColoredVersion, getColoredVersion, BASE_URL } from '../services/api';
import { parseSvgShapes, extractViewBox, applyFill, resetFills } from '../utils/parseSvgToPaths';

/* ────────────────────────────────────────────────────────── */
const DEFAULT_PRESET_COLORS = [
  '#FF5A5F', '#FF8C42', '#FBBF24', '#84CC16',
  '#22C55E', '#06B6D4', '#3B82F6', '#8B5CF6',
  '#EC4899', '#000000', '#6B7280', '#FFFFFF',
];
const STORAGE_KEY = '@coloring_app_palette';

/* ══════════════════════════════════════════════════════════
   PATTERN SYSTEM
══════════════════════════════════════════════════════════ */
const FILL_PATTERNS = [
  { id: 'solid',         label: 'Solid',   },
  { id: 'pencil_light',  label: 'Pencil',  },
  { id: 'pencil_medium', label: 'Crayon',  },
  { id: 'pencil_rough',  label: 'Sketch',  },
  
];

const colorToId    = (hex) => hex.replace('#', '').toUpperCase();
const patternFillId = (type, color) => `pat_${type}_${colorToId(color)}`;
const makeFillValue = (type, color) =>
  (!type || type === 'solid') ? color : `url(#${patternFillId(type, color)})`;

/* ── Seeded deterministic RNG — same result every render ─── */
const makeRand = (seed) => {
  let s = seed >>> 0;
  return () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 0x100000000; };
};
const pidSeed = (pid) =>
  pid.split('').reduce((a, c) => (Math.imul(31, a) + c.charCodeAt(0)) >>> 0, 0);

/* ── Pencil stroke JSX lines (deterministic) ─────────────── */
const makePencilJSX = (pid, count, S, opacity, sw, range = 30) => {
  const rand = makeRand(pidSeed(pid));
  return Array.from({ length: count }, (_, i) => {
    const x1 = rand() * S, y1 = rand() * S;
    const len = S * 0.22 + rand() * S * 0.55;
    const a   = (rand() * range * 2 - range) * (Math.PI / 180);
    return (
      <Line key={i}
        x1={x1.toFixed(1)} y1={y1.toFixed(1)}
        x2={(x1 + Math.cos(a) * len).toFixed(1)}
        y2={(y1 + Math.sin(a) * len).toFixed(1)}
        stroke={`rgba(0,0,0,${opacity})`} strokeWidth={sw} strokeLinecap="round" />
    );
  });
};

/* ── Pencil stroke SVG strings (for file saving) ─────────── */
const makePencilStr = (pid, count, S, opacity, sw, range = 30) => {
  const rand = makeRand(pidSeed(pid));
  return Array.from({ length: count }, () => {
    const x1 = rand() * S, y1 = rand() * S;
    const len = S * 0.22 + rand() * S * 0.55;
    const a   = (rand() * range * 2 - range) * (Math.PI / 180);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x1+Math.cos(a)*len).toFixed(1)}" y2="${(y1+Math.sin(a)*len).toFixed(1)}" stroke="rgba(0,0,0,${opacity})" stroke-width="${sw}" stroke-linecap="round"/>`;
  }).join('');
};

/* ── Build JSX pattern element ───────────────────────────── */
const buildPatternJSX = (pid, type, color) => {
  switch (type) {

    /* ✅ SUPER FIXED: pencil_light with 64x larger size */
    case 'pencil_light': {
      const S = 2000;  // ← CHANGED FROM 208 TO 1664 (64x original)
      return (
        <Pattern key={pid} id={pid} x="0" y="0" width={S} height={S} patternUnits="userSpaceOnUse"
        >
          <Rect width={S} height={S} fill={color} />
          <Rect width={S} height={S} fill="rgba(255,255,255,0.20)" />
          {makePencilJSX(pid+'a', 1408, S, 0.09, 0.8, 20)}  {/* ← CHANGED FROM 176 TO 1408 (64x) */}
          {makePencilJSX(pid+'b', 768, S, 0.06, 0.6, 25)}   {/* ← CHANGED FROM 96 TO 768 (64x) */}
        </Pattern>
      );
    }

    /* ✅ SUPER FIXED: pencil_medium with 64x larger size */
    case 'pencil_medium': {
      const S = 2000;  // ← CHANGED FROM 240 TO 1920 (64x original)
      return (
        <Pattern key={pid} id={pid} x="0" y="0" width={S} height={S} patternUnits="userSpaceOnUse">
          <Rect width={S} height={S} fill={color} />
          <Rect width={S} height={S} fill="rgba(255,255,255,0.14)" />
          {makePencilJSX(pid+'a', 1600, S, 0.15, 2.0, 22)}   {/* ← CHANGED FROM 200 TO 1600 (64x) */}
          {makePencilJSX(pid+'b', 960, S, 0.09, 1.4, 18)}    {/* ← CHANGED FROM 120 TO 960 (64x) */}
          {makePencilJSX(pid+'c', 512, S, 0.06, 2.8, 30)}    {/* ← CHANGED FROM 64 TO 512 (64x) */}
        </Pattern>
      );
    }

    /* ✅ SUPER FIXED: pencil_rough with 64x larger size */
    case 'pencil_rough': {
      const S = 2000;  // ← CHANGED FROM 272 TO 2176 (64x original)
      return (
        <Pattern key={pid} id={pid} x="0" y="0" width={S} height={S} patternUnits="userSpaceOnUse">
          <Rect width={S} height={S} fill={color} />
          <Rect width={S} height={S} fill="rgba(255,255,255,0.08)" />
          {makePencilJSX(pid+'a', 2048, S, 0.17, 1.5, 40)}   {/* ← CHANGED FROM 256 TO 2048 (64x) */}
          {makePencilJSX(pid+'b', 1280, S, 0.11, 1.0, 35)}   {/* ← CHANGED FROM 160 TO 1280 (64x) */}
          {makePencilJSX(pid+'c', 768, S, 0.22, 2.2, 45)}    {/* ← CHANGED FROM 96 TO 768 (64x) */}
          {makePencilJSX(pid+'w', 320, S, -0.18, 0.7, 25)}   {/* ← CHANGED FROM 40 TO 320 (64x) */}
        </Pattern>
      );
    }

  
    default:
      return null;
  }
};

/* ── Build SVG string pattern (for file saving) ──────────── */
const buildPatternString = (id, type, color) => {
  switch (type) {
    /* ✅ SUPER FIXED: pencil_light with 64x larger size */
    case 'pencil_light': {
      const S = 1664;  // ← CHANGED FROM 208 TO 1664 (64x original)
      return `<pattern id="${id}" x="0" y="0" width="${S}" height="${S}" patternUnits="userSpaceOnUse"><rect width="${S}" height="${S}" fill="${color}"/><rect width="${S}" height="${S}" fill="rgba(255,255,255,0.20)"/>${makePencilStr(id+'a',1408,S,0.09,0.8,20)}${makePencilStr(id+'b',768,S,0.06,0.6,25)}</pattern>`;
    }
    /* ✅ SUPER FIXED: pencil_medium with 64x larger size */
    case 'pencil_medium': {
      const S = 1920;  // ← CHANGED FROM 240 TO 1920 (64x original)
      return `<pattern id="${id}" x="0" y="0" width="${S}" height="${S}" patternUnits="userSpaceOnUse"><rect width="${S}" height="${S}" fill="${color}"/><rect width="${S}" height="${S}" fill="rgba(255,255,255,0.14)"/>${makePencilStr(id+'a',1600,S,0.15,2.0,22)}${makePencilStr(id+'b',960,S,0.09,1.4,18)}${makePencilStr(id+'c',512,S,0.06,2.8,30)}</pattern>`;
    }
    /* ✅ SUPER FIXED: pencil_rough with 64x larger size */
    case 'pencil_rough': {
      const S = 2176;  // ← CHANGED FROM 272 TO 2176 (64x original)
      return `<pattern id="${id}" x="0" y="0" width="${S}" height="${S}" patternUnits="userSpaceOnUse"><rect width="${S}" height="${S}" fill="${color}"/><rect width="${S}" height="${S}" fill="rgba(255,255,255,0.08)"/>${makePencilStr(id+'a',2048,S,0.17,1.5,40)}${makePencilStr(id+'b',1280,S,0.11,1.0,35)}${makePencilStr(id+'c',768,S,0.22,2.2,45)}</pattern>`;
    }
   
    default: return '';
  }
};

/* ── Tool options ────────────────────────────────────────── */
const SPRAY_OPTIONS = [
  { label: 'XXS', dots: 6,   spread: 10, size: 0.8 },
  { label: 'XS',  dots: 12,  spread: 14, size: 1.0 },
  { label: 'S',   dots: 20,  spread: 19, size: 1.2 },
  { label: 'M',   dots: 30,  spread: 25, size: 1.5 },
  { label: 'L',   dots: 42,  spread: 32, size: 1.9 },
  { label: 'XL',  dots: 56,  spread: 40, size: 2.3 },
  { label: 'XXL', dots: 72,  spread: 49, size: 2.8 },
  { label: 'MAX', dots: 90,  spread: 60, size: 3.3 },
];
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

const PENCIL_PATTERN_IDS = new Set(['pencil_light', 'pencil_medium', 'pencil_rough']);

const MIN_SCALE = 1.0, MAX_SCALE = 5.0, ZOOM_STEP = 0.5, TAP_SLOP = 6;

/* ══════════════════════════════════════════════════════════ */
export default function SvgBucketColoringScreen({ route, navigation }) {
  const { productId, title } = route.params;
  useEffect(() => { navigation.setOptions({ gestureEnabled: false, headerLeft: () => null }); }, [navigation]);

  const [shapes,           setShapes]           = useState([]);
  const [viewBox,          setViewBox]          = useState({ minX: 0, minY: 0, width: 512, height: 512, viewBox: '0 0 512 512' });
  const [tool,             setTool]             = useState('bucket');
  const [color,            setColor]            = useState('#FF5A5F');
  const [tempColor,        setTempColor]        = useState('#FF5A5F');
  const [selectedPattern,  setSelectedPattern]  = useState('solid');
  const [pencilSize,       setPencilSize]       = useState(PENCIL_SIZES[1]);
  const [undoStack,        setUndoStack]        = useState([]);
  const [redoStack,        setRedoStack]        = useState([]);
  const [drawnPaths,       setDrawnPaths]       = useState([]);
  const [currentLivePath,  setCurrentLivePath]  = useState(null);
  const [sprayDots,        setSprayDots]        = useState([]);
  const [showPicker,       setShowPicker]       = useState(false);
  const [loading,          setLoading]          = useState(true);
  const [saving,           setSaving]           = useState(false);
  const [sprayOption,      setSprayOption]      = useState(SPRAY_OPTIONS[1]);
  const [showSizeBar,      setShowSizeBar]      = useState(false);
  const [showSpraySizeBar, setShowSpraySizeBar] = useState(false);
  const [customColors,     setCustomColors]     = useState([]);
  const [presetColors,     setPresetColors]     = useState(DEFAULT_PRESET_COLORS);
  const [isPaletteEditMode,setIsPaletteEditMode]= useState(false);
  const allColors = [...presetColors, ...customColors];

  /* ── Palette persistence ─────────────────────────────────── */
  useEffect(() => { loadPalette(); }, []);
  const loadPalette = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) { const { preset, custom } = JSON.parse(saved); setPresetColors(preset || DEFAULT_PRESET_COLORS); setCustomColors(custom || []); }
    } catch {}
  };
  const savePalette = useCallback(async (p, c) => {
    try { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ preset: p, custom: c })); } catch {}
  }, []);
  useEffect(() => { savePalette(presetColors, customColors); }, [presetColors, customColors, savePalette]);

  const resetPalette = () => {
    Alert.alert('Reset Palette', 'Restore default colors?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: () => { setPresetColors(DEFAULT_PRESET_COLORS); setCustomColors([]); setColor(DEFAULT_PRESET_COLORS[0]); } },
    ]);
  };

  /* ── Animated transform ─────────────────────────────────── */
  const animScale  = useRef(new Animated.Value(1)).current;
  const animTransX = useRef(new Animated.Value(0)).current;
  const animTransY = useRef(new Animated.Value(0)).current;
  const scaleRef   = useRef(1);
  const transXRef  = useRef(0);
  const transYRef  = useRef(0);
  const layoutRef  = useRef({ width: 1, height: 1 });
  const currentPathRef  = useRef('');
  const currentColorRef = useRef(color);
  const pencilSizeRef   = useRef(pencilSize.value);
  const pathIdCounter   = useRef(0);
  const viewShotRef     = useRef(null);

  useEffect(() => { currentColorRef.current = color; },          [color]);
  useEffect(() => { pencilSizeRef.current   = pencilSize.value; }, [pencilSize]);
  useEffect(() => {
    const s1 = animScale.addListener(({ value }) => { scaleRef.current = value; });
    const s2 = animTransX.addListener(({ value }) => { transXRef.current = value; });
    const s3 = animTransY.addListener(({ value }) => { transYRef.current = value; });
    return () => { animScale.removeListener(s1); animTransX.removeListener(s2); animTransY.removeListener(s3); };
  }, []);

  const vbW = viewBox.width, vbH = viewBox.height;
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
  const clampTrans = (tx, ty, sc) => {
    const { width, height } = layoutRef.current;
    return {
      x: clamp(tx, -(width  * (sc-1))/2, (width  * (sc-1))/2),
      y: clamp(ty, -(height * (sc-1))/2, (height * (sc-1))/2),
    };
  };
  const applyTransform = (newScale, newTx, newTy, animated = true) => {
    const sc = clamp(newScale, MIN_SCALE, MAX_SCALE);
    const { x, y } = clampTrans(newTx, newTy, sc);
    if (animated) {
      Animated.parallel([
        Animated.spring(animScale,  { toValue: sc, useNativeDriver: true }),
        Animated.spring(animTransX, { toValue: x,  useNativeDriver: true }),
        Animated.spring(animTransY, { toValue: y,  useNativeDriver: true }),
      ]).start();
    } else { animScale.setValue(sc); animTransX.setValue(x); animTransY.setValue(y); }
  };
  const zoomIn    = () => applyTransform(scaleRef.current + ZOOM_STEP, transXRef.current, transYRef.current);
  const zoomOut   = () => applyTransform(scaleRef.current - ZOOM_STEP, transXRef.current, transYRef.current);
  const resetZoom = () => applyTransform(1, 0, 0);
  const touchDist = (t) => Math.sqrt((t[0].pageX-t[1].pageX)**2+(t[0].pageY-t[1].pageY)**2);
  const touchMid  = (t) => ({ x:(t[0].pageX+t[1].pageX)/2, y:(t[0].pageY+t[1].pageY)/2 });

  const gs = useRef({
    isPinching:false,initDist:0,initScale:1,initMidX:0,initMidY:0,initTransX:0,initTransY:0,
    isPanning:false,panStartX:0,panStartY:0,panInitTransX:0,panInitTransY:0,grantX:0,grantY:0,moved:false,
  });

  const panResponder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder:  () => true,
    onPanResponderGrant: (e) => {
      const g = gs.current, t = e.nativeEvent.touches;
      g.moved=false; g.grantX=t[0].pageX; g.grantY=t[0].pageY;
      if (t.length >= 2) {
        g.isPinching=true; g.isPanning=false;
        g.initDist=touchDist(t); g.initScale=scaleRef.current;
        const mid=touchMid(t); g.initMidX=mid.x; g.initMidY=mid.y;
        g.initTransX=transXRef.current; g.initTransY=transYRef.current;
      } else {
        g.isPinching=false; g.isPanning=false;
        g.panStartX=t[0].pageX; g.panStartY=t[0].pageY;
        g.panInitTransX=transXRef.current; g.panInitTransY=transYRef.current;
      }
    },
    onPanResponderMove: (e) => {
      const g=gs.current, t=e.nativeEvent.touches;
      if (t.length >= 2) {
        g.isPanning=false; g.isPinching=true; g.moved=true;
        const dist=touchDist(t), newSc=clamp(g.initScale*(dist/g.initDist),MIN_SCALE,MAX_SCALE);
        const mid=touchMid(t), {width,height}=layoutRef.current;
        const ox=g.initMidX-width/2, oy=g.initMidY-height/2, sc2=newSc/g.initScale;
        const {x,y}=clampTrans((g.initTransX-ox)*sc2+ox+(mid.x-g.initMidX),(g.initTransY-oy)*sc2+oy+(mid.y-g.initMidY),newSc);
        animScale.setValue(newSc); animTransX.setValue(x); animTransY.setValue(y);
      } else if (!g.isPinching) {
        const dx=t[0].pageX-g.panStartX, dy=t[0].pageY-g.panStartY;
        if (Math.sqrt(dx*dx+dy*dy)>TAP_SLOP){g.moved=true;g.isPanning=true;}
        if (g.isPanning){const{x,y}=clampTrans(g.panInitTransX+dx,g.panInitTransY+dy,scaleRef.current);animTransX.setValue(x);animTransY.setValue(y);}
      }
    },
    onPanResponderRelease: () => { gs.current.isPinching=false; gs.current.isPanning=false; setTimeout(()=>{gs.current.moved=false;},100); },
  })).current;

  useEffect(() => { loadProduct(); }, []);
  const loadProduct = async () => {
    try {
      setLoading(true);
      const res=await getProductById(productId);
      const svgText=await fetch(`${BASE_URL}${res.data.product.image}`).then(r=>r.text());
      const vb=extractViewBox(svgText), parsed=parseSvgShapes(svgText);
      setViewBox(vb);
      try {
        const savedRes=await getColoredVersion(productId);
        const saved=savedRes.data?.colored;
        if (saved?.svgData) {
          const ss=parseSvgShapes(saved.svgData);
          setShapes(parsed.map(s=>{const m=ss.find(x=>x.id===s.id);return m?{...s,fill:m.fill}:s;}));
        } else setShapes(parsed);
      } catch { setShapes(parsed); }
    } catch { Alert.alert('Error','Failed to load the coloring image.'); navigation.goBack(); }
    finally { setLoading(false); }
  };

  const pushUndo = useCallback(() => {
    setUndoStack(s=>[...s.slice(-29),{shapes:[...shapes],drawnPaths:[...drawnPaths],sprayDots:[...sprayDots]}]);
    setRedoStack([]);
  }, [shapes,drawnPaths,sprayDots]);

  const undo = () => {
    if (!undoStack.length) return;
    const prev=undoStack[undoStack.length-1];
    setRedoStack(s=>[{shapes:[...shapes],drawnPaths:[...drawnPaths],sprayDots:[...sprayDots]},...s]);
    setShapes(prev.shapes); setDrawnPaths(prev.drawnPaths); setSprayDots(prev.sprayDots);
    setUndoStack(s=>s.slice(0,-1));
  };
  const redo = () => {
    if (!redoStack.length) return;
    const next=redoStack[0];
    setUndoStack(s=>[...s,{shapes:[...shapes],drawnPaths:[...drawnPaths],sprayDots:[...sprayDots]}]);
    setShapes(next.shapes); setDrawnPaths(next.drawnPaths); setSprayDots(next.sprayDots);
    setRedoStack(s=>s.slice(1));
  };

  const fillRegion = (id) => {
    if (gs.current.moved) return;
    pushUndo();
    setShapes(prev => applyFill(prev, id, makeFillValue(selectedPattern, color)));
  };

  const clearAll = () => {
    Alert.alert('Clear All Colors?','This will reset the entire image.',[
      {text:'Cancel',style:'cancel'},
      {text:'Clear',style:'destructive',onPress:()=>{
        pushUndo(); setShapes(prev=>resetFills(prev)); setDrawnPaths([]); setSprayDots([]);
        currentPathRef.current=''; setCurrentLivePath(null);
      }},
    ]);
  };

  const addCustomColor = (newColor) => {
    if (allColors.includes(newColor)){setColor(newColor);return;}
    setPresetColors(prev=>[newColor,...prev].slice(0,14)); setCustomColors([]);
  };
  const removeColorFromPalette = (c) => {
    setPresetColors(prev=>prev.filter(x=>x!==c)); setCustomColors(prev=>prev.filter(x=>x!==c));
    if (color===c) setColor(presetColors[0]||'#FF5A5F');
  };

  const screenToSvg = (lx, ly) => {
    const {width,height}=layoutRef.current, sc=scaleRef.current, tx=transXRef.current, ty=transYRef.current;
    const ux=(lx-width/2-tx)/sc, uy=(ly-height/2-ty)/sc;
    return {
      x: clamp((ux+width/2)/width*vbW+viewBox.minX, viewBox.minX, viewBox.minX+vbW),
      y: clamp((uy+height/2)/height*vbH+viewBox.minY, viewBox.minY, viewBox.minY+vbH),
    };
  };

  const onDrawGrant = (e) => {
    if (gs.current.isPinching) return;
    const {x,y}=screenToSvg(e.nativeEvent.locationX,e.nativeEvent.locationY);
    if (tool==='pencil'){const d=`M ${x.toFixed(2)} ${y.toFixed(2)}`;currentPathRef.current=d;setCurrentLivePath({d,color:currentColorRef.current,strokeWidth:pencilSizeRef.current});}
    else if (tool==='spray'){pushUndo();addSpray(x,y);}
  };
  const onDrawMove = (e) => {
    if (gs.current.isPinching) return;
    const {x,y}=screenToSvg(e.nativeEvent.locationX,e.nativeEvent.locationY);
    if (tool==='pencil'){currentPathRef.current+=` L ${x.toFixed(2)} ${y.toFixed(2)}`;setCurrentLivePath(prev=>prev?{...prev,d:currentPathRef.current}:null);}
    else if (tool==='spray') addSpray(x,y);
  };
  const onDrawRelease = () => {
    if (tool==='pencil'&&currentPathRef.current){
      pushUndo();
      setDrawnPaths(prev=>[...prev,{id:`path_${++pathIdCounter.current}`,d:currentPathRef.current,color:currentColorRef.current,strokeWidth:pencilSizeRef.current}]);
      setCurrentLivePath(null); currentPathRef.current='';
    }
  };
  const addSpray = (cx, cy) => {
    const {dots,spread,size}=sprayOption;
    setSprayDots(prev=>[...prev,...Array.from({length:dots},()=>({
      cx:clamp(cx+(Math.random()*spread-spread/2),viewBox.minX,viewBox.minX+vbW),
      cy:clamp(cy+(Math.random()*spread-spread/2),viewBox.minY,viewBox.minY+vbH),
      r:Math.random()*size+0.5,color:currentColorRef.current,
    }))]);
  };

  const collectPatternDefs = () => {
    const needed = new Map();
    shapes.forEach(s => {
      if (s.fill?.startsWith('url(#pat_')) {
        const m = s.fill.match(/url\(#(pat_(\w+)_([A-F0-9]{6}))\)/);
        if (m) needed.set(m[1], { type: m[2], color: '#'+m[3] });
      }
    });
    if (selectedPattern && selectedPattern !== 'solid') {
      const pid = patternFillId(selectedPattern, color);
      needed.set(pid, { type: selectedPattern, color });
    }
    return needed;
  };

  const buildColoredSvg = () => {
    const defs = collectPatternDefs();
    const defsStr = defs.size>0 ? `<defs>${[...defs.entries()].map(([pid,{type,color:c}])=>buildPatternString(pid,type,c)).join('')}</defs>` : '';
    const p  = shapes.map(s=>`<path id="${s.id}" d="${s.d}" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/>`).join('');
    const o  = drawnPaths.map(dp=>`<path d="${dp.d}" stroke="${dp.color}" stroke-width="${dp.strokeWidth}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    const sp = sprayDots.map(d=>`<circle cx="${d.cx.toFixed(2)}" cy="${d.cy.toFixed(2)}" r="${d.r.toFixed(2)}" fill="${d.color}"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox.viewBox}">${defsStr}${p}${o}${sp}</svg>`;
  };

  const saveProgress = async () => {
    setSaving(true);
    try {
      await saveColoredVersion(productId, buildColoredSvg(), 'anonymous', shapes.filter(s=>s.fill!=='#FFFFFF').length);
      Alert.alert('Saved! ✅','Your coloring progress has been saved.');
    } catch { Alert.alert('Save Failed','Could not save.'); } finally { setSaving(false); }
  };
  const exportPng = async () => {
    try { const uri=await viewShotRef.current?.capture(); if(uri) await Share.share({url:uri,title:`${title} — Colored!`}); }
    catch (e) { Alert.alert('Export Failed',e.message); }
  };

  const renderShape = (s) => {
    const onPress = tool==='bucket' ? ()=>fillRegion(s.id) : undefined;
    const p = { key:s.id, fill:s.fill, stroke:s.stroke, strokeWidth:s.strokeWidth, onPress };
    switch (s.type) {
      case 'path':    return <Path    {...p} d={s.d} />;
      case 'circle':  return <Circle  {...p} cx={s.attrs.cx} cy={s.attrs.cy} r={s.attrs.r} />;
      case 'rect':    return <Rect    {...p} x={s.attrs.x} y={s.attrs.y} width={s.attrs.width} height={s.attrs.height} rx={s.attrs.rx} ry={s.attrs.ry} />;
      case 'ellipse': return <Ellipse {...p} cx={s.attrs.cx} cy={s.attrs.cy} rx={s.attrs.rx} ry={s.attrs.ry} />;
      case 'polygon': return <Polygon {...p} points={s.attrs.points} />;
      default: return null;
    }
  };

  if (loading) {
    return (
      <LinearGradient colors={['#4F7DF3','#8B5CF6']} style={styles.centered}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>Loading coloring image…</Text>
      </LinearGradient>
    );
  }

  const coloredCount    = shapes.filter(s=>s.fill!=='#FFFFFF').length;
  const capitalizeFirst = (t='') => t.charAt(0).toUpperCase()+t.slice(1);
  const patternDefsMap  = collectPatternDefs();
  const isPencilPattern = PENCIL_PATTERN_IDS.has(selectedPattern);

  return (
    <LinearGradient colors={['#4F7DF3','#8B5CF6']} style={{flex:1}}>
      <SafeAreaView style={{flex:1}}>

        {/* Header */}
        <LinearGradient colors={['#FDBA74','#FB7185']} style={styles.header}>
          <TouchableOpacity onPress={()=>navigation.goBack()} style={styles.headerBtn}>
            <Icon name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle} numberOfLines={1}>{capitalizeFirst(title)}</Text>
            <Text style={styles.headerSub}>{coloredCount}/{shapes.length} regions colored</Text>
          </View>
          <View style={styles.headerActions}>
            {saving ? <ActivityIndicator size="small" color="#fff" /> :
              <TouchableOpacity onPress={saveProgress} style={styles.headerBtn}><Icon name="save-outline" size={20} color="#fff" /></TouchableOpacity>}
            <TouchableOpacity onPress={exportPng} style={styles.headerBtn}><Icon name="share-outline" size={20} color="#fff" /></TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.topview}>
          {/* Canvas */}
          <View style={styles.canvasWrapper}
            onLayout={e=>{const{width,height}=e.nativeEvent.layout;layoutRef.current={width,height};}}
            {...(tool==='bucket'?panResponder.panHandlers:{})}>
            <ViewShot ref={viewShotRef} options={{format:'png',quality:1}} style={StyleSheet.absoluteFill} pointerEvents="none">
              <Animated.View style={[StyleSheet.absoluteFill,
                {transform:[{translateX:animTransX},{translateY:animTransY},{scale:animScale}]}]}>
                <Svg width="100%" height="100%" viewBox={viewBox.viewBox}>
                  <Defs>
                    {/* Paper grain filter for pencil patterns */}
                    <Filter id="pencil_grain" x="-5%" y="-5%" width="110%" height="110%">
                      <FeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" result="noise" />
                      <FeColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
                      <FeBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended" />
                      <FeComposite in="blended" in2="SourceGraphic" operator="in" />
                    </Filter>
                    {[...patternDefsMap.entries()].map(([pid,{type,color:c}])=>buildPatternJSX(pid,type,c))}
                  </Defs>

                  {/* Shapes — wrapped in grain filter group when pencil pattern active */}
                  <G filter={isPencilPattern ? 'url(#pencil_grain)' : undefined}>
                    {shapes.map(renderShape)}
                  </G>

                  {/* Drawn paths */}
                  {drawnPaths.map(p=>(
                    <Path key={p.id} d={p.d} stroke={p.color} strokeWidth={p.strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  ))}
                  {currentLivePath&&(
                    <Path d={currentLivePath.d} stroke={currentLivePath.color} strokeWidth={currentLivePath.strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  )}
                  {sprayDots.map((d,i)=>(
                    <Circle key={`sp_${i}`} cx={d.cx} cy={d.cy} r={d.r} fill={d.color} />
                  ))}
                </Svg>
              </Animated.View>
            </ViewShot>

            {(tool==='pencil'||tool==='spray')&&(
              <View style={StyleSheet.absoluteFill} onStartShouldSetResponder={()=>true} onMoveShouldSetResponder={()=>true}
                onResponderGrant={onDrawGrant} onResponderMove={onDrawMove}
                onResponderRelease={onDrawRelease} onResponderTerminate={onDrawRelease} />
            )}

            <View style={styles.zoomGroup} pointerEvents="box-none">
              <TouchableOpacity style={styles.zoomBtn} onPress={zoomIn} activeOpacity={0.75}><Icon name="add" size={22} color="#1F2937" /></TouchableOpacity>
              <TouchableOpacity style={styles.zoomBtn} onPress={zoomOut} activeOpacity={0.75}><Icon name="remove" size={22} color="#1F2937" /></TouchableOpacity>
              <TouchableOpacity style={[styles.zoomBtn,styles.zoomReset]} onPress={resetZoom} activeOpacity={0.75}><Icon name="scan-outline" size={18} color="#3B82F6" /></TouchableOpacity>
            </View>
          </View>

          {/* Pattern Selector */}
          {tool==='bucket'&&(
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.patternBar}>
              {FILL_PATTERNS.map(p=>{
                const isActive=selectedPattern===p.id;
                const isPencil=PENCIL_PATTERN_IDS.has(p.id);
                return (
                  <TouchableOpacity key={p.id}
                    style={[styles.patternBtn, isActive&&styles.patternBtnActive,
                      isPencil&&styles.patternBtnPencil, isActive&&isPencil&&styles.patternBtnPencilActive]}
                    onPress={()=>setSelectedPattern(p.id)} activeOpacity={0.75}>
                    <View style={[styles.patternPreview,{overflow:'hidden'}]}>
                      {p.id==='solid' ? (
                        <View style={[StyleSheet.absoluteFill,{backgroundColor:color,borderRadius:6}]} />
                      ) : (
                        <Svg width="32" height="32">
                          <Defs>{buildPatternJSX(`mini_${p.id}_${colorToId(color)}`,p.id,color)}</Defs>
                          <Rect x="0" y="0" width="32" height="32" fill={`url(#mini_${p.id}_${colorToId(color)})`} rx="5" />
                        </Svg>
                      )}
                    </View>
                    <Text style={[styles.patternLabel, isActive&&styles.patternLabelActive, isPencil&&styles.patternLabelPencil]}>
                      {p.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          )}

          {tool==='pencil'&&showSizeBar&&(
            <View style={styles.sizeBarNew}>
              <View style={styles.sizeHeader}><Icon name="brush-outline" size={16} color="#E5E7EB" /><Text style={styles.sizeHeaderText}>Pencil Size</Text></View>
              <View style={styles.sizeRow}>
                {PENCIL_SIZES.map(sz=>{
                  const isActive=pencilSize.value===sz.value;
                  return (
                    <TouchableOpacity key={sz.label} style={styles.sizeItem} onPress={()=>setPencilSize(sz)}>
                      <View style={[styles.sizeDot,{width:sz.dot,height:sz.dot,borderRadius:sz.dot/2,backgroundColor:isActive?color:'rgba(255,255,255,0.4)'},isActive&&styles.sizeDotActive]} />
                      <Text style={[styles.sizeText,isActive&&styles.sizeTextActive]}>{sz.label}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          {tool==='spray'&&showSpraySizeBar&&(
            <View style={styles.sprayBar}>
              <View style={styles.sprayHeader}><Icon name="water-outline" size={16} color="#E5E7EB" /><Text style={styles.sprayHeaderText}>Spray Intensity</Text></View>
              <View style={styles.sprayRow}>
                {SPRAY_OPTIONS.map(opt=>{
                  const isActive=sprayOption.label===opt.label;
                  return (
                    <TouchableOpacity key={opt.label} style={[styles.sprayItem,isActive&&styles.sprayItemActive]} onPress={()=>setSprayOption(opt)}>
                      <Text style={[styles.sprayText,isActive&&styles.sprayTextActive]}>{opt.label}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
        </View>
      </SafeAreaView>

      {/* Bottom Panel */}
      <View style={styles.bottomview}>
        <View style={styles.btngroup}>
          <View style={styles.leftbtngroup}>
            <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FFEDD5'}]} onPress={undo} disabled={!undoStack.length}>
              <Image source={require('../../assets/SVG.png')} style={styles.redoIcon} resizeMode="contain" />
            </TouchableOpacity>
            {redoStack.length>0&&(
              <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FFEDD5'}]} onPress={redo}>
                <Image source={require('../../assets/SVG.png')} style={[styles.redoIcon,{transform:[{scaleX:-1}]}]} resizeMode="contain" />
              </TouchableOpacity>
            )}
            <TouchableOpacity style={[styles.leftbtn,{backgroundColor:'#FEE2E2'}]} onPress={clearAll}>
              <Image source={require('../../assets/Vector.png')} style={styles.clearIcon} resizeMode="contain" />
            </TouchableOpacity>
          </View>
          <View style={styles.rightbtngroup}>
            <TouchableOpacity style={[styles.rightbtn,tool==='bucket'&&styles.rightbtnActive]} onPress={()=>setTool('bucket')}>
              <Image source={require('../../assets/paintbrush.png')} style={styles.brushIcon} resizeMode="contain" />
              <Text style={[styles.rightbtnLabel,tool==='bucket'&&styles.rightbtnLabelActive]}>PINSEL</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.rightbtn,tool==='pencil'&&styles.rightbtnActive]}
              onPress={()=>{if(tool==='pencil')setShowSizeBar(p=>!p);else{setTool('pencil');setShowSizeBar(true);}}}>
              <Image source={require('../../assets/pencil.png')} style={styles.pencilIcon} resizeMode="contain" />
              <Text style={[styles.rightbtnLabel,tool==='pencil'&&styles.rightbtnLabelActive]}>STIFT</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.rightbtn,tool==='spray'&&styles.rightbtnActive]}
              onPress={()=>{if(tool==='spray')setShowSpraySizeBar(p=>!p);else{setTool('spray');setShowSpraySizeBar(true);}}}>
              <Image source={require('../../assets/spray.png')} style={styles.sprayIcon} resizeMode="contain" />
              <Text style={[styles.rightbtnLabel,tool==='spray'&&styles.rightbtnLabelActive]}>SPRAY</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.paletteScroll}>
          {allColors.map(c=>(
            <TouchableOpacity key={c}
              style={[styles.colorDot,{backgroundColor:c},c===color&&styles.colorDotActive,c==='#FFFFFF'&&styles.colorDotWhite]}
              onPress={()=>{setColor(c);if(isPaletteEditMode)setIsPaletteEditMode(false);}}
              onLongPress={()=>setIsPaletteEditMode(p=>!p)} delayLongPress={500}>
              {isPaletteEditMode&&(
                <TouchableOpacity style={styles.customColorBadge} onPress={(e)=>{e.stopPropagation();removeColorFromPalette(c);}}>
                  <Icon name="close" size={8} color="#fff" />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={[styles.colorDot,styles.colorDotCustom]}
            onPress={()=>{setIsPaletteEditMode(false);setTempColor(color);setShowPicker(true);}}>
            <Icon name="add" size={18} color="#6B7280" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.colorDot,styles.resetPaletteBtn]}
            onPress={()=>{resetPalette();setIsPaletteEditMode(false);}}>
            <Icon name="refresh" size={18} color="#fff" />
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Color Picker Modal */}
      <Modal visible={showPicker} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <LinearGradient colors={['#FDBA74',tempColor]} style={styles.pickerCard}>
            <View style={{alignItems:'center',gap:12,padding:20}}>
              <View style={{width:260,height:260}}>
                <ColorPicker style={{flex:1}} color={tempColor} onColorChange={setTempColor} thumbSize={24} sliderSize={20} noSnap row={false} />
              </View>
              <View style={styles.pickerBtns}>
                <TouchableOpacity style={styles.cancelBtn} onPress={()=>setShowPicker(false)}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelBtn} onPress={()=>{setColor(tempColor);addCustomColor(tempColor);setShowPicker(false);}}>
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

const styles = StyleSheet.create({
  btngroup:      {flexDirection:'row',alignItems:'center',width:'100%',gap:12,paddingHorizontal:4},
  leftbtngroup:  {flexDirection:'column',alignItems:'center',gap:8,width:48},
  leftbtn:       {width:44,height:44,borderWidth:1.5,borderColor:'#D1D5DB',justifyContent:'center',alignItems:'center',borderRadius:12},
  rightbtngroup: {flex:1,flexDirection:'row',justifyContent:'space-between',gap:8},
  rightbtn:      {flex:1,height:95,borderWidth:1.5,borderColor:'#D1D5DB',borderRadius:16,justifyContent:'center',alignItems:'center',gap:6,backgroundColor:'#F9FAFB'},
  rightbtnActive:      {borderColor:'#A855F7',backgroundColor:'#FAF5FF',borderWidth:2},
  rightbtnLabel:       {fontSize:9,fontWeight:'700',color:'#9CA3AF',letterSpacing:0.5},
  rightbtnLabelActive: {color:'#A855F7'},
  brushIcon:{width:32,height:32}, pencilIcon:{width:32,height:32}, sprayIcon:{width:32,height:32},
  redoIcon: {width:20,height:20,backgroundColor:'#FFEDD5'}, clearIcon:{width:20,height:20},
  centered:    {flex:1,alignItems:'center',justifyContent:'center'},
  loadingText: {color:'#fff',marginTop:16,fontSize:16,fontWeight:'500'},
  header:        {height:60,flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:8},
  headerBtn:     {width:40,height:40,alignItems:'center',justifyContent:'center',borderRadius:20},
  headerCenter:  {flex:1,alignItems:'center'},
  headerTitle:   {color:'#fff',fontSize:15,fontWeight:'700'},
  headerSub:     {color:'#FFF7ED',fontSize:11,marginTop:2},
  headerActions: {flexDirection:'row',gap:4},
  topview:    {flex:2,flexDirection:'column',paddingHorizontal:12,gap:8,paddingVertical:10},
  bottomview: {flexDirection:'column',paddingHorizontal:12,gap:12,marginTop:12,backgroundColor:'#fff',paddingTop:50,borderRadius:50},
  canvasWrapper: {
    borderRadius:24,overflow:'hidden',backgroundColor:'#fff',aspectRatio:1,
    shadowColor:'#000',shadowOffset:{width:0,height:6},shadowOpacity:0.2,shadowRadius:12,elevation:10,
  },
  zoomGroup: {position:'absolute',right:10,bottom:10,gap:6,alignItems:'center'},
  zoomBtn: {width:38,height:38,borderRadius:19,backgroundColor:'rgba(255,255,255,0.92)',alignItems:'center',justifyContent:'center',shadowColor:'#000',shadowOffset:{width:0,height:2},shadowOpacity:0.18,shadowRadius:4,elevation:5},
  zoomReset: {marginTop:2,backgroundColor:'rgba(239,246,255,0.95)'},

  /* Pattern Bar */
  patternBar: {flexDirection:'row',gap:6,paddingHorizontal:4,paddingVertical:4,alignItems:'center'},
  patternBtn: {alignItems:'center',gap:3,padding:5,borderRadius:12,borderWidth:2,borderColor:'transparent',minWidth:50},
  patternBtnActive:       {borderColor:'#fff',backgroundColor:'rgba(255,255,255,0.2)'},
  patternBtnPencil:       {borderColor:'rgba(253,230,138,0.3)',backgroundColor:'rgba(253,230,138,0.06)'},
  patternBtnPencilActive: {borderColor:'#FDE68A',backgroundColor:'rgba(253,230,138,0.22)'},
  patternPreview:     {width:32,height:32,borderRadius:7,borderWidth:1,borderColor:'rgba(255,255,255,0.35)'},
  patternLabel:       {fontSize:9,fontWeight:'600',color:'rgba(255,255,255,0.6)'},
  patternLabelActive: {color:'#fff',fontWeight:'700'},
  patternLabelPencil: {color:'#FDE68A'},

  /* Size/Spray bars */
  sizeBarNew:     {padding:16,borderRadius:22,backgroundColor:'rgba(255,255,255,0.12)'},
  sizeHeader:     {flexDirection:'row',alignItems:'center',gap:6,justifyContent:'center',marginBottom:0},
  sizeHeaderText: {color:'#E5E7EB',fontSize:13,fontWeight:'600'},
  sizeRow:        {flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end'},
  sizeItem:       {alignItems:'center',flex:1},
  sizeDot:        {marginBottom:4,borderWidth:1,borderColor:'rgba(255,255,255,0.35)'},
  sizeDotActive:  {borderWidth:2,borderColor:'#FFFFFF',transform:[{scale:1.15}]},
  sizeText:       {fontSize:10,color:'rgba(255,255,255,0.6)',fontWeight:'500'},
  sizeTextActive: {color:'#FFFFFF',fontWeight:'700'},
  sprayBar:        {padding:16,borderRadius:22,backgroundColor:'rgba(255,255,255,0.12)'},
  sprayHeader:     {flexDirection:'row',alignItems:'center',gap:6,justifyContent:'center',marginBottom:10},
  sprayHeaderText: {color:'#E5E7EB',fontSize:13,fontWeight:'600'},
  sprayRow:        {flexDirection:'row',justifyContent:'space-between'},
  sprayItem:       {flex:1,marginHorizontal:4,paddingVertical:8,borderRadius:14,alignItems:'center',backgroundColor:'rgba(255,255,255,0.15)'},
  sprayItemActive: {backgroundColor:'#EFF6FF',borderWidth:2,borderColor:'#2563EB'},
  sprayText:       {fontSize:12,fontWeight:'600',color:'rgba(255,255,255,0.7)'},
  sprayTextActive: {color:'#2563EB'},

  /* Palette */
  paletteScroll:    {flexDirection:'row',flexWrap:'wrap',paddingHorizontal:12,paddingVertical:10,gap:10},
  colorDot:         {width:34,height:34,borderRadius:17,position:'relative'},
  colorDotActive:   {borderWidth:3,borderColor:'#1F2937',transform:[{scale:1.15}]},
  colorDotWhite:    {borderWidth:1.5,borderColor:'#D1D5DB'},
  colorDotCustom:   {backgroundColor:'#E5E7EB',alignItems:'center',justifyContent:'center'},
  customColorBadge: {position:'absolute',top:-4,right:-4,backgroundColor:'#EF4444',width:14,height:14,borderRadius:7,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'#fff'},
  resetPaletteBtn:  {backgroundColor:'#EF4444',alignItems:'center',justifyContent:'center',borderWidth:2,borderColor:'#fff'},

  /* Modal */
  modalOverlay: {flex:1,backgroundColor:'rgba(0,0,0,0.55)',justifyContent:'center',alignItems:'center'},
  pickerCard:   {width:'88%',backgroundColor:'#ffffff',borderRadius:24,alignItems:'center'},
  pickerBtns:   {flexDirection:'row',gap:12,marginTop:20,width:'100%'},
  cancelBtn:    {flex:1,backgroundColor:'#F3F4F6',paddingVertical:13,borderRadius:14,alignItems:'center'},
  cancelText:   {color:'#6B7280',fontWeight:'600',fontSize:15},
  applyBtn:     {flex:1,paddingVertical:13,borderRadius:14,alignItems:'center'},
  applyText:    {color:'#fff',fontWeight:'700',fontSize:15},
});