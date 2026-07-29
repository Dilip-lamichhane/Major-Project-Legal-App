import { Platform } from 'react-native';
import type { TokenCache } from '@clerk/clerk-expo/dist/cache';

// ─── Web fallback: in-memory store ──────────────────────────────────────────
// expo-secure-store is unavailable on web, and on Android it requires the
// native 'ExpoCryptoAES' module which crashes if the app hasn't been through
// `expo prebuild` + `pod install`. We wrap it in a try/catch lazy import so
// that the module failure is contained here and never propagates to callers.

const webTokenStore: Record<string, string> = {};

const webCache: TokenCache = {
  async getToken(key: string) {
    return webTokenStore[key] ?? null;
  },
  async saveToken(key: string, token: string) {
    webTokenStore[key] = token;
  },
  clearToken(key: string) {
    delete webTokenStore[key];
  },
};

// ─── Native cache: expo-secure-store with graceful fallback ─────────────────
// If the native module is missing (Expo Go, missing pod), we transparently
// fall back to the in-memory store so the app keeps booting.

let _SecureStore: typeof import('expo-secure-store') | null = null;

function getSecureStore() {
  if (_SecureStore) return _SecureStore;
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    _SecureStore = require('expo-secure-store');
  } catch {
    // ExpoCryptoAES or any other native module is missing — fall back silently.
    _SecureStore = null;
  }
  return _SecureStore;
}

const nativeCache: TokenCache = {
  async getToken(key: string) {
    try {
      const ss = getSecureStore();
      if (ss) return await ss.getItemAsync(key);
    } catch {
      // ignore read errors
    }
    return webTokenStore[key] ?? null;
  },
  async saveToken(key: string, token: string) {
    try {
      const ss = getSecureStore();
      if (ss) {
        await ss.setItemAsync(key, token);
        return;
      }
    } catch {
      // ignore write errors, fall through to memory
    }
    webTokenStore[key] = token;
  },
  clearToken(key: string) {
    try {
      const ss = getSecureStore();
      if (ss) {
        ss.deleteItemAsync(key).catch(() => {});
        return;
      }
    } catch {
      // ignore
    }
    delete webTokenStore[key];
  },
};

export const tokenCache: TokenCache =
  Platform.OS === 'web' ? webCache : nativeCache;
