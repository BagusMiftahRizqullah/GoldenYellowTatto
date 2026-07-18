import { create } from "zustand";

interface UIState {
  isSocialMediaModalOpen: boolean;
  openSocialMediaModal: () => void;
  closeSocialMediaModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSocialMediaModalOpen: false,
  openSocialMediaModal: () => set({ isSocialMediaModalOpen: true }),
  closeSocialMediaModal: () => set({ isSocialMediaModalOpen: false }),
}));