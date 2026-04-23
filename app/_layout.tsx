// CRITICAL: Must be first import for gesture handler to work
import 'react-native-gesture-handler';

import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LogBox } from 'react-native';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { LanguageProvider } from '@/lib/LanguageContext';
import { FavoritesProvider } from '@/lib/FavoritesContext';
import { PetProfileProvider } from '@/lib/PetProfileContext';
import { supabase } from '@/lib/supabaseClient';

// Only hide specific non-critical warnings that don't affect functionality
if (__DEV__) {
  LogBox.ignoreLogs([
    'Non-serializable values were found in the navigation state',
  ]);
}

export default function RootLayout() {
  console.log('[APP_INIT] 🚀 Starting PetFood Scanner app...');
  useFrameworkReady();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    console.log('[APP_INIT] Setting up auth state listener...');
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log(`[AUTH] Auth state changed: ${event}`);
      if (event === 'SIGNED_OUT') {
        console.log('[AUTH] User signed out, redirecting to login...');
        router.replace('/auth/login');
      } else if (event === 'SIGNED_IN') {
        console.log('[AUTH] ✅ User signed in:', session?.user?.id);
      }
    });

    return () => {
      console.log('[APP_INIT] Cleaning up auth listener');
      subscription.unsubscribe();
    };
  }, []);

  return (
    <LanguageProvider>
      <PetProfileProvider>
        <FavoritesProvider>
          <Stack screenOptions={{ headerShown: false }}>
  <Stack.Screen name="index" />
  <Stack.Screen name="auth/login" />
  <Stack.Screen name="auth/signup" />
  <Stack.Screen name="auth/pet-onboarding" />
  <Stack.Screen name="legal/consent" />
  <Stack.Screen name="legal/privacy-policy" />
  <Stack.Screen name="legal/terms-of-service" />
  <Stack.Screen name="(tabs)" />
  <Stack.Screen name="product-result" />
  <Stack.Screen name="product-submission" />
  <Stack.Screen name="pet-advisor" />
  <Stack.Screen name="ai-report" />
  <Stack.Screen name="health-calendar" />
  <Stack.Screen name="food-comparison" />
  <Stack.Screen name="top-foods" />
  <Stack.Screen name="subscription-settings" />
  <Stack.Screen name="recipe-ideas" />
  <Stack.Screen name="pet-food-recommendations" />
  <Stack.Screen name="pet-questions" />
  <Stack.Screen name="shelters-donations" />
  <Stack.Screen name="veterinarios-cerca" />
  <Stack.Screen name="peluquerias-cerca" />
  <Stack.Screen name="call-cat" />
  <Stack.Screen name="favorite-recipes" />
  <Stack.Screen name="+not-found" />
</Stack>
          <StatusBar style="auto" />
        </FavoritesProvider>
      </PetProfileProvider>
    </LanguageProvider>
  );
}
