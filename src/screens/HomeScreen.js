
// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   TouchableOpacity,
//   Dimensions,
//   SafeAreaView,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/Ionicons';
// import { SvgXml } from 'react-native-svg';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// import { getCategories } from '../services/api';
// import PremiumModal from '../components/PremiumScreen';
// import ParentLockModal from '../components/ParentLockModal';

// const { width } = Dimensions.get('window');
// const CARD_WIDTH = width * 0.78;
// const CARD_SPACING = 16;

// const BASE_URL = 'http://localhost:3000';

// export default function HomeScreen({ navigation }) {
//   const [categories, setCategories] = useState([]);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [svgMap, setSvgMap] = useState({});
//   const [userName, setUserName] = useState('');
//   const flatRef = useRef(null);
// const [showPremium, setShowPremium] = useState(false);
// const [showParentLock, setShowParentLock] = useState(false);

//   useEffect(() => {
//     loadCategories();
//     loadUserName();
//   }, []);

//   const loadUserName = async () => {
//     try {
//       const name = await AsyncStorage.getItem('userName');
//       setUserName(name || 'Freund');
//     } catch (error) {
//       console.log('Error loading name:', error);
//       setUserName('Freund');
//     }
//   };

//   const loadCategories = async () => {
//     try {
//       const res = await getCategories();
//       const cats = res?.data?.categories || [];
//       setCategories(cats);

//       cats.forEach(cat => {
//         if (cat.icon && typeof cat.icon === 'string' && cat.icon.endsWith('.svg')) {
//           fetchSvg(cat._id, cat.icon);
//         }
//       });
//     } catch (err) {
//       console.log('❌ Category Error:', err.message);
//     }
//   };

//   const fetchSvg = async (id, iconPath) => {
//     try {
//       const url = `${BASE_URL}${iconPath}`;
//       const res = await fetch(url);
//       const xml = await res.text();

//       setSvgMap(prev => ({
//         ...prev,
//         [id]: xml,
//       }));
//     } catch (e) {
//       console.log('❌ SVG load error:', e.message);
//     }
//   };

//   const onScroll = (e) => {
//     const index = Math.round(
//       e.nativeEvent.contentOffset.x / (CARD_WIDTH + CARD_SPACING)
//     );
//     setActiveIndex(index);
//   };

//   const renderIcon = (item) => {
//     if (svgMap[item._id]) {
//       return (
//         <SvgXml
//           xml={svgMap[item._id]}
//           width={CARD_WIDTH - 32}
//           height={150}
//         />
//       );
//     }

//     if (item.icon && !item.icon.endsWith('.svg')) {
//       return (
//         <Text style={styles.emojiIcon}>
//           {item.icon}
//         </Text>
//       );
//     }

//     return <View style={styles.svgPlaceholder} />;
//   };

//   const capitalizeFirst = (text = '') =>
//   text.charAt(0).toUpperCase() + text.slice(1);
//   return (
//     <LinearGradient
//       colors={['#FFB347', '#FF7A7A', '#8B5CF6']}
//       style={{ flex: 1 }}
//     >
//       <SafeAreaView style={{ flex: 1 }}>
//         {/* Navbar */}
//         <View style={styles.navbar}>
//           <Text style={styles.logo}>🎨 Malbuch</Text>

//           <View style={styles.navRight}>
//             <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
//               <Icon name="person-circle-outline" size={28} color="#fff" />
//             </TouchableOpacity>
//             <Icon name="lock-closed-outline" size={24} color="#fff" />
//           </View>
//         </View>

//         {/* Hello Card */}
//         <View style={styles.helloCard}>
//           <Text style={styles.hello}>Hallo {userName}! 👋</Text>
//           <Text style={styles.helloSub}>Schön, dass du da bist!</Text>
//         </View>

//         {/* Star */}
//         <View style={styles.starCircle}>
//           <Icon name="star" size={30} color="#fff" />
//         </View>

//         <Text style={styles.choose}>Wähle deine Kategorie!</Text>
//         <Text style={styles.desc}>
//           Wische durch die Kategorien und finde dein Lieblings-Ausmalbild.
//         </Text>
      
//         {/* Category Slider */}
//         <FlatList
//           ref={flatRef}
//           data={categories}
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           snapToInterval={CARD_WIDTH + CARD_SPACING}
//           decelerationRate="fast"
//           contentContainerStyle={{
//             paddingHorizontal: (width - CARD_WIDTH) / 2,
//             paddingTop: 20,
//           }}
//           keyExtractor={(item) => item._id}
//           onScroll={onScroll}
//           scrollEventThrottle={16}
//           renderItem={({ item }) => (
//             <View style={{ width: CARD_WIDTH, marginRight: CARD_SPACING }}>
//               <View style={styles.card}>
//                 {renderIcon(item)}

//                 <Text style={styles.cardTitle}>{capitalizeFirst(item.name)}</Text>
//                 <Text style={styles.cardSub}>
//                   Ausmalbilder entdecken
//                 </Text>

//                 <TouchableOpacity
//                   style={styles.button}
//                   onPress={() =>
//                     navigation.navigate('CategoryImages', {
//                       categoryId: item._id,
//                       title: item.name,
//                     })
//                   }
//                 >
//                   <Text style={styles.buttonText}>Auswählen</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           )}
//         />

//         {/* Dots */}
//         <View style={styles.dots}>
//           {categories.map((_, i) => (
//             <View
//               key={i}
//               style={i === activeIndex ? styles.dotActive : styles.dot}
//             />
//           ))}
//         </View>


      
//       </SafeAreaView>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   navbar: {
//     paddingHorizontal: 16,
//     paddingTop: 8,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   logo: { color: '#fff', fontSize: 20, fontWeight: '700' },
//   navRight: { flexDirection: 'row', gap: 12 },
//   helloCard: {
//     marginHorizontal: 16,
//     marginTop: 20,
//     marginBottom: 12,
//     padding: 20,
//     borderRadius: 20,
//     backgroundColor: 'rgba(255,255,255,0.25)',
//   },
//   hello: { fontSize: 22, fontWeight: '700', color: '#fff' },
//   helloSub: { color: '#F1F1F1', fontSize: 14 },
//   starCircle: {
//     alignSelf: 'center',
//     backgroundColor: '#FDBA4D',
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginVertical: 14,
//   },
//   choose: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: '700',
//     textAlign: 'center',
//   },
//   desc: {
//     color: '#F3F3F3',
//     fontSize: 13,
//     textAlign: 'center',
//     paddingHorizontal: 24,
//     marginBottom: 10,
//   },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 26,
//     padding: 16,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.15,
//     shadowRadius: 10,
//     elevation: 8,
//   },
//   svgPlaceholder: {
//     width: '100%',
//     height: 150,
//     backgroundColor: '#F3F4F6',
//     borderRadius: 16,
//   },
//   emojiIcon: {
//     fontSize: 80,
//     height: 150,
//     textAlignVertical: 'center',
//   },
//   cardTitle: {
//     fontSize: 18,
//     fontWeight: '700',
//     marginTop: 10,
//   },
//   cardSub: {
//     fontSize: 13,
//     color: '#777',
//     marginVertical: 6,
//   },
//   button: {
//     backgroundColor: '#00C897',
//     paddingVertical: 12,
//     borderRadius: 14,
//     marginTop: 10,
//     width: '100%',
//   },
//   buttonText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontWeight: '700',
//     fontSize: 15,
//   },
//   dots: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginVertical: 16,
//   },
//   dotActive: {
//     width: 10,
//     height: 10,
//     backgroundColor: '#fff',
//     borderRadius: 5,
//     marginHorizontal: 4,
//   },
//   dot: {
//     width: 8,
//     height: 8,
//     backgroundColor: 'rgba(255,255,255,0.5)',
//     borderRadius: 4,
//     marginHorizontal: 4,
//   },
// });





import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { SvgXml } from 'react-native-svg';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { getCategories } from '../services/api';
import PremiumModal from '../components/PremiumScreen';
import ParentLockModal from '../components/ParentLockModal';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.78;
const CARD_SPACING = 16;

const BASE_URL = 'http://localhost:3000';

export default function HomeScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [svgMap, setSvgMap] = useState({});
  const [userName, setUserName] = useState('');
  const flatRef = useRef(null);
  const [showPremium, setShowPremium] = useState(false);
  const [showParentLock, setShowParentLock] = useState(false);

  useEffect(() => {
    loadCategories();
    loadUserName();
  }, []);

  const loadUserName = async () => {
    try {
      const name = await AsyncStorage.getItem('userName');
      setUserName(name || 'Freund');
    } catch (error) {
      console.log('Error loading name:', error);
      setUserName('Freund');
    }
  };

  const loadCategories = async () => {
    try {
      const res = await getCategories();
      const cats = res?.data?.categories || [];
      setCategories(cats);

      cats.forEach(cat => {
        if (cat.icon && typeof cat.icon === 'string' && cat.icon.endsWith('.svg')) {
          fetchSvg(cat._id, cat.icon);
        }
      });
    } catch (err) {
      console.log('❌ Category Error:', err.message);
    }
  };

  const fetchSvg = async (id, iconPath) => {
    try {
      const url = `${BASE_URL}${iconPath}`;
      const res = await fetch(url);
      const xml = await res.text();

      setSvgMap(prev => ({
        ...prev,
        [id]: xml,
      }));
    } catch (e) {
      console.log('❌ SVG load error:', e.message);
    }
  };

  const onScroll = (e) => {
    const index = Math.round(
      e.nativeEvent.contentOffset.x / (CARD_WIDTH + CARD_SPACING)
    );
    setActiveIndex(index);
  };

  const renderIcon = (item) => {
    if (svgMap[item._id]) {
      return (
        <SvgXml
          xml={svgMap[item._id]}
          width={CARD_WIDTH - 32}
          height={150}
        />
      );
    }

    if (item.icon && !item.icon.endsWith('.svg')) {
      return (
        <Text style={styles.emojiIcon}>
          {item.icon}
        </Text>
      );
    }

    return <View style={styles.svgPlaceholder} />;
  };

  const capitalizeFirst = (text = '') =>
    text.charAt(0).toUpperCase() + text.slice(1);

  return (
    <LinearGradient
      colors={['#FFB347', '#FF7A7A', '#8B5CF6']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* Navbar */}
        <View style={styles.navbar}>
          <Text style={styles.logo}>🎨 Malbuch</Text>

          <View style={styles.navRight}>
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <Icon name="person-circle-outline" size={28} color="#fff" />
            </TouchableOpacity>
            <Icon name="lock-closed-outline" size={24} color="#fff" />
          </View>
        </View>

        {/* Hello Card */}
        <View style={styles.helloCard}>
          <Text style={styles.hello}>Hallo {userName}! 👋</Text>
          <Text style={styles.helloSub}>Schön, dass du da bist!</Text>
        </View>

        {/* Star */}
        <View style={styles.starCircle}>
          <Icon name="star" size={30} color="#fff" />
        </View>

        <Text style={styles.choose}>Wähle deine Kategorie!</Text>
        <Text style={styles.desc}>
          Wische durch die Kategorien und finde dein Lieblings-Ausmalbild.
        </Text>

        {/* Premium Modals */}
        <PremiumModal
          visible={showPremium}
          onClose={() => setShowPremium(false)}
          onSelectPlan={(plan) => {
            console.log('Selected:', plan);
          }}
        />
        <ParentLockModal
          visible={showParentLock}
          onClose={() => setShowParentLock(false)}
          onSuccess={() => {
            console.log('Unlocked!');
          }}
        />

        {/* Category Slider */}
        <FlatList
          ref={flatRef}
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + CARD_SPACING}
          decelerationRate="fast"
          contentContainerStyle={{
            paddingHorizontal: (width - CARD_WIDTH) / 2,
            paddingTop: 20,
          }}
          keyExtractor={(item) => item._id}
          onScroll={onScroll}
          scrollEventThrottle={16}
          renderItem={({ item }) => (
            <View style={{ width: CARD_WIDTH, marginRight: CARD_SPACING }}>
              <View style={styles.card}>
                {renderIcon(item)}

                <Text style={styles.cardTitle}>{capitalizeFirst(item.name)}</Text>
                <Text style={styles.cardSub}>
                  Ausmalbilder entdecken
                </Text>

                <TouchableOpacity
                  style={styles.button}
                  onPress={() =>
                    navigation.navigate('CategoryImages', {
                      categoryId: item._id,
                      title: item.name,
                    })
                  }
                >
                  <Text style={styles.buttonText}>Auswählen</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />

        {/* Dots */}
        <View style={styles.dots}>
          {categories.map((_, i) => (
            <View
              key={i}
              style={i === activeIndex ? styles.dotActive : styles.dot}
            />
          ))}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  navbar: {
    paddingHorizontal: 16,
    paddingTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  logo: { color: '#fff', fontSize: 20, fontWeight: '700' },
  navRight: { flexDirection: 'row', gap: 12 },
  helloCard: {
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 12,
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  hello: { fontSize: 22, fontWeight: '700', color: '#fff' },
  helloSub: { color: '#F1F1F1', fontSize: 14 },
  starCircle: {
    alignSelf: 'center',
    backgroundColor: '#FDBA4D',
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 14,
  },
  choose: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  desc: {
    color: '#F3F3F3',
    fontSize: 13,
    textAlign: 'center',
    paddingHorizontal: 24,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 26,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
  svgPlaceholder: {
    width: '100%',
    height: 150,
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
  },
  emojiIcon: {
    fontSize: 80,
    height: 150,
    textAlignVertical: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
  },
  cardSub: {
    fontSize: 13,
    color: '#777',
    marginVertical: 6,
  },
  button: {
    backgroundColor: '#00C897',
    paddingVertical: 12,
    borderRadius: 14,
    marginTop: 10,
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 15,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 16,
  },
  dotActive: {
    width: 10,
    height: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginHorizontal: 4,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 4,
    marginHorizontal: 4,
  },
});