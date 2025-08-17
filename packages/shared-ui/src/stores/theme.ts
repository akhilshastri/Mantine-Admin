import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';

interface ThemeState {
  colorScheme: 'light' | 'dark';
  direction: 'ltr' | 'rtl';
  toggleColorScheme: () => void;
  setColorScheme: (scheme: 'light' | 'dark') => void;
  toggleDirection: () => void;
  setDirection: (direction: 'ltr' | 'rtl') => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    subscribeWithSelector((set) => ({
      colorScheme: 'light',
      direction: 'ltr',
      toggleColorScheme: () =>
        set((state) => ({
          colorScheme: state.colorScheme === 'light' ? 'dark' : 'light',
        })),
      setColorScheme: (scheme) => set({ colorScheme: scheme }),
      toggleDirection: () =>
        set((state) => ({
          direction: state.direction === 'ltr' ? 'rtl' : 'ltr',
        })),
      setDirection: (direction) => set({ direction }),
    })),
    {
      name: 'theme-storage',
    }
  )
);
