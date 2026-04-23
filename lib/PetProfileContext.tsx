import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from './supabaseClient';

interface PetProfile {
  id?: string;
  user_id: string;
  pet_name: string;
  pet_type: string;
  breed: string | null;
  age_years: number;
  additional_info: string | null;
  location: string | null;
  postal_code: string | null;
  photo_url: string | null;
  onboarding_completed: boolean;
}

interface PetProfileContextType {
  petProfile: PetProfile | null;
  loading: boolean;
  refreshPetProfile: () => Promise<PetProfile | null>;
  setPetProfileImmediate: (profile: PetProfile | null) => void;
}

const PetProfileContext = createContext<PetProfileContextType>({
  petProfile: null,
  loading: true,
  refreshPetProfile: async () => null,
  setPetProfileImmediate: () => {},
});

export const usePetProfile = () => useContext(PetProfileContext);

export const PetProfileProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [petProfile, setPetProfile] = useState<PetProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadPetProfile = async (): Promise<PetProfile | null> => {
    console.log('[PET_PROFILE] loading started');

    const timeoutId = setTimeout(() => {
      console.warn('[PET_PROFILE] ⚠️ timeout reached (10s), forcing loading=false');
      setLoading(false);
      console.log('[PET_PROFILE] finished with state=timeout');
    }, 10000);

    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();

      if (sessionError) {
        console.error('[PET_PROFILE] ❌ session error:', sessionError.message);
        setPetProfile(null);
        clearTimeout(timeoutId);
        setLoading(false);
        console.log('[PET_PROFILE] finished with state=error');
        return null;
      }

      const user = session?.user ?? null;

      if (!user) {
        console.log('[PET_PROFILE] ⚠️ no authenticated session');
        setPetProfile(null);
        clearTimeout(timeoutId);
        setLoading(false);
        console.log('[PET_PROFILE] finished with state=empty');
        return null;
      }

      console.log('[PET_PROFILE] auth user loaded:', user.id);

      const { data, error } = await supabase
        .from('pet_profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        if (error.code === 'PGRST205') {
          console.warn('[PET_PROFILE] ⚠️ pet_profiles table not found (PGRST205)');
        } else {
          console.error('[PET_PROFILE] ❌ supabase error:', {
            code: error.code,
            message: error.message,
          });
        }

        setPetProfile(null);
        clearTimeout(timeoutId);
        setLoading(false);
        console.log('[PET_PROFILE] finished with state=error');
        return null;
      }

      if (data) {
        console.log('[PET_PROFILE] ✅ pet profile loaded:', data.pet_name);
        setPetProfile(data);
        clearTimeout(timeoutId);
        setLoading(false);
        console.log('[PET_PROFILE] finished with state=loaded');
        return data;
      } else {
        console.log('[PET_PROFILE] ⚠️ pet_profiles row missing (user has no pet profile)');
        setPetProfile(null);
        clearTimeout(timeoutId);
        setLoading(false);
        console.log('[PET_PROFILE] finished with state=empty');
        return null;
      }
    } catch (error) {
      console.error('[PET_PROFILE] ❌ unexpected exception:', error);
      setPetProfile(null);
      clearTimeout(timeoutId);
      setLoading(false);
      console.log('[PET_PROFILE] finished with state=error');
      return null;
    }
  };

  useEffect(() => {
    loadPetProfile();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      console.log(`[PET_PROFILE] auth state changed: ${event}`);

      if (event === 'SIGNED_IN') {
        setLoading(true);
        loadPetProfile();
      } else if (event === 'SIGNED_OUT') {
        setPetProfile(null);
        setLoading(false);
        console.log('[PET_PROFILE] cleared profile (signed out)');
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const refreshPetProfile = async () => {
    console.log('[PET_PROFILE] 🔄 refresh requested');
    setLoading(true);
    const profile = await loadPetProfile();
    console.log('[PET_PROFILE] ✅ refresh completed');
    return profile;
  };

  const setPetProfileImmediate = (profile: PetProfile | null) => {
    console.log('[PET_PROFILE] ⚡ immediate set:', profile?.pet_name || 'null');
    setPetProfile(profile);
    setLoading(false);
  };

  return (
    <PetProfileContext.Provider
      value={{ petProfile, loading, refreshPetProfile, setPetProfileImmediate }}
    >
      {children}
    </PetProfileContext.Provider>
  );
};