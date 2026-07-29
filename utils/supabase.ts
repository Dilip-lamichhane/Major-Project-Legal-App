import { createClient } from '@supabase/supabase-js';

const supabaseUrl     = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY in .env',
  );
}

/**
 * Public Supabase client — safe to use in React Native / Expo client code.
 * Uses the anon key with Row Level Security enforced on the database.
 *
 * DO NOT use the service-role key here. Keep SUPABASE_SERVICE_ROLE_KEY
 * in .env and only reference it from server-side / edge functions.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Expo / React Native has no browser storage; disable it so Supabase
    // does not try to call localStorage which doesn't exist on native.
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
});
