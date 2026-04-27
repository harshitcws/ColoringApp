
import React, { useEffect } from 'react';
import { StatusBar, Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { MusicProvider } from './src/context/MusicContext';
import { BASE_URL } from './src/api/api';



const registerDeviceToken = async (token) => {
  try {
    await fetch(`${BASE_URL}/api/device-tokens`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        token,
        platform: Platform.OS,
      }),
    });
    console.log('📲 Device token registered');
  } catch (err) {
    console.warn('Device token registration failed:', err.message);
  }
};

const setupPushNotifications = async () => {
  try {
    const messaging = require('@react-native-firebase/messaging').default;

    // Request permission (iOS)
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (!enabled) {
      console.log('Push notification permission denied');
      return;
    }

    // Get FCM token
    const token = await messaging().getToken();
    if (token) {
      await registerDeviceToken(token);
    }

    // Refresh token listener
    messaging().onTokenRefresh(async (newToken) => {
      await registerDeviceToken(newToken);
    });

    // Foreground notification handler
    messaging().onMessage(async (remoteMessage) => {
      console.log('📲 Foreground notification:', remoteMessage.notification);
      
    });

    
    messaging().onNotificationOpenedApp((remoteMessage) => {
      console.log('📲 Opened from background:', remoteMessage.notification);
    });

    // Check if app was opened from a terminated state notification
    const initialNotification = await messaging().getInitialNotification();
    if (initialNotification) {
      console.log('📲 Opened from killed state:', initialNotification.notification);
    }

  } catch (err) {
    // @react-native-firebase/messaging not installed or Firebase not configured
    // App continues to work normally without push notifications
    console.warn('⚠️  Push notifications not available:', err.message);
  }
};

export default function App() {
  useEffect(() => {
    setupPushNotifications();
  }, []);

  return (
    <SafeAreaProvider>
      <MusicProvider>
        <StatusBar barStyle="dark-content" />
        <AppNavigator />
      </MusicProvider>
    </SafeAreaProvider>
  );
}