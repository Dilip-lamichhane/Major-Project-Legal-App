import { Redirect } from 'expo-router';
import { useAuth } from '@clerk/clerk-expo';

// AuthGuard in _layout.tsx handles all routing after sign-in/sign-out.
// This file just provides the initial redirect from the index route.
export default function Index() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;

  return <Redirect href={isSignedIn ? '/(tabs)' : '/(auth)/landing'} />;
}
