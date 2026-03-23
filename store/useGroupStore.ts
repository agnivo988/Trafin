import { create } from "zustand";

import { demoGroups } from "@/utils/constants";
import { Group } from "@/utils/types";

interface GroupState {
  groups: Group[];
  setGroups: (groups: Group[]) => void;
  createGroup: (group: Group) => void;
  updateBalances: (groupId: string, balances: Record<string, number>) => void;
}

export const useGroupStore = create<GroupState>((set) => ({
  groups: demoGroups,
  setGroups: (groups) => set({ groups }),
  createGroup: (group) => set((state) => ({ groups: [group, ...state.groups] })),
  updateBalances: (groupId, balances) =>
    set((state) => ({
      groups: state.groups.map((group) => (group.id === groupId ? { ...group, balances } : group))
    }))
}));

export const selectGroups = (state: GroupState) => state.groups;
