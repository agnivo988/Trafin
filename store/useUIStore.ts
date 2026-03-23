import { create } from "zustand";

interface UIState {
  isLoading: boolean;
  activeModal: string | null;
  notification: string | null;
  setLoading: (isLoading: boolean) => void;
  showModal: (modal: string | null) => void;
  pushNotification: (notification: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  activeModal: null,
  notification: null,
  setLoading: (isLoading) => set({ isLoading }),
  showModal: (activeModal) => set({ activeModal }),
  pushNotification: (notification) => set({ notification })
}));

export const selectUILoading = (state: UIState) => state.isLoading;
