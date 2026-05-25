import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { ThemeMode } from '../constants/theme';

interface ThemeState {
  mode: ThemeMode;
  toggleTheme: () => void;
  setMode: (mode: ThemeMode) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    set => ({
      mode: 'dark',
      toggleTheme: () =>
        set(state => ({ mode: state.mode === 'dark' ? 'light' : 'dark' })),
      setMode: mode => set({ mode }),
    }),
    {
      name: 'metal-tracker-theme',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
