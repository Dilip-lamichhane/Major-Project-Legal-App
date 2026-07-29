import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { PaperProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { ClerkProvider, useAuth } from '@clerk/clerk-expo';
import { tokenCache } from '../utils/tokenCache';
import { COLORS } from '../utils/theme';
import { ThemeProvider, useTheme } from '../utils/ThemeContext';

SplashScreen.preventAutoHideAsync().catch(() => {});

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY as string;
if (!publishableKey) {
  throw new Error('Missing EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in .env');
}

// ── InitialLayout ─────────────────────────────────────────────────────────────
function InitialLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const { isDark } = useTheme();

  // Hide splash once
  useEffect(() => {
    const timer = setTimeout(async () => {
      try { await SplashScreen.hideAsync(); } catch {}
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Auth guard
  useEffect(() => {
    if (!isLoaded) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inSplash    = segments[0] === 'splash';

    if (!isSignedIn && !inAuthGroup && !inSplash) {
      router.replace('/(auth)/landing');
    } else if (isSignedIn && inAuthGroup) {
      router.replace('/(tabs)');
    }
  }, [isSignedIn, isLoaded, segments]);

  const paperTheme = isDark
    ? { ...MD3DarkTheme,  colors: { ...MD3DarkTheme.colors,  primary: COLORS.primary, secondary: COLORS.secondary, background: '#0F172A' } }
    : { ...MD3LightTheme, colors: { ...MD3LightTheme.colors, primary: COLORS.primary, secondary: COLORS.secondary, background: COLORS.white } };

  return (
    <PaperProvider theme={paperTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index"    />
        <Stack.Screen name="splash"   options={{ animation: 'none' }} />
        <Stack.Screen name="(auth)"   options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)"   options={{ animation: 'fade' }} />
        <Stack.Screen name="(chat)"   options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="(lawyer)" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="(modals)" options={{ animation: 'slide_from_bottom' }} />
      </Stack>
    </PaperProvider>
  );
}

// ── RootLayout ────────────────────────────────────────────────────────────────
export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <SafeAreaProvider>
        <ThemeProvider>
          <InitialLayout />
        </ThemeProvider>
      </SafeAreaProvider>
    </ClerkProvider>
  );
}
