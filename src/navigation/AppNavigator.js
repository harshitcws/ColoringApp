import React, { useEffect, useState } from 'react';
import { NavigationContainer }         from '@react-navigation/native';
import { createNativeStackNavigator }  from '@react-navigation/native-stack';
import AsyncStorage                    from '@react-native-async-storage/async-storage';
import { ActivityIndicator, View }     from 'react-native';

import IntroScreen               from '../screens/IntroScreen';
import HomeScreen                from '../screens/HomeScreen';
import CategoryImagesScreen      from '../screens/CategoryImagesScreen';
import SvgBucketColoringScreen   from '../screens/SvgBucketColoringScreen';
import ProfileScreen             from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [isFirstLaunch, setIsFirstLaunch] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem('hasLaunched')
      .then(v  => setIsFirstLaunch(v === null))
      .catch(() => setIsFirstLaunch(true));
  }, []);

  if (isFirstLaunch === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#6366F1' }}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        {isFirstLaunch && (
          <Stack.Screen name="Intro" component={IntroScreen} />
        )}
        <Stack.Screen name="Home"              component={HomeScreen} />
        <Stack.Screen name="CategoryImages"    component={CategoryImagesScreen} />
        <Stack.Screen name="SvgBucketColoring" component={SvgBucketColoringScreen} />
        <Stack.Screen name="Profile"           component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
