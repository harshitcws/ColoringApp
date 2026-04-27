// import React, { useState } from 'react';
// import {
//     View,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     StyleSheet,
//     SafeAreaView,
//     KeyboardAvoidingView,
//     Platform,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/Ionicons';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function IntroScreen({ navigation }) {
//     const [name, setName] = useState('');

//     const handleStart = async () => {
//         if (name.trim()) {
//             try {
//                 // Save name and first launch flag
//                 await AsyncStorage.setItem('userName', name.trim());
//                 await AsyncStorage.setItem('hasLaunched', 'true');

//                 // Navigate to Home
//                 navigation.replace('Home');
//             } catch (error) {
//                 console.log('Error saving name:', error);
//             }
//         }
//     };

//     const handleSkip = async () => {
//         try {
//             await AsyncStorage.setItem('hasLaunched', 'true');
//             navigation.replace('Home');
//         } catch (error) {
//             console.log('Error skipping:', error);
//         }
//     };

//     return (
//         <LinearGradient
//             colors={['#6366F1', '#A855F7', '#EC4899']}
//             style={{ flex: 1 }}
//         >
//             <SafeAreaView style={{ flex: 1 }}>
//                 <KeyboardAvoidingView
//                     behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//                     style={{ flex: 1 }}
//                 >
//                     <View style={styles.container}>
//                         {/* Main Card */}
//                         <View style={styles.card}>
//                             {/* Icon Circle */}
//                             <View style={styles.iconCircle}>
//                                 <LinearGradient
//                                     colors={['#FB923C', '#F97316']}
//                                     style={styles.iconGradient}
//                                 >
//                                     <Icon name="color-palette" size={60} color="#fff" />
//                                 </LinearGradient>
//                             </View>

//                             {/* Logo & Title */}
//                             <View style={styles.logoRow}>
//                                 <Text style={styles.logoEmoji}>🎨</Text>
//                                 <Text style={styles.logoText}>Malbuch</Text>
//                             </View>

//                             <Text style={styles.welcomeText}>
//                                 Willkommen in der bunten Welt{'\n'}der Ausmalbilder!
//                             </Text>

//                             {/* Name Input Section */}
//                             <Text style={styles.questionText}>Wie heißt du denn?</Text>

//                             <TextInput
//                                 style={styles.input}
//                                 placeholder="Dein Name..."
//                                 placeholderTextColor="#9CA3AF"
//                                 value={name}
//                                 onChangeText={setName}
//                                 autoCapitalize="words"
//                                 returnKeyType="done"
//                                 onSubmitEditing={handleStart}
//                             />

//                             {/* Start Button */}
//                             <TouchableOpacity
//                                 style={[styles.startBtn, !name.trim() && styles.startBtnDisabled]}
//                                 onPress={handleStart}
//                                 disabled={!name.trim()}
//                             >
//                                 <Icon name="play" size={18} color="#fff" />
//                                 <Text style={styles.startText}>Los geht's!</Text>
//                             </TouchableOpacity>

//                             {/* Skip Link */}
//                             <TouchableOpacity style={[styles.skipBtn]} onPress={handleSkip}>
//                                 <Text style={styles.skipText}>Überspringen</Text>
//                             </TouchableOpacity>

//                             {/* Color Dots */}
//                             <View style={styles.dotsRow}>
//                                 <View style={[styles.dot, { backgroundColor: '#FB7185' }]} />
//                                 <View style={[styles.dot, { backgroundColor: '#60A5FA' }]} />
//                                 <View style={[styles.dot, { backgroundColor: '#34D399' }]} />
//                                 <View style={[styles.dot, { backgroundColor: '#FACC15' }]} />
//                             </View>
//                         </View>
//                     </View>
//                 </KeyboardAvoidingView>
//             </SafeAreaView>
//         </LinearGradient>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         paddingHorizontal: 20,
//     },

//     card: {
//         backgroundColor: '#fff',
//         borderRadius: 32,
//         padding: 24,
//         width: '100%',
//         // height:'80%',
//         maxWidth: 360,
//         alignItems: 'center',
//         justifyContent: 'center'
//     },

//     iconCircle: {
//         width: 120,
//         height: 120,
//         borderRadius: 120,
//         // marginTop: -60,
//         marginBottom: 16,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 4 },
//         shadowOpacity: 0.15,
//         shadowRadius: 8,
//         elevation: 8,
//         borderWidth: 5,
//         borderColor: '#fff'
//     },

//     iconGradient: {
//         width: '100%',
//         height: '100%',
//         borderRadius: 120,
//         alignItems: 'center',
//         justifyContent: 'center',
//     },

//     logoRow: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginBottom: 8,
//     },

//     logoEmoji: {
//         fontSize: 24,
//         marginRight: 6,
//     },

//     logoText: {
//         fontSize: 36,
//         fontWeight: 'bold',
//         color: '#1F2937',
//     },

//     welcomeText: {
//         fontSize: 18,
//         color: '#4B5563',
//         textAlign: 'center',
//         marginBottom: 24,
//         lineHeight: 20,
//     },

//     questionText: {
//         fontSize: 18,
//         fontWeight: 'Semi Bold',
//         color: '#374151',
//         marginBottom: 12,
//     },

//     input: {
//         width: '90%',
//         backgroundColor: '#F9FAFB',
//         borderRadius: 16,
//         paddingVertical: 19,
//         fontSize: 15,
//         color: '#1F2937',
//         borderWidth: 4,
//         borderColor: '#D8B4FE',
//         marginBottom: 25,
//         textAlign: 'center'
//     },

//     startBtn: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: '#4ADE80',
//         paddingVertical: 18,
//         paddingHorizontal: 24,
//         borderRadius: 16,
//         width: '90%',
//         marginBottom: 25,
//         gap: 8,
//     },

//     startBtnDisabled: {
//         backgroundColor: '#9CA3AF',
//     },

//     startText: {
//         color: '#fff',
//         fontSize: 18,
//         fontWeight: '700',
//     },
//     skipBtn: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: '#fff',
//         paddingVertical: 18,
//         paddingHorizontal: 24,
//         borderRadius: 16,
//         width: '90%',
//         marginBottom: 25,
//         gap: 8,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 4 },
//         shadowOpacity: 0.15,
//         shadowRadius: 8,
//         elevation: 8,

//     },
//     skipText: {
//         color: '#6B7280',
//         fontSize: 18,
//         fontWeight: '500',
//     },

//     dotsRow: {
//         flexDirection: 'row',
//         gap: 12,
//     },

//     dot: {
//         width: 30,
//         height: 30,
//         borderRadius: 30,
//     },
// });
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function IntroScreen({ navigation }) {
  const [name, setName] = useState('');

  const handleStart = async () => {
    if (name.trim()) {
      try {
        await AsyncStorage.setItem('userName', name.trim());
        await AsyncStorage.setItem('hasLaunched', 'true');
        navigation.replace('Home');
      } catch (error) {
        console.log('Error saving name:', error);
      }
    }
  };

  const handleSkip = async () => {
    try {
      await AsyncStorage.setItem('hasLaunched', 'true');
      navigation.replace('Home');
    } catch (error) {
      console.log('Error skipping:', error);
    }
  };

  return (
    <LinearGradient
      colors={['#6366F1', '#A855F7', '#EC4899']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <View style={styles.container}>
            <View style={styles.card}>
              {/* Icon Circle */}
              <View style={styles.iconCircle}>
                <LinearGradient
                  colors={['#FB923C', '#F97316']}
                  style={styles.iconGradient}
                >
                  <Icon name="color-palette" size={60} color="#fff" />
                </LinearGradient>
              </View>

              {/* Logo & Title */}
              <View style={styles.logoRow}>
                <Text style={styles.logoEmoji}>🎨</Text>
                <Text style={styles.logoText}>Malbuch</Text>
              </View>

              <Text style={styles.welcomeText}>
                Willkommen in der bunten Welt{'\n'}der Ausmalbilder!
              </Text>

              {/* Name Input Section */}
              <Text style={styles.questionText}>Wie heißt du denn?</Text>

              <TextInput
                style={styles.input}
                placeholder="Dein Name..."
                placeholderTextColor="#9CA3AF"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                returnKeyType="done"
                onSubmitEditing={handleStart}
              />

              {/* Start Button */}
              <TouchableOpacity
                style={[styles.startBtn, !name.trim() && styles.startBtnDisabled]}
                onPress={handleStart}
                disabled={!name.trim()}
              >
                <Icon name="play" size={18} color="#fff" />
                <Text style={styles.startText}>Los geht's!</Text>
              </TouchableOpacity>

              {/* Skip Link */}
              <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
                <Text style={styles.skipText}>Überspringen</Text>
              </TouchableOpacity>

              {/* Color Dots */}
              <View style={styles.dotsRow}>
                <View style={[styles.dot, { backgroundColor: '#FB7185' }]} />
                <View style={[styles.dot, { backgroundColor: '#60A5FA' }]} />
                <View style={[styles.dot, { backgroundColor: '#34D399' }]} />
                <View style={[styles.dot, { backgroundColor: '#FACC15' }]} />
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 32,
    padding: 24,
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 5,
    borderColor: '#fff',
  },
  iconGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  logoEmoji: {
    fontSize: 24,
    marginRight: 6,
  },
  logoText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  welcomeText: {
    fontSize: 18,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  input: {
    width: '90%',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1F2937',
    borderWidth: 3,
    borderColor: '#D8B4FE',
    marginBottom: 20,
    textAlign: 'center',
  },
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4ADE80',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    width: '90%',
    marginBottom: 12,
    gap: 8,
    shadowColor: '#4ADE80',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  startBtnDisabled: {
    backgroundColor: '#9CA3AF',
    shadowOpacity: 0.1,
  },
  startText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  skipBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    width: '90%',
    marginBottom: 20,
    gap: 8,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  skipText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dot: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
});