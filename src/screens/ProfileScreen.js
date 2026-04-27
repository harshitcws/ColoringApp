// // // // import React, { useState } from 'react';
// // // // import {
// // // //   View,
// // // //   Text,
// // // //   StyleSheet,
// // // //   TouchableOpacity,
// // // //   SafeAreaView,
// // // //   ScrollView,
// // // //   Switch,
// // // // } from 'react-native';
// // // // import LinearGradient from 'react-native-linear-gradient';
// // // // import Icon from 'react-native-vector-icons/Ionicons';

// // // // export default function ProfileScreen({ navigation }) {
// // // //   const [music, setMusic] = useState(true);
// // // //   const [notification, setNotification] = useState(true);

// // // //   return (
// // // //     <LinearGradient
// // // //       colors={['#FDBA74', '#8B5CF6', '#EC4899']}
// // // //       style={{ flex: 1 }}
// // // //     >
// // // //       <SafeAreaView style={{ flex: 1 }}>
// // // //         {/* ===== HEADER ===== */}
// // // //         <LinearGradient
// // // //           colors={['#FDBA74', '#FB7185']}
// // // //           style={styles.header}
// // // //         >
// // // //           <TouchableOpacity onPress={() => navigation.goBack()}>
// // // //             <Icon name="arrow-back" size={22} color="#fff" />
// // // //           </TouchableOpacity>

// // // //           <Text style={styles.headerTitle}>⚙️ Einstellungen</Text>

// // // //           <View style={{ width: 22 }} />
// // // //         </LinearGradient>

// // // //         {/* ===== SCROLLABLE CONTENT ===== */}
// // // //         <ScrollView
// // // //           showsVerticalScrollIndicator={false}
// // // //           contentContainerStyle={{ paddingBottom: 40 }}
// // // //         >
// // // //           {/* ===== SETTINGS LIST ===== */}
// // // //           <View style={styles.listWrapper}>
// // // //             <SettingCard
// // // //               icon="person"
// // // //               color="#8B5CF6"
// // // //               title="Namen bearbeiten"
// // // //               sub="Aktuell: Leo"
// // // //             />

// // // //             <ToggleCard
// // // //               icon="musical-notes"
// // // //               color="#EC4899"
// // // //               title="Musik"
// // // //               sub="Hintergrundmusik"
// // // //               value={music}
// // // //               onChange={setMusic}
// // // //             />

// // // //             <ToggleCard
// // // //               icon="notifications"
// // // //               color="#38BDF8"
// // // //               title="Benachrichtigungen"
// // // //               sub="Push-Mitteilungen"
// // // //               value={notification}
// // // //               onChange={setNotification}
// // // //             />

// // // //             <SettingCard
// // // //               icon="refresh"
// // // //               color="#22C55E"
// // // //               title="Käufe wiederherstellen"
// // // //               sub="Frühere Käufe laden"
// // // //             />

// // // //             <SettingCard
// // // //               icon="mail"
// // // //               color="#FB923C"
// // // //               title="Support kontaktieren"
// // // //               sub="support@deine-ausmalbilder.de"
// // // //             />

// // // //             <SettingCard
// // // //               icon="star"
// // // //               color="#FACC15"
// // // //               title="Feedback geben"
// // // //               sub="feedback@deine-ausmalbilder.de"
// // // //             />

// // // //             <SettingCard
// // // //               icon="bug"
// // // //               color="#F87171"
// // // //               title="Fehler melden"
// // // //               sub="fehler@deine-ausmalbilder.de"
// // // //             />

// // // //             <SettingCard
// // // //               icon="thumbs-up"
// // // //               color="#60A5FA"
// // // //               title="App bewerten"
// // // //               sub="Im App Store bewerten"
// // // //             />

// // // //             <SettingCard
// // // //               icon="shield-checkmark"
// // // //               color="#22C55E"
// // // //               title="Datenschutzerklärung"
// // // //               sub="Datenschutzrichtlinien"
// // // //             />
// // // //           </View>

// // // //           {/* ===== BOTTOM CARD ===== */}
// // // //           <View style={styles.bottomCard}>
// // // //             <View style={styles.keyCircle}>
// // // //               <Icon name="key" size={26} color="#fff" />
// // // //             </View>

// // // //             <Text style={styles.bottomTitle}>Deine Ausmalbilder</Text>
// // // //             <Text style={styles.bottomSub}>Version 1.0.0</Text>
// // // //           </View>
// // // //         </ScrollView>
// // // //       </SafeAreaView>
// // // //     </LinearGradient>
// // // //   );
// // // // }

// // // // /* ===== NORMAL CARD ===== */
// // // // function SettingCard({ icon, color, title, sub }) {
// // // //   return (
// // // //     <TouchableOpacity style={styles.card}>
// // // //       <View style={[styles.iconCircle, { backgroundColor: color }]}>
// // // //         <Icon name={icon} size={18} color="#fff" />
// // // //       </View>

// // // //       <View style={{ flex: 1 }}>
// // // //         <Text style={styles.cardTitle}>{title}</Text>
// // // //         <Text style={styles.cardSub}>{sub}</Text>
// // // //       </View>

// // // //       <Icon name="chevron-forward" size={18} color="#9CA3AF" />
// // // //     </TouchableOpacity>
// // // //   );
// // // // }

// // // // /* ===== TOGGLE CARD ===== */
// // // // function ToggleCard({ icon, color, title, sub, value, onChange }) {
// // // //   return (
// // // //     <View style={styles.card}>
// // // //       <View style={[styles.iconCircle, { backgroundColor: color }]}>
// // // //         <Icon name={icon} size={18} color="#fff" />
// // // //       </View>

// // // //       <View style={{ flex: 1 }}>
// // // //         <Text style={styles.cardTitle}>{title}</Text>
// // // //         <Text style={styles.cardSub}>{sub}</Text>
// // // //       </View>

// // // //       <Switch
// // // //         value={value}
// // // //         onValueChange={onChange}
// // // //         trackColor={{ false: '#E5E7EB', true: '#34D399' }}
// // // //         thumbColor="#fff"
// // // //       />
// // // //     </View>
// // // //   );
// // // // }

// // // // /* ===== STYLES ===== */
// // // // const styles = StyleSheet.create({
// // // //   header: {
// // // //     height: 45,
// // // //     // paddingHorizontal: 16,
// // // //     flexDirection: 'row',
// // // //     alignItems: 'center',
// // // //     justifyContent: 'space-between',
// // // //   },
// // // //   headerTitle: {
// // // //     color: '#fff',
// // // //     fontSize: 18,
// // // //     fontWeight: '700',
// // // //   },

// // // //   listWrapper: {
// // // //     padding: 16,
// // // //   },

// // // //   card: {
// // // //     backgroundColor: '#fff',
// // // //     borderRadius: 18,
// // // //     padding: 14,
// // // //     marginBottom: 12,
// // // //     flexDirection: 'row',
// // // //     alignItems: 'center',
// // // //     gap: 12,
// // // //   },

// // // //   iconCircle: {
// // // //     width: 40,
// // // //     height: 40,
// // // //     borderRadius: 20,
// // // //     alignItems: 'center',
// // // //     justifyContent: 'center',
// // // //   },

// // // //   cardTitle: {
// // // //     fontSize: 14,
// // // //     fontWeight: '700',
// // // //   },
// // // //   cardSub: {
// // // //     fontSize: 12,
// // // //     color: '#6B7280',
// // // //     marginTop: 2,
// // // //   },

// // // //   bottomCard: {
// // // //     marginHorizontal: 20,
// // // //     marginTop: 10,
// // // //     backgroundColor: '#F472B6',
// // // //     borderRadius: 26,
// // // //     paddingVertical: 26,
// // // //     alignItems: 'center',
// // // //   },

// // // //   keyCircle: {
// // // //     width: 52,
// // // //     height: 52,
// // // //     borderRadius: 26,
// // // //     backgroundColor: '#F59E0B',
// // // //     alignItems: 'center',
// // // //     justifyContent: 'center',
// // // //     marginTop: -52,
// // // //   },

// // // //   bottomTitle: {
// // // //     color: '#fff',
// // // //     fontSize: 18,
// // // //     fontWeight: '800',
// // // //     marginTop: 10,
// // // //   },

// // // //   bottomSub: {
// // // //     color: '#FDF2F8',
// // // //     fontSize: 12,
// // // //     marginTop: 4,
// // // //   },
// // // // });
// // // import React, { useState, useEffect } from 'react';
// // // import {
// // //   View,
// // //   Text,
// // //   StyleSheet,
// // //   TouchableOpacity,
// // //   SafeAreaView,
// // //   ScrollView,
// // //   Switch,
// // // } from 'react-native';
// // // import LinearGradient from 'react-native-linear-gradient';
// // // import Icon from 'react-native-vector-icons/Ionicons';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';

// // // export default function ProfileScreen({ navigation }) {
// // //   const [music, setMusic] = useState(true);
// // //   const [notification, setNotification] = useState(true);
// // //   const [userName, setUserName] = useState('');

// // //   useEffect(() => {
// // //     loadUserName();
// // //   }, []);

// // //   const loadUserName = async () => {
// // //     try {
// // //       const name = await AsyncStorage.getItem('userName');
// // //       setUserName(name || 'Freund');
// // //     } catch (error) {
// // //       console.log('Error loading name:', error);
// // //       setUserName('Freund');
// // //     }
// // //   };

// // //   return (
// // //     <LinearGradient
// // //       colors={['#FDBA74', '#8B5CF6', '#EC4899']}
// // //       style={{ flex: 1 }}
// // //     >
// // //       <SafeAreaView style={{ flex: 1 }}>
// // //         {/* ===== HEADER ===== */}
// // //         <LinearGradient
// // //           colors={['#FDBA74', '#FB7185']}
// // //           style={styles.header}
// // //         >
// // //           <TouchableOpacity onPress={() => navigation.goBack()}>
// // //             <Icon name="arrow-back" size={22} color="#fff" />
// // //           </TouchableOpacity>

// // //           <Text style={styles.headerTitle}>⚙️ Einstellungen</Text>

// // //           <View style={{ width: 22 }} />
// // //         </LinearGradient>

// // //         {/* ===== SCROLLABLE CONTENT ===== */}
// // //         <ScrollView
// // //           showsVerticalScrollIndicator={false}
// // //           contentContainerStyle={{ paddingBottom: 40 }}
// // //         >
// // //           {/* ===== SETTINGS LIST ===== */}
// // //           <View style={styles.listWrapper}>
// // //             <SettingCard
// // //               icon="person"
// // //               color="#8B5CF6"
// // //               title="Namen bearbeiten"
// // //               sub={`Aktuell: ${userName}`}
// // //             />

// // //             <ToggleCard
// // //               icon="musical-notes"
// // //               color="#EC4899"
// // //               title="Musik"
// // //               sub="Hintergrundmusik"
// // //               value={music}
// // //               onChange={setMusic}
// // //             />

// // //             <ToggleCard
// // //               icon="notifications"
// // //               color="#38BDF8"
// // //               title="Benachrichtigungen"
// // //               sub="Push-Mitteilungen"
// // //               value={notification}
// // //               onChange={setNotification}
// // //             />

// // //             <SettingCard
// // //               icon="refresh"
// // //               color="#22C55E"
// // //               title="Käufe wiederherstellen"
// // //               sub="Frühere Käufe laden"
// // //             />

// // //             <SettingCard
// // //               icon="mail"
// // //               color="#FB923C"
// // //               title="Support kontaktieren"
// // //               sub="support@deine-ausmalbilder.de"
// // //             />

// // //             <SettingCard
// // //               icon="star"
// // //               color="#FACC15"
// // //               title="Feedback geben"
// // //               sub="feedback@deine-ausmalbilder.de"
// // //             />

// // //             <SettingCard
// // //               icon="bug"
// // //               color="#F87171"
// // //               title="Fehler melden"
// // //               sub="fehler@deine-ausmalbilder.de"
// // //             />

// // //             <SettingCard
// // //               icon="thumbs-up"
// // //               color="#60A5FA"
// // //               title="App bewerten"
// // //               sub="Im App Store bewerten"
// // //             />

// // //             <SettingCard
// // //               icon="shield-checkmark"
// // //               color="#22C55E"
// // //               title="Datenschutzerklärung"
// // //               sub="Datenschutzrichtlinien"
// // //             />
// // //           </View>

// // //           {/* ===== BOTTOM CARD ===== */}
// // //           <View style={styles.bottomCard}>
// // //             <View style={styles.keyCircle}>
// // //               <Icon name="key" size={26} color="#fff" />
// // //             </View>

// // //             <Text style={styles.bottomTitle}>Deine Ausmalbilder</Text>
// // //             <Text style={styles.bottomSub}>Version 1.0.0</Text>
// // //           </View>
// // //         </ScrollView>
// // //       </SafeAreaView>
// // //     </LinearGradient>
// // //   );
// // // }

// // // /* ===== NORMAL CARD ===== */
// // // function SettingCard({ icon, color, title, sub }) {
// // //   return (
// // //     <TouchableOpacity style={styles.card}>
// // //       <View style={[styles.iconCircle, { backgroundColor: color }]}>
// // //         <Icon name={icon} size={18} color="#fff" />
// // //       </View>

// // //       <View style={{ flex: 1 }}>
// // //         <Text style={styles.cardTitle}>{title}</Text>
// // //         <Text style={styles.cardSub}>{sub}</Text>
// // //       </View>

// // //       <Icon name="chevron-forward" size={18} color="#9CA3AF" />
// // //     </TouchableOpacity>
// // //   );
// // // }

// // // /* ===== TOGGLE CARD ===== */
// // // function ToggleCard({ icon, color, title, sub, value, onChange }) {
// // //   return (
// // //     <View style={styles.card}>
// // //       <View style={[styles.iconCircle, { backgroundColor: color }]}>
// // //         <Icon name={icon} size={18} color="#fff" />
// // //       </View>

// // //       <View style={{ flex: 1 }}>
// // //         <Text style={styles.cardTitle}>{title}</Text>
// // //         <Text style={styles.cardSub}>{sub}</Text>
// // //       </View>

// // //       <Switch
// // //         value={value}
// // //         onValueChange={onChange}
// // //         trackColor={{ false: '#E5E7EB', true: '#34D399' }}
// // //         thumbColor="#fff"
// // //       />
// // //     </View>
// // //   );
// // // }

// // // /* ===== STYLES ===== */
// // // const styles = StyleSheet.create({
// // //   header: {
// // //     height: 45,
// // //     // paddingHorizontal: 16,
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     justifyContent: 'space-between',
// // //   },
// // //   headerTitle: {
// // //     color: '#fff',
// // //     fontSize: 18,
// // //     fontWeight: '700',
// // //   },

// // //   listWrapper: {
// // //     padding: 16,
// // //   },

// // //   card: {
// // //     backgroundColor: '#fff',
// // //     borderRadius: 18,
// // //     padding: 14,
// // //     marginBottom: 12,
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     gap: 12,
// // //   },

// // //   iconCircle: {
// // //     width: 40,
// // //     height: 40,
// // //     borderRadius: 20,
// // //     alignItems: 'center',
// // //     justifyContent: 'center',
// // //   },

// // //   cardTitle: {
// // //     fontSize: 14,
// // //     fontWeight: '700',
// // //   },
// // //   cardSub: {
// // //     fontSize: 12,
// // //     color: '#6B7280',
// // //     marginTop: 2,
// // //   },

// // //   bottomCard: {
// // //     marginHorizontal: 20,
// // //     marginTop: 10,
// // //     backgroundColor: '#F472B6',
// // //     borderRadius: 26,
// // //     paddingVertical: 26,
// // //     alignItems: 'center',
// // //   },

// // //   keyCircle: {
// // //     width: 52,
// // //     height: 52,
// // //     borderRadius: 26,
// // //     backgroundColor: '#F59E0B',
// // //     alignItems: 'center',
// // //     justifyContent: 'center',
// // //     marginTop: -52,
// // //   },

// // //   bottomTitle: {
// // //     color: '#fff',
// // //     fontSize: 18,
// // //     fontWeight: '800',
// // //     marginTop: 10,
// // //   },

// // //   bottomSub: {
// // //     color: '#FDF2F8',
// // //     fontSize: 12,
// // //     marginTop: 4,
// // //   },
// // // });
// // import React, { useState, useEffect } from 'react';
// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   TouchableOpacity,
// //   SafeAreaView,
// //   ScrollView,
// //   Switch,
// //   TextInput,
// //   Alert,
// //   Modal,
// // } from 'react-native';
// // import LinearGradient from 'react-native-linear-gradient';
// // import Icon from 'react-native-vector-icons/Ionicons';
// // import AsyncStorage from '@react-native-async-storage/async-storage';

// // export default function ProfileScreen({ navigation }) {
// //   const [music, setMusic] = useState(true);
// //   const [notification, setNotification] = useState(true);
// //   const [userName, setUserName] = useState('');
// //   const [showNameModal, setShowNameModal] = useState(false);
// //   const [newName, setNewName] = useState('');

// //   useEffect(() => {
// //     loadUserName();
// //     loadSettings();
// //   }, []);

// //   const loadUserName = async () => {
// //     try {
// //       const name = await AsyncStorage.getItem('userName');
// //       setUserName(name || 'Freund');
// //     } catch (error) {
// //       console.log('Error loading name:', error);
// //       setUserName('Freund');
// //     }
// //   };

// //   const loadSettings = async () => {
// //     try {
// //       const musicSetting = await AsyncStorage.getItem('music');
// //       const notificationSetting = await AsyncStorage.getItem('notification');
      
// //       if (musicSetting !== null) setMusic(musicSetting === 'true');
// //       if (notificationSetting !== null) setNotification(notificationSetting === 'true');
// //     } catch (error) {
// //       console.log('Error loading settings:', error);
// //     }
// //   };

// //   const saveSetting = async (key, value) => {
// //     try {
// //       await AsyncStorage.setItem(key, value.toString());
// //     } catch (error) {
// //       console.log('Error saving setting:', error);
// //     }
// //   };

// //   const handleMusicToggle = (value) => {
// //     setMusic(value);
// //     saveSetting('music', value);
// //   };

// //   const handleNotificationToggle = (value) => {
// //     setNotification(value);
// //     saveSetting('notification', value);
// //   };

// //   const handleEditName = () => {
// //     setNewName(userName);
// //     setShowNameModal(true);
// //   };

// //   const handleSaveName = async () => {
// //     if (newName.trim()) {
// //       try {
// //         await AsyncStorage.setItem('userName', newName.trim());
// //         setUserName(newName.trim());
// //         setShowNameModal(false);
// //         Alert.alert('Success', 'Name updated successfully!');
// //       } catch (error) {
// //         console.log('Error saving name:', error);
// //         Alert.alert('Error', 'Failed to update name');
// //       }
// //     }
// //   };

// //   return (
// //     <LinearGradient
// //       colors={['#FDBA74', '#8B5CF6', '#EC4899']}
// //       style={{ flex: 1 }}
// //     >
// //       <SafeAreaView style={{ flex: 1 }}>
// //         {/* Header */}
// //         <LinearGradient
// //           colors={['#FDBA74', '#FB7185']}
// //           style={styles.header}
// //         >
// //           <TouchableOpacity onPress={() => navigation.goBack()}>
// //             <Icon name="arrow-back" size={22} color="#fff" />
// //           </TouchableOpacity>

// //           <Text style={styles.headerTitle}>⚙️ Einstellungen</Text>

// //           <View style={{ width: 22 }} />
// //         </LinearGradient>

// //         {/* Scrollable Content */}
// //         <ScrollView
// //           showsVerticalScrollIndicator={false}
// //           contentContainerStyle={{ paddingBottom: 40 }}
// //         >
// //           {/* Settings List */}
// //           <View style={styles.listWrapper}>
// //             <SettingCard
// //               icon="person"
// //               color="#8B5CF6"
// //               title="Namen bearbeiten"
// //               sub={`Aktuell: ${userName}`}
// //               onPress={handleEditName}
// //             />

// //             <ToggleCard
// //               icon="musical-notes"
// //               color="#EC4899"
// //               title="Musik"
// //               sub="Hintergrundmusik"
// //               value={music}
// //               onChange={handleMusicToggle}
// //             />

// //             <ToggleCard
// //               icon="notifications"
// //               color="#38BDF8"
// //               title="Benachrichtigungen"
// //               sub="Push-Mitteilungen"
// //               value={notification}
// //               onChange={handleNotificationToggle}
// //             />

// //             <SettingCard
// //               icon="refresh"
// //               color="#22C55E"
// //               title="Käufe wiederherstellen"
// //               sub="Frühere Käufe laden"
// //               onPress={() => Alert.alert('Info', 'Feature coming soon!')}
// //             />

// //             <SettingCard
// //               icon="mail"
// //               color="#FB923C"
// //               title="Support kontaktieren"
// //               sub="support@deine-ausmalbilder.de"
// //               onPress={() => Alert.alert('Support', 'Email: support@deine-ausmalbilder.de')}
// //             />

// //             <SettingCard
// //               icon="star"
// //               color="#FACC15"
// //               title="Feedback geben"
// //               sub="feedback@deine-ausmalbilder.de"
// //               onPress={() => Alert.alert('Feedback', 'Email: feedback@deine-ausmalbilder.de')}
// //             />

// //             <SettingCard
// //               icon="bug"
// //               color="#F87171"
// //               title="Fehler melden"
// //               sub="fehler@deine-ausmalbilder.de"
// //               onPress={() => Alert.alert('Fehler melden', 'Email: fehler@deine-ausmalbilder.de')}
// //             />

// //             <SettingCard
// //               icon="thumbs-up"
// //               color="#60A5FA"
// //               title="App bewerten"
// //               sub="Im App Store bewerten"
// //               onPress={() => Alert.alert('Bewerten', 'Thank you for your support!')}
// //             />

// //             <SettingCard
// //               icon="shield-checkmark"
// //               color="#22C55E"
// //               title="Datenschutzerklärung"
// //               sub="Datenschutzrichtlinien"
// //               onPress={() => Alert.alert('Datenschutz', 'Privacy policy information')}
// //             />
// //           </View>

// //           {/* Bottom Card */}
// //           <View style={styles.bottomCard}>
// //             <View style={styles.keyCircle}>
// //               <Icon name="key" size={26} color="#fff" />
// //             </View>

// //             <Text style={styles.bottomTitle}>Deine Ausmalbilder</Text>
// //             <Text style={styles.bottomSub}>Version 1.0.0</Text>
// //           </View>
// //         </ScrollView>

// //         {/* Name Edit Modal */}
// //         <Modal visible={showNameModal} transparent animationType="fade">
// //           <View style={styles.modal}>
// //             <View style={styles.modalCard}>
// //               <Text style={styles.modalTitle}>Namen bearbeiten</Text>

// //               <TextInput
// //                 style={styles.input}
// //                 placeholder="Dein Name..."
// //                 placeholderTextColor="#9CA3AF"
// //                 value={newName}
// //                 onChangeText={setNewName}
// //                 autoCapitalize="words"
// //                 returnKeyType="done"
// //                 onSubmitEditing={handleSaveName}
// //               />

// //               <View style={styles.modalButtons}>
// //                 <TouchableOpacity
// //                   style={styles.cancelBtn}
// //                   onPress={() => setShowNameModal(false)}
// //                 >
// //                   <Text style={styles.cancelText}>Abbrechen</Text>
// //                 </TouchableOpacity>

// //                 <TouchableOpacity
// //                   style={styles.saveBtn}
// //                   onPress={handleSaveName}
// //                 >
// //                   <Text style={styles.saveText}>Speichern</Text>
// //                 </TouchableOpacity>
// //               </View>
// //             </View>
// //           </View>
// //         </Modal>
// //       </SafeAreaView>
// //     </LinearGradient>
// //   );
// // }

// // /* Normal Card */
// // function SettingCard({ icon, color, title, sub, onPress }) {
// //   return (
// //     <TouchableOpacity style={styles.card} onPress={onPress}>
// //       <View style={[styles.iconCircle, { backgroundColor: color }]}>
// //         <Icon name={icon} size={18} color="#fff" />
// //       </View>

// //       <View style={{ flex: 1 }}>
// //         <Text style={styles.cardTitle}>{title}</Text>
// //         <Text style={styles.cardSub}>{sub}</Text>
// //       </View>

// //       <Icon name="chevron-forward" size={18} color="#9CA3AF" />
// //     </TouchableOpacity>
// //   );
// // }

// // /* Toggle Card */
// // function ToggleCard({ icon, color, title, sub, value, onChange }) {
// //   return (
// //     <View style={styles.card}>
// //       <View style={[styles.iconCircle, { backgroundColor: color }]}>
// //         <Icon name={icon} size={18} color="#fff" />
// //       </View>

// //       <View style={{ flex: 1 }}>
// //         <Text style={styles.cardTitle}>{title}</Text>
// //         <Text style={styles.cardSub}>{sub}</Text>
// //       </View>

// //       <Switch
// //         value={value}
// //         onValueChange={onChange}
// //         trackColor={{ false: '#E5E7EB', true: '#34D399' }}
// //         thumbColor="#fff"
// //       />
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   header: {
// //     height: 60,
// //     paddingHorizontal: 16,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     justifyContent: 'space-between',
// //   },
// //   headerTitle: {
// //     color: '#fff',
// //     fontSize: 18,
// //     fontWeight: '700',
// //   },
// //   listWrapper: {
// //     padding: 16,
// //   },
// //   card: {
// //     backgroundColor: '#fff',
// //     borderRadius: 18,
// //     padding: 14,
// //     marginBottom: 12,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     gap: 12,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.1,
// //     shadowRadius: 8,
// //     elevation: 4,
// //   },
// //   iconCircle: {
// //     width: 40,
// //     height: 40,
// //     borderRadius: 20,
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //   },
// //   cardTitle: {
// //     fontSize: 14,
// //     fontWeight: '700',
// //   },
// //   cardSub: {
// //     fontSize: 12,
// //     color: '#6B7280',
// //     marginTop: 2,
// //   },
// //   bottomCard: {
// //     marginHorizontal: 20,
// //     marginTop: 10,
// //     backgroundColor: '#F472B6',
// //     borderRadius: 26,
// //     paddingVertical: 26,
// //     alignItems: 'center',
// //   },
// //   keyCircle: {
// //     width: 52,
// //     height: 52,
// //     borderRadius: 26,
// //     backgroundColor: '#F59E0B',
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //     marginTop: -52,
// //   },
// //   bottomTitle: {
// //     color: '#fff',
// //     fontSize: 18,
// //     fontWeight: '800',
// //     marginTop: 10,
// //   },
// //   bottomSub: {
// //     color: '#FDF2F8',
// //     fontSize: 12,
// //     marginTop: 4,
// //   },
// //   modal: {
// //     flex: 1,
// //     backgroundColor: 'rgba(0,0,0,0.5)',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //   },
// //   modalCard: {
// //     width: '85%',
// //     backgroundColor: '#fff',
// //     borderRadius: 24,
// //     padding: 24,
// //     alignItems: 'center',
// //   },
// //   modalTitle: {
// //     fontSize: 20,
// //     fontWeight: '700',
// //     marginBottom: 20,
// //     color: '#1F2937',
// //   },
// //   input: {
// //     width: '100%',
// //     backgroundColor: '#F9FAFB',
// //     borderRadius: 16,
// //     paddingVertical: 16,
// //     paddingHorizontal: 16,
// //     fontSize: 16,
// //     color: '#1F2937',
// //     borderWidth: 2,
// //     borderColor: '#D8B4FE',
// //     marginBottom: 20,
// //     textAlign: 'center',
// //   },
// //   modalButtons: {
// //     flexDirection: 'row',
// //     gap: 12,
// //     width: '100%',
// //   },
// //   cancelBtn: {
// //     flex: 1,
// //     backgroundColor: '#F3F4F6',
// //     paddingVertical: 12,
// //     borderRadius: 14,
// //     alignItems: 'center',
// //   },
// //   cancelText: {
// //     color: '#6B7280',
// //     fontWeight: '600',
// //     fontSize: 16,
// //   },
// //   saveBtn: {
// //     flex: 1,
// //     backgroundColor: '#4ADE80',
// //     paddingVertical: 12,
// //     borderRadius: 14,
// //     alignItems: 'center',
// //   },
// //   saveText: {
// //     color: '#fff',
// //     fontWeight: '700',
// //     fontSize: 16,
// //   },
// // });
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   SafeAreaView,
//   ScrollView,
//   Switch,
//   TextInput,
//   Alert,
//   Modal,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/Ionicons';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// // Import modals
// import ParentLockModal from '../components/ParentLockModal';
// import PremiumModal from '../components/PremiumScreen';

// export default function ProfileScreen({ navigation }) {
//   const [music, setMusic] = useState(true);
//   const [notification, setNotification] = useState(true);
//   const [userName, setUserName] = useState('');
//   const [showNameModal, setShowNameModal] = useState(false);
//   const [newName, setNewName] = useState('');

//   // Modal states
//   const [showParentLock, setShowParentLock] = useState(false);
//   const [showPremium, setShowPremium] = useState(false);

//   useEffect(() => {
//     loadUserName();
//     loadSettings();
//     // Show ParentLockModal when screen opens
//     setShowParentLock(true);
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

//   const loadSettings = async () => {
//     try {
//       const musicSetting = await AsyncStorage.getItem('music');
//       const notificationSetting = await AsyncStorage.getItem('notification');
      
//       if (musicSetting !== null) setMusic(musicSetting === 'true');
//       if (notificationSetting !== null) setNotification(notificationSetting === 'true');
//     } catch (error) {
//       console.log('Error loading settings:', error);
//     }
//   };

//   const saveSetting = async (key, value) => {
//     try {
//       await AsyncStorage.setItem(key, value.toString());
//     } catch (error) {
//       console.log('Error saving setting:', error);
//     }
//   };

//   const handleMusicToggle = (value) => {
//     setMusic(value);
//     saveSetting('music', value);
//   };

//   const handleNotificationToggle = (value) => {
//     setNotification(value);
//     saveSetting('notification', value);
//   };

//   const handleEditName = () => {
//     setNewName(userName);
//     setShowNameModal(true);
//   };

//   const handleSaveName = async () => {
//     if (newName.trim()) {
//       try {
//         await AsyncStorage.setItem('userName', newName.trim());
//         setUserName(newName.trim());
//         setShowNameModal(false);
//         Alert.alert('Success', 'Name updated successfully!');
//       } catch (error) {
//         console.log('Error saving name:', error);
//         Alert.alert('Error', 'Failed to update name');
//       }
//     }
//   };

//   // Handle successful parent verification
//   const handleParentSuccess = () => {
//     // Close parent lock modal
//     setShowParentLock(false);
//     // Show premium modal
//     setShowPremium(true);
//   };

//   // Handle parent lock modal close (when user presses cancel)
//   const handleParentClose = () => {
//     setShowParentLock(false);
//     // Go back to home screen if user cancels
//     navigation.goBack();
//   };

//   // Handle premium plan selection
//   const handleSelectPlan = (plan) => {
//     console.log('Selected plan:', plan);
//     // Add your premium purchase logic here
//     Alert.alert('Premium', `You selected ${plan} plan`);
//     setShowPremium(false);
//     // Optionally stay on profile screen or navigate somewhere
//   };

//   // Handle premium modal close
//   const handlePremiumClose = () => {
//     setShowPremium(false);
//     // Stay on profile screen
//   };

//   return (
//     <LinearGradient
//       colors={['#FDBA74', '#8B5CF6', '#EC4899']}
//       style={{ flex: 1 }}
//     >
//       <SafeAreaView style={{ flex: 1 }}>
//         {/* Header */}
//         <LinearGradient
//           colors={['#FDBA74', '#FB7185']}
//           style={styles.header}
//         >
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Icon name="arrow-back" size={22} color="#fff" />
//           </TouchableOpacity>

//           <Text style={styles.headerTitle}>⚙️ Einstellungen</Text>

//           <View style={{ width: 22 }} />
//         </LinearGradient>

//         {/* Scrollable Content */}
//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={{ paddingBottom: 40 }}
//         >
//           {/* Settings List */}
//           <View style={styles.listWrapper}>
//             <SettingCard
//               icon="person"
//               color="#8B5CF6"
//               title="Namen bearbeiten"
//               sub={`Aktuell: ${userName}`}
//               onPress={handleEditName}
//             />

//             <ToggleCard
//               icon="musical-notes"
//               color="#EC4899"
//               title="Musik"
//               sub="Hintergrundmusik"
//               value={music}
//               onChange={handleMusicToggle}
//             />

//             <ToggleCard
//               icon="notifications"
//               color="#38BDF8"
//               title="Benachrichtigungen"
//               sub="Push-Mitteilungen"
//               value={notification}
//               onChange={handleNotificationToggle}
//             />

//             <SettingCard
//               icon="refresh"
//               color="#22C55E"
//               title="Käufe wiederherstellen"
//               sub="Frühere Käufe laden"
//               onPress={() => Alert.alert('Info', 'Feature coming soon!')}
//             />

//             <SettingCard
//               icon="mail"
//               color="#FB923C"
//               title="Support kontaktieren"
//               sub="support@deine-ausmalbilder.de"
//               onPress={() => Alert.alert('Support', 'Email: support@deine-ausmalbilder.de')}
//             />

//             <SettingCard
//               icon="star"
//               color="#FACC15"
//               title="Feedback geben"
//               sub="feedback@deine-ausmalbilder.de"
//               onPress={() => Alert.alert('Feedback', 'Email: feedback@deine-ausmalbilder.de')}
//             />

//             <SettingCard
//               icon="bug"
//               color="#F87171"
//               title="Fehler melden"
//               sub="fehler@deine-ausmalbilder.de"
//               onPress={() => Alert.alert('Fehler melden', 'Email: fehler@deine-ausmalbilder.de')}
//             />

//             <SettingCard
//               icon="thumbs-up"
//               color="#60A5FA"
//               title="App bewerten"
//               sub="Im App Store bewerten"
//               onPress={() => Alert.alert('Bewerten', 'Thank you for your support!')}
//             />

//             <SettingCard
//               icon="shield-checkmark"
//               color="#22C55E"
//               title="Datenschutzerklärung"
//               sub="Datenschutzrichtlinien"
//               onPress={() => Alert.alert('Datenschutz', 'Privacy policy information')}
//             />
//           </View>

//           {/* Bottom Card */}
//           <View style={styles.bottomCard}>
//             <View style={styles.keyCircle}>
//               <Icon name="key" size={26} color="#fff" />
//             </View>

//             <Text style={styles.bottomTitle}>Deine Ausmalbilder</Text>
//             <Text style={styles.bottomSub}>Version 1.0.0</Text>
//           </View>
//         </ScrollView>

//         {/* Name Edit Modal */}
//         <Modal visible={showNameModal} transparent animationType="fade">
//           <View style={styles.modal}>
//             <View style={styles.modalCard}>
//               <Text style={styles.modalTitle}>Namen bearbeiten</Text>

//               <TextInput
//                 style={styles.input}
//                 placeholder="Dein Name..."
//                 placeholderTextColor="#9CA3AF"
//                 value={newName}
//                 onChangeText={setNewName}
//                 autoCapitalize="words"
//                 returnKeyType="done"
//                 onSubmitEditing={handleSaveName}
//               />

//               <View style={styles.modalButtons}>
//                 <TouchableOpacity
//                   style={styles.cancelBtn}
//                   onPress={() => setShowNameModal(false)}
//                 >
//                   <Text style={styles.cancelText}>Abbrechen</Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                   style={styles.saveBtn}
//                   onPress={handleSaveName}
//                 >
//                   <Text style={styles.saveText}>Speichern</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </View>
//         </Modal>

//         {/* Parent Lock Modal */}
//         <ParentLockModal
//           visible={showParentLock}
//           onClose={handleParentClose}
//           onSuccess={handleParentSuccess}
//         />

//         {/* Premium Modal */}
//         <PremiumModal
//           visible={showPremium}
//           onClose={handlePremiumClose}
//           onSelectPlan={handleSelectPlan}
//         />
//       </SafeAreaView>
//     </LinearGradient>
//   );
// }

// /* Normal Card */
// function SettingCard({ icon, color, title, sub, onPress }) {
//   return (
//     <TouchableOpacity style={styles.card} onPress={onPress}>
//       <View style={[styles.iconCircle, { backgroundColor: color }]}>
//         <Icon name={icon} size={18} color="#fff" />
//       </View>

//       <View style={{ flex: 1 }}>
//         <Text style={styles.cardTitle}>{title}</Text>
//         <Text style={styles.cardSub}>{sub}</Text>
//       </View>

//       <Icon name="chevron-forward" size={18} color="#9CA3AF" />
//     </TouchableOpacity>
//   );
// }

// /* Toggle Card */
// function ToggleCard({ icon, color, title, sub, value, onChange }) {
//   return (
//     <View style={styles.card}>
//       <View style={[styles.iconCircle, { backgroundColor: color }]}>
//         <Icon name={icon} size={18} color="#fff" />
//       </View>

//       <View style={{ flex: 1 }}>
//         <Text style={styles.cardTitle}>{title}</Text>
//         <Text style={styles.cardSub}>{sub}</Text>
//       </View>

//       <Switch
//         value={value}
//         onValueChange={onChange}
//         trackColor={{ false: '#E5E7EB', true: '#34D399' }}
//         thumbColor="#fff"
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   header: {
//     height: 60,
//     paddingHorizontal: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   headerTitle: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: '700',
//   },
//   listWrapper: {
//     padding: 16,
//   },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 18,
//     padding: 14,
//     marginBottom: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   iconCircle: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   cardTitle: {
//     fontSize: 14,
//     fontWeight: '700',
//   },
//   cardSub: {
//     fontSize: 12,
//     color: '#6B7280',
//     marginTop: 2,
//   },
//   bottomCard: {
//     marginHorizontal: 20,
//     marginTop: 10,
//     backgroundColor: '#F472B6',
//     borderRadius: 26,
//     paddingVertical: 26,
//     alignItems: 'center',
//   },
//   keyCircle: {
//     width: 52,
//     height: 52,
//     borderRadius: 26,
//     backgroundColor: '#F59E0B',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: -52,
//   },
//   bottomTitle: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: '800',
//     marginTop: 10,
//   },
//   bottomSub: {
//     color: '#FDF2F8',
//     fontSize: 12,
//     marginTop: 4,
//   },
//   modal: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalCard: {
//     width: '85%',
//     backgroundColor: '#fff',
//     borderRadius: 24,
//     padding: 24,
//     alignItems: 'center',
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: '700',
//     marginBottom: 20,
//     color: '#1F2937',
//   },
//   input: {
//     width: '100%',
//     backgroundColor: '#F9FAFB',
//     borderRadius: 16,
//     paddingVertical: 16,
//     paddingHorizontal: 16,
//     fontSize: 16,
//     color: '#1F2937',
//     borderWidth: 2,
//     borderColor: '#D8B4FE',
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   modalButtons: {
//     flexDirection: 'row',
//     gap: 12,
//     width: '100%',
//   },
//   cancelBtn: {
//     flex: 1,
//     backgroundColor: '#F3F4F6',
//     paddingVertical: 12,
//     borderRadius: 14,
//     alignItems: 'center',
//   },
//   cancelText: {
//     color: '#6B7280',
//     fontWeight: '600',
//     fontSize: 16,
//   },
//   saveBtn: {
//     flex: 1,
//     backgroundColor: '#4ADE80',
//     paddingVertical: 12,
//     borderRadius: 14,
//     alignItems: 'center',
//   },
//   saveText: {
//     color: '#fff',
//     fontWeight: '700',
//     fontSize: 16,
//   },
// });

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Switch,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ParentLockModal from '../components/ParentLockModal';
import PremiumModal from '../components/PremiumScreen';
import { useMusic } from '../context/MusicContext'; // ✅ NEW

export default function ProfileScreen({ navigation }) {
  const [notification, setNotification]   = useState(true);
  const [userName, setUserName]           = useState('');
  const [showNameModal, setShowNameModal] = useState(false);
  const [newName, setNewName]             = useState('');
  const [showParentLock, setShowParentLock] = useState(false);
  const [showPremium, setShowPremium]     = useState(false);

  // ✅ Context se music state lo
  const { isMusicEnabled, toggleMusic } = useMusic();

  useEffect(() => {
    loadUserName();
    loadSettings();
    setShowParentLock(true);
  }, []);

  const loadUserName = async () => {
    try {
      const name = await AsyncStorage.getItem('userName');
      setUserName(name || 'Freund');
    } catch {
      setUserName('Freund');
    }
  };

  const loadSettings = async () => {
    try {
      const notificationSetting = await AsyncStorage.getItem('notification');
      if (notificationSetting !== null) setNotification(notificationSetting === 'true');
    } catch {}
  };

  const handleNotificationToggle = async (value) => {
    setNotification(value);
    await AsyncStorage.setItem('notification', value.toString());
  };

  // ✅ Music toggle → context ke through handle hota hai (AsyncStorage + play/stop sab context mein)
  const handleMusicToggle = (value) => {
    toggleMusic(value);
  };

  const handleEditName = () => {
    setNewName(userName);
    setShowNameModal(true);
  };

  const handleSaveName = async () => {
    if (newName.trim()) {
      try {
        await AsyncStorage.setItem('userName', newName.trim());
        setUserName(newName.trim());
        setShowNameModal(false);
        Alert.alert('Erfolg', 'Name erfolgreich geändert!');
      } catch {
        Alert.alert('Fehler', 'Name konnte nicht gespeichert werden');
      }
    }
  };

  const handleParentSuccess = () => {
    setShowParentLock(false);
    setShowPremium(true);
  };

  const handleParentClose = () => {
    setShowParentLock(false);
    navigation.goBack();
  };

  const handleSelectPlan = (plan) => {
    Alert.alert('Premium', `Du hast ${plan} gewählt`);
    setShowPremium(false);
  };

  return (
    <LinearGradient
      colors={['#FDBA74', '#8B5CF6', '#EC4899']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <LinearGradient
          colors={['#FDBA74', '#FB7185']}
          style={styles.header}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>⚙️ Einstellungen</Text>
          <View style={{ width: 22 }} />
        </LinearGradient>

        {/* Scrollable Content */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          <View style={styles.listWrapper}>
            <SettingCard
              icon="person"
              color="#8B5CF6"
              title="Namen bearbeiten"
              sub={`Aktuell: ${userName}`}
              onPress={handleEditName}
            />

            {/* ✅ Music toggle — context se isMusicEnabled aa raha hai */}
            <ToggleCard
              icon="musical-notes"
              color="#EC4899"
              title="Musik"
              sub="Hintergrundmusik"
              value={isMusicEnabled}
              onChange={handleMusicToggle}
            />

            <ToggleCard
              icon="notifications"
              color="#38BDF8"
              title="Benachrichtigungen"
              sub="Push-Mitteilungen"
              value={notification}
              onChange={handleNotificationToggle}
            />

            <SettingCard
              icon="refresh"
              color="#22C55E"
              title="Käufe wiederherstellen"
              sub="Frühere Käufe laden"
              onPress={() => Alert.alert('Info', 'Feature demnächst verfügbar!')}
            />

            <SettingCard
              icon="mail"
              color="#FB923C"
              title="Support kontaktieren"
              sub="support@deine-ausmalbilder.de"
              onPress={() => Alert.alert('Support', 'Email: support@deine-ausmalbilder.de')}
            />

            <SettingCard
              icon="star"
              color="#FACC15"
              title="Feedback geben"
              sub="feedback@deine-ausmalbilder.de"
              onPress={() => Alert.alert('Feedback', 'Email: feedback@deine-ausmalbilder.de')}
            />

            <SettingCard
              icon="bug"
              color="#F87171"
              title="Fehler melden"
              sub="fehler@deine-ausmalbilder.de"
              onPress={() => Alert.alert('Fehler melden', 'Email: fehler@deine-ausmalbilder.de')}
            />

            <SettingCard
              icon="thumbs-up"
              color="#60A5FA"
              title="App bewerten"
              sub="Im App Store bewerten"
              onPress={() => Alert.alert('Bewerten', 'Danke für deine Unterstützung!')}
            />

            <SettingCard
              icon="shield-checkmark"
              color="#22C55E"
              title="Datenschutzerklärung"
              sub="Datenschutzrichtlinien"
              onPress={() => Alert.alert('Datenschutz', 'Datenschutzinformationen')}
            />
          </View>

          {/* Bottom Card */}
          <View style={styles.bottomCard}>
            <View style={styles.keyCircle}>
              <Icon name="key" size={26} color="#fff" />
            </View>
            <Text style={styles.bottomTitle}>Deine Ausmalbilder</Text>
            <Text style={styles.bottomSub}>Version 1.0.0</Text>
          </View>
        </ScrollView>

        {/* Name Edit Modal */}
        <Modal visible={showNameModal} transparent animationType="fade">
          <View style={styles.modal}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>Namen bearbeiten</Text>
              <TextInput
                style={styles.input}
                placeholder="Dein Name..."
                placeholderTextColor="#9CA3AF"
                value={newName}
                onChangeText={setNewName}
                autoCapitalize="words"
                returnKeyType="done"
                onSubmitEditing={handleSaveName}
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => setShowNameModal(false)}
                >
                  <Text style={styles.cancelText}>Abbrechen</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveBtn} onPress={handleSaveName}>
                  <Text style={styles.saveText}>Speichern</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <ParentLockModal
          visible={showParentLock}
          onClose={handleParentClose}
          onSuccess={handleParentSuccess}
        />
        <PremiumModal
          visible={showPremium}
          onClose={() => setShowPremium(false)}
          onSelectPlan={handleSelectPlan}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

function SettingCard({ icon, color, title, sub, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={[styles.iconCircle, { backgroundColor: color }]}>
        <Icon name={icon} size={18} color="#fff" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSub}>{sub}</Text>
      </View>
      <Icon name="chevron-forward" size={18} color="#9CA3AF" />
    </TouchableOpacity>
  );
}

function ToggleCard({ icon, color, title, sub, value, onChange }) {
  return (
    <View style={styles.card}>
      <View style={[styles.iconCircle, { backgroundColor: color }]}>
        <Icon name={icon} size={18} color="#fff" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSub}>{sub}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#E5E7EB', true: '#34D399' }}
        thumbColor="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  listWrapper: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  iconCircle: {
    width: 40, height: 40, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
  },
  cardTitle: { fontSize: 14, fontWeight: '700' },
  cardSub: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  bottomCard: {
    marginHorizontal: 20, marginTop: 10,
    backgroundColor: '#F472B6', borderRadius: 26,
    paddingVertical: 26, alignItems: 'center',
  },
  keyCircle: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: '#F59E0B',
    alignItems: 'center', justifyContent: 'center',
    marginTop: -52,
  },
  bottomTitle: { color: '#fff', fontSize: 18, fontWeight: '800', marginTop: 10 },
  bottomSub: { color: '#FDF2F8', fontSize: 12, marginTop: 4 },
  modal: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center', alignItems: 'center',
  },
  modalCard: {
    width: '85%', backgroundColor: '#fff',
    borderRadius: 24, padding: 24, alignItems: 'center',
  },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 20, color: '#1F2937' },
  input: {
    width: '100%', backgroundColor: '#F9FAFB',
    borderRadius: 16, paddingVertical: 16, paddingHorizontal: 16,
    fontSize: 16, color: '#1F2937', borderWidth: 2,
    borderColor: '#D8B4FE', marginBottom: 20, textAlign: 'center',
  },
  modalButtons: { flexDirection: 'row', gap: 12, width: '100%' },
  cancelBtn: {
    flex: 1, backgroundColor: '#F3F4F6',
    paddingVertical: 12, borderRadius: 14, alignItems: 'center',
  },
  cancelText: { color: '#6B7280', fontWeight: '600', fontSize: 16 },
  saveBtn: {
    flex: 1, backgroundColor: '#4ADE80',
    paddingVertical: 12, borderRadius: 14, alignItems: 'center',
  },
  saveText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});