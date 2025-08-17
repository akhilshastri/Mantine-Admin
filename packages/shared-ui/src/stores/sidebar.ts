import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

interface SidebarState {
  opened: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
}

export const useSidebarStore = create<SidebarState>()(
  subscribeWithSelector((set) => ({
    opened: false,
    toggle: () => set((state) => ({ opened: !state.opened })),
    open: () => set({ opened: true }),
    close: () => set({ opened: false }),
  }))
);
