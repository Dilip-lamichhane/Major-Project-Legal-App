const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// ─── Shim paths ───────────────────────────────────────────────────────────────
const SHIMS = {
  // expo-secure-store requires the native ExpoSecureStore + ExpoCryptoAES
  // modules.  In Expo Go / JS-only builds those modules are not compiled in
  // and the top-level require inside @clerk/clerk-expo crashes the whole
  // bundle.  Redirect every require("expo-secure-store") to an in-memory shim.
  'expo-secure-store': path.resolve(__dirname, 'shims/expo-secure-store.js'),

  // expo-crypto re-exports ./aes which immediately calls
  // requireNativeModule('ExpoCryptoAES') at module load time.
  // Redirect that specific file to a no-op stub.
  [path.resolve(__dirname, 'node_modules/expo-crypto/build/aes/ExpoCryptoAES.js')]:
    path.resolve(__dirname, 'shims/expo-crypto-aes.js'),

  // @supabase/realtime-js imports ./phoenix/presenceAdapter which doesn't
  // exist in the npm bundle on React Native. We don't use Supabase Realtime
  // (only REST + RPC), so redirect the whole broken import to a no-op stub.
  [path.resolve(__dirname, 'node_modules/@supabase/realtime-js/dist/main/phoenix/presenceAdapter.js')]:
    path.resolve(__dirname, 'shims/supabase-realtime-presence.js'),
};

// ─── Custom resolver ──────────────────────────────────────────────────────────
const originalResolveRequest = config.resolver?.resolveRequest;

config.resolver = {
  ...config.resolver,
  resolveRequest(context, moduleName, platform) {
    // Match bare package name  →  shim
    if (SHIMS[moduleName]) {
      return { filePath: SHIMS[moduleName], type: 'sourceFile' };
    }

    // Match absolute resolved path  →  shim
    // This catches relative imports like  ./ExpoCryptoAES  from inside
    // expo-crypto/build/aes/index.js which Metro has already resolved to an
    // absolute path.
    try {
      const resolved = require.resolve(moduleName, {
        paths: [context.originModulePath.replace(/[/\\][^/\\]+$/, '')],
      });
      if (SHIMS[resolved]) {
        return { filePath: SHIMS[resolved], type: 'sourceFile' };
      }
    } catch {
      // module can't be resolved – let Metro handle the error naturally
    }

    // Fall through to the original resolver (NativeWind etc.)
    if (originalResolveRequest) {
      return originalResolveRequest(context, moduleName, platform);
    }
    return context.resolveRequest(context, moduleName, platform);
  },
};

module.exports = withNativeWind(config, { input: './global.css' });
