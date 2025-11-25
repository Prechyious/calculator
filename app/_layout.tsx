import { Stack } from 'expo-router';
import { StatusBar, View } from 'react-native';

import '../global.css';

export default function RootLayout() {
  return (
    <View className="flex-1 bg-zinc-900">
      {/* Global Status Bar */}
      <StatusBar barStyle="light-content" backgroundColor="#18181B" translucent={false} />

      {/* Stack screens */}
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </View>
  );
}
