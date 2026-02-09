/**
 * Root layout for the app
 */

import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#0f1419' },
        animation: 'fade',
        presentation: 'card',
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{
          animation: 'fade',
          contentStyle: { backgroundColor: '#0f1419' },
        }}
      />
      <Stack.Screen 
        name="details" 
        options={{
          animation: 'fade',
          presentation: 'card',
          contentStyle: { backgroundColor: '#0f1419' },
        }}
      />
    </Stack>
  );
}
