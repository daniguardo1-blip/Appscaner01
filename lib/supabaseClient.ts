import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_APP_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_APP_SUPABASE_ANON_KEY;

// Safe initialization - prevent hard crash in production
if (!supabaseUrl || !supabaseKey) {
  console.error('[SUPABASE] ❌ CRITICAL: Missing Supabase credentials!');
  console.error('[SUPABASE] EXPO_PUBLIC_APP_SUPABASE_URL:', supabaseUrl ? 'SET' : 'MISSING');
  console.error('[SUPABASE] EXPO_PUBLIC_APP_SUPABASE_ANON_KEY:', supabaseKey ? 'SET' : 'MISSING');

  if (__DEV__) {
    // In development, show clear error
    throw new Error(
      '❌ Missing Supabase credentials!\n\n' +
      'Please ensure EXPO_PUBLIC_APP_SUPABASE_URL and EXPO_PUBLIC_APP_SUPABASE_ANON_KEY are set in your .env file.\n\n' +
      'Example .env:\n' +
      'EXPO_PUBLIC_APP_SUPABASE_URL=https://xxx.supabase.co\n' +
      'EXPO_PUBLIC_APP_SUPABASE_ANON_KEY=eyJhbGci...'
    );
  } else {
    // In production, log error but don't crash immediately
    // This allows the app to at least start and show error UI
    console.error('[SUPABASE] ⚠️ App will not function correctly without Supabase credentials');
  }
}

console.log('[SUPABASE] ✅ Initializing Supabase client...');
console.log('[SUPABASE] URL:', supabaseUrl);
console.log('[SUPABASE] Project Ref:', supabaseUrl?.split('//')[1]?.split('.')[0] || 'unknown');
console.log('[SUPABASE] Anon Key Length:', supabaseKey?.length || 0);

// CRITICAL: Validate we're using the correct project
const expectedProjectRef = 'zwaeadbpsdyohyfsgugd';
const actualProjectRef = supabaseUrl?.split('//')[1]?.split('.')[0];
if (actualProjectRef !== expectedProjectRef) {
  console.error('[SUPABASE] ❌ WRONG PROJECT!');
  console.error('[SUPABASE] Expected:', expectedProjectRef);
  console.error('[SUPABASE] Actual:', actualProjectRef);
  console.error('[SUPABASE] Check your .env file - EXPO_PUBLIC_APP_SUPABASE_URL must be https://zwaeadbpsdyohyfsgugd.supabase.co');
} else {
  console.log('[SUPABASE] ✅ Correct project confirmed:', expectedProjectRef);
}

// Use fallback values to prevent immediate crash in production
// These will fail on actual use, but allow app to initialize
const finalUrl = supabaseUrl || 'https://placeholder.supabase.co';
const finalKey = supabaseKey || 'placeholder-key';

export const supabase = createClient(finalUrl, finalKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Export config check function
export function isSupabaseConfigured(): boolean {
  return !!(supabaseUrl && supabaseKey && supabaseUrl !== 'https://placeholder.supabase.co');
}

if (!isSupabaseConfigured()) {
  console.error('[SUPABASE] ⚠️ WARNING: Supabase is NOT properly configured!');
}