
// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   Text,
//   SafeAreaView,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import LinearGradient from 'react-native-linear-gradient';
// import Svg, { Path, Circle, Rect, Ellipse, Polygon } from 'react-native-svg';

// import { getProductsByCategory } from '../services/api';
// // ✅ Same utils as SvgBucketColoringScreen
// import { parseSvgShapes, extractViewBox } from '../utils/parseSvgToPaths';

// const BASE_URL = 'http://localhost:3000';

// export default function CategoryImagesScreen({ route, navigation }) {
//   const { categoryId, title } = route.params;

//   const [products, setProducts] = useState([]);
//   // svgMap: { [productId]: { shapes: [], viewBox: {} } }
//   const [svgMap, setSvgMap] = useState({});

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const loadProducts = async () => {
//     try {
//       const res  = await getProductsByCategory(categoryId);
//       const list = res?.data?.products || [];
//       setProducts(list);
//       list.forEach(item => {
//         if (item.image) fetchSvg(item._id, item.image);
//       });
//     } catch (err) {
//       console.log('❌ Product error:', err);
//     }
//   };

//   const fetchSvg = async (id, imagePath) => {
//     try {
//       const url      = `${BASE_URL}${imagePath}`;
//       const response = await fetch(url);
//       const xml      = await response.text();

//       if (!xml.includes('<svg')) {
//         console.log('⚠️ Invalid SVG for', id);
//         return;
//       }

//       // ✅ Exact same parsing as SvgBucketColoringScreen
//       const vb     = extractViewBox(xml);
//       const shapes = parseSvgShapes(xml);

//       setSvgMap(prev => ({ ...prev, [id]: { shapes, viewBox: vb } }));
//     } catch (e) {
//       console.log('❌ SVG load error:', e);
//     }
//   };

//   /* ── Render one shape — same logic as SvgBucketColoringScreen ── */
//   // const renderShape = (s) => {
//   //   const common = {
//   //     key:         s.id,
//   //     fill:        s.fill,
//   //     stroke:      s.stroke,
//   //     strokeWidth: s.strokeWidth,
//   //   };
//   //   switch (s.type) {
//   //     case 'path':    return <Path    {...common} d={s.d} />;
//   //     case 'circle':  return <Circle  {...common} cx={s.attrs.cx} cy={s.attrs.cy} r={s.attrs.r} />;
//   //     case 'rect':    return <Rect    {...common} x={s.attrs.x} y={s.attrs.y}
//   //                              width={s.attrs.width} height={s.attrs.height}
//   //                              rx={s.attrs.rx} ry={s.attrs.ry} />;
//   //     case 'ellipse': return <Ellipse {...common} cx={s.attrs.cx} cy={s.attrs.cy}
//   //                              rx={s.attrs.rx} ry={s.attrs.ry} />;
//   //     case 'polygon': return <Polygon {...common} points={s.attrs.points} />;
//   //     default:        return null;
//   //   }
//   // };
// const renderShape = (s) => {
//   switch (s.type) {
//     case 'path':
//       return (
//         <Path
//           key={s.id}
//           fill={s.fill}
//           stroke={s.stroke}
//           strokeWidth={s.strokeWidth}
//           d={s.d}
//         />
//       );

//     case 'circle':
//       return (
//         <Circle
//           key={s.id}
//           fill={s.fill}
//           stroke={s.stroke}
//           strokeWidth={s.strokeWidth}
//           cx={s.attrs.cx}
//           cy={s.attrs.cy}
//           r={s.attrs.r}
//         />
//       );

//     case 'rect':
//       return (
//         <Rect
//           key={s.id}
//           fill={s.fill}
//           stroke={s.stroke}
//           strokeWidth={s.strokeWidth}
//           x={s.attrs.x}
//           y={s.attrs.y}
//           width={s.attrs.width}
//           height={s.attrs.height}
//           rx={s.attrs.rx}
//           ry={s.attrs.ry}
//         />
//       );

//     case 'ellipse':
//       return (
//         <Ellipse
//           key={s.id}
//           fill={s.fill}
//           stroke={s.stroke}
//           strokeWidth={s.strokeWidth}
//           cx={s.attrs.cx}
//           cy={s.attrs.cy}
//           rx={s.attrs.rx}
//           ry={s.attrs.ry}
//         />
//       );

//     case 'polygon':
//       return (
//         <Polygon
//           key={s.id}
//           fill={s.fill}
//           stroke={s.stroke}
//           strokeWidth={s.strokeWidth}
//           points={s.attrs.points}
//         />
//       );

//     default:
//       return null;
//   }
// };
//   const capitalizeFirst = (text = '') =>
//   text.charAt(0).toUpperCase() + text.slice(1);
//   return (
//     <LinearGradient colors={['#6A5CFF', '#EC4899']} style={{ flex: 1 }}>
//       <SafeAreaView style={{ flex: 1 }}>

//         {/* Header */}
//         <View style={{width:'100%',paddingHorizontal:15,}}>
//         <LinearGradient colors={['#FDBA74', '#FB7185']} style={{flexDirection:'row',width:'100%',alignItems:'center',justifyContent:'space-between',height:50,}}>
//           <TouchableOpacity style={{marginLeft:10}} onPress={() => navigation.goBack()}>
//             <Icon name="arrow-back" size={22} color="#fff" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>{capitalizeFirst(title)}</Text>
//           <TouchableOpacity
//             style={styles.headerCircle}
//             onPress={() => navigation.navigate('Profile')}
//           >
//             <Icon name="person" size={16} color="#fff" />
//           </TouchableOpacity>
//         </LinearGradient>
// </View>
//         {/* Product Grid */}
//         <FlatList
//           data={products}
//           numColumns={2}
//           keyExtractor={item => item._id}
//           contentContainerStyle={styles.grid}
//           columnWrapperStyle={{ justifyContent: 'space-between' }}
//           renderItem={({ item }) => {
//             const entry = svgMap[item._id];

//             return (
//               <View style={styles.card}>

//                 {/* ── SVG Preview — exact same pattern as SvgBucketColoringScreen ── */}
//                 <View style={styles.svgContainer}>
//                   {entry ? (
//                     // ✅ <Svg viewBox="..."> with individual shapes — same as coloring screen
//                     <Svg
//                       width="100%"
//                       height="100%"
//                       viewBox={entry.viewBox.viewBox}
//                     >
//                       {entry.shapes.map(renderShape)}
//                     </Svg>
//                   ) : (
//                     <View style={styles.placeholder}>
//                       <Icon name="image-outline" size={28} color="#D1D5DB" />
//                       <Text style={styles.placeholderText}>Loading…</Text>
//                     </View>
//                   )}
//                 </View>

//               <Text style={styles.cardTitle} numberOfLines={2}>
//                   {capitalizeFirst(item.name)}
//                 </Text>

//                 <TouchableOpacity
//                   style={styles.paintBtn}
//                   onPress={() =>
//                     navigation.navigate('SvgBucketColoring', {
//                       productId: item._id,
//                       title: item.name,
//                     })
//                   }
//                 >
//                   <Icon name="color-palette" size={16} color="#fff" />
//                   <Text style={styles.paintText}>Ausmalen</Text>
//                 </TouchableOpacity>

//               </View>
//             );
//           }}
//         />
//       </SafeAreaView>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   header: {
//     height: 60,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//   },
//   headerTitle: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: '700',
//   },
//   headerCircle: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     backgroundColor: '#A855F7',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 10,
//   },

//   grid: {
//     padding: 16,
//     paddingBottom: 40,
//   },

//   card: {
//     width: '46%',
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 14,
//     marginBottom: 16,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 5,
//   },

//   // ✅ Square box — SVG fills it perfectly with correct viewBox
//   svgContainer: {
//     width: '100%',
//     aspectRatio: 1,
//     marginBottom: 6,
//     borderRadius: 12,
//     overflow: 'hidden',
//     backgroundColor: '#fff',
//   },

//   placeholder: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 4,
//   },
//   placeholderText: {
//     fontSize: 11,
//     color: '#9CA3AF',
//   },

//   cardTitle: {
//     marginTop: 4,
//     fontWeight: '700',
//     fontSize: 13,
//     textAlign: 'center',
//     color: '#1F2937',
//   },

//   paintBtn: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#22C55E',
//     paddingHorizontal: 14,
//     paddingVertical: 8,
//     borderRadius: 14,
//     marginTop: 8,
//     gap: 6,
//   },
//   paintText: {
//     color: '#fff',
//     fontWeight: '700',
//     fontSize: 13,
//   },
// });
import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Text,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path, Circle, Rect, Ellipse, Polygon } from 'react-native-svg';
import { useFocusEffect } from '@react-navigation/native'; // ✅ NEW

import { getProductsByCategory } from '../services/api';
import { parseSvgShapes, extractViewBox } from '../utils/parseSvgToPaths';
import { useMusic } from '../context/MusicContext'; // ✅ NEW

const BASE_URL = 'http://localhost:3000';

export default function CategoryImagesScreen({ route, navigation }) {
  const { categoryId, title } = route.params;

  const [products, setProducts] = useState([]);
  const [svgMap, setSvgMap]     = useState({});

  // ✅ Music context
  const { playMusic, stopMusic } = useMusic();

  // ✅ Screen focus pe music start, blur pe stop
useFocusEffect(
  React.useCallback(() => {
    playMusic();
    return () => {
      stopMusic(); // ✅ Jab bhi is screen se bahar jao — music band
    };
  }, [playMusic, stopMusic])
);


  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res  = await getProductsByCategory(categoryId);
      const list = res?.data?.products || [];
      setProducts(list);
      list.forEach(item => {
        if (item.image) fetchSvg(item._id, item.image);
      });
    } catch (err) {
      console.log('❌ Product error:', err);
    }
  };

  const fetchSvg = async (id, imagePath) => {
    try {
      const url      = `${BASE_URL}${imagePath}`;
      const response = await fetch(url);
      const xml      = await response.text();

      if (!xml.includes('<svg')) {
        console.log('⚠️ Invalid SVG for', id);
        return;
      }

      const vb     = extractViewBox(xml);
      const shapes = parseSvgShapes(xml);
      setSvgMap(prev => ({ ...prev, [id]: { shapes, viewBox: vb } }));
    } catch (e) {
      console.log('❌ SVG load error:', e);
    }
  };

  const renderShape = (s) => {
    switch (s.type) {
      case 'path':
        return (
          <Path
            key={s.id}
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth={s.strokeWidth}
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
            points={s.attrs.points}
          />
        );
      default:
        return null;
    }
  };

  const capitalizeFirst = (text = '') =>
    text.charAt(0).toUpperCase() + text.slice(1);

  return (
    <LinearGradient colors={['#6A5CFF', '#EC4899']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>

        {/* Header */}
        <View style={{ width: '100%', paddingHorizontal: 15 }}>
          <LinearGradient
            colors={['#FDBA74', '#FB7185']}
            style={{
              flexDirection: 'row',
              width: '100%',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: 50,
            }}
          >
            <TouchableOpacity
              style={{ marginLeft: 10 }}
              onPress={() => navigation.goBack()}
            >
              <Icon name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{capitalizeFirst(title)}</Text>
            <TouchableOpacity
              style={styles.headerCircle}
              onPress={() => navigation.navigate('Profile')}
            >
              <Icon name="person" size={16} color="#fff" />
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* Product Grid */}
        <FlatList
          data={products}
          numColumns={2}
          keyExtractor={item => item._id}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => {
            const entry = svgMap[item._id];
            return (
              <View style={styles.card}>
                <View style={styles.svgContainer}>
                  {entry ? (
                    <Svg
                      width="100%"
                      height="100%"
                      viewBox={entry.viewBox.viewBox}
                    >
                      {entry.shapes.map(renderShape)}
                    </Svg>
                  ) : (
                    <View style={styles.placeholder}>
                      <Icon name="image-outline" size={28} color="#D1D5DB" />
                      <Text style={styles.placeholderText}>Loading…</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.cardTitle} numberOfLines={2}>
                  {capitalizeFirst(item.name)}
                </Text>

                <TouchableOpacity
                  style={styles.paintBtn}
                  onPress={() =>
                    navigation.navigate('SvgBucketColoring', {
                      productId: item._id,
                      title: item.name,
                    })
                  }
                >
                  <Icon name="color-palette" size={16} color="#fff" />
                  <Text style={styles.paintText}>Ausmalen</Text>
                </TouchableOpacity>
              </View>
            );
          }}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  headerCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#A855F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  grid: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    width: '46%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 14,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  svgContainer: {
    width: '100%',
    aspectRatio: 1,
    marginBottom: 6,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  placeholderText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  cardTitle: {
    marginTop: 4,
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center',
    color: '#1F2937',
  },
  paintBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#22C55E',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    marginTop: 8,
    gap: 6,
  },
  paintText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
});