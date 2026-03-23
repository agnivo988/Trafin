import * as SecureStore from "expo-secure-store";
import { create } from "zustand";

import { demoUser } from "@/utils/constants";
import { PlanType, User } from "@/utils/types";

interface UserState {
  user: User | null;
  token: string | null;
  hydrated: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => Promise<void>;
  setPlan: (planType: PlanType) => void;
  hydrate: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: demoUser,
  token: null,
  hydrated: false,
  setUser: (user) => set({ user }),
  setToken: async (token) => {
    if (token) {
      await SecureStore.setItemAsync("auth_token", token);
    } else {
      await SecureStore.deleteItemAsync("auth_token");
    }

    set({ token });
  },
  setPlan: (planType) =>
    set((state) => ({
      user: state.user ? { ...state.user, planType } : state.user
    })),
  hydrate: async () => {
    const token = await SecureStore.getItemAsync("auth_token");
    set({ token, user: get().user ?? demoUser, hydrated: true });
  },
  logout: async () => {
    await SecureStore.deleteItemAsync("auth_token");
    set({ user: null, token: null });
  }
}));

export const selectUser = (state: UserState) => state.user;
export const selectPlan = (state: UserState) => state.user?.planType ?? "free";
