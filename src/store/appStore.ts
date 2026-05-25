import { create } from 'zustand';

interface AppState {
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
}

export const useAppStore = create<AppState>(set => ({
  isOffline: false,
  setIsOffline: isOffline => set({ isOffline }),
}));
