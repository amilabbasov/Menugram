import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { SettingsProvider, useStrings } from '@/settings';
import { StoreProvider } from '@/store';
import { useTheme } from '@/theme';

export default function RootLayout() {
  return (
    <SettingsProvider>
      <StoreProvider>
        <Screens />
      </StoreProvider>
    </SettingsProvider>
  );
}

function Screens() {
  const { colors } = useTheme();
  const { t } = useStrings();
  const isDark = useColorScheme() === 'dark';
  const base = isDark ? DarkTheme : DefaultTheme;

  // The window behind the screens, visible during transitions.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background);
  }, [colors]);

  return (
    <ThemeProvider
      value={{ ...base, colors: { ...base.colors, background: colors.background, text: colors.text } }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: colors.background },
          headerBackButtonDisplayMode: 'minimal',
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="recipe/[id]" options={{ title: '' }} />
        <Stack.Screen name="pantry" options={{ title: t.pantry, presentation: 'modal' }} />
        <Stack.Screen name="add-item" options={{ title: t.addItem, presentation: 'modal' }} />
        <Stack.Screen name="settings" options={{ title: t.settings, presentation: 'modal' }} />
      </Stack>
    </ThemeProvider>
  );
}
