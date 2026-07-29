import { Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@clerk/clerk-expo';

/**
 * Returns a `triggerSignOut` function that:
 * - On native: shows a native Alert confirmation, then signs out.
 * - On web:    shows a window.confirm dialog (Alert.alert is a no-op on web),
 *              then signs out and hard-redirects to the landing page.
 *
 * The _layout.tsx auth guard will also fire on native once isSignedIn → false,
 * but on web we do an explicit router.replace as the primary redirect because
 * the guard useEffect is less reliable after a web page-state change.
 */
export function useSignOut() {
  const { signOut } = useAuth();
  const router = useRouter();

  const doSignOut = async () => {
    try {
      await signOut();
    } catch {
      // ignore — session may already be invalid
    }
    // Explicit redirect works on both platforms.
    // On native the auth guard in _layout.tsx will also fire, which is fine
    // (router.replace to the same route is idempotent).
    router.replace('/(auth)/landing');
  };

  const triggerSignOut = () => {
    if (Platform.OS === 'web') {
      // Alert.alert is a no-op on web — use window.confirm instead.
      // eslint-disable-next-line no-alert
      if (typeof window !== 'undefined' && window.confirm('Are you sure you want to sign out?')) {
        doSignOut();
      }
    } else {
      const { Alert } = require('react-native');
      Alert.alert(
        'Sign Out',
        'Are you sure you want to sign out?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign Out', style: 'destructive', onPress: doSignOut },
        ]
      );
    }
  };

  return triggerSignOut;
}
