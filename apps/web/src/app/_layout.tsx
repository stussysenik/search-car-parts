import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { UI } from '@/constants/ui';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => { SplashScreen.hide(); }, []);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: UI.paper } }}>
      <Stack.Screen name="index"><Stack.Title>Fitment index — factory parts by car</Stack.Title></Stack.Screen>
      <Stack.Screen name="vehicle"><Stack.Title>Choose a car — Fitment index</Stack.Title></Stack.Screen>
      <Stack.Screen name="parts"><Stack.Title>Factory parts — Fitment index</Stack.Title></Stack.Screen>
      <Stack.Screen name="offers"><Stack.Title>Find this part — Fitment index</Stack.Title></Stack.Screen>
      <Stack.Screen name="about"><Stack.Title>Sources and credits — Fitment index</Stack.Title></Stack.Screen>
    </Stack>
  );
}
