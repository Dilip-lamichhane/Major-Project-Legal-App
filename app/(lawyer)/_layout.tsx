import { Stack } from 'expo-router';
import { COLORS } from '../../utils/theme';

export default function LawyerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: COLORS.white },
        headerTintColor: COLORS.primary,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="cases/[status]" />
      <Stack.Screen name="cases/detail/[id]" />
    </Stack>
  );
}
