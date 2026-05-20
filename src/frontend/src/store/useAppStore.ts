import { create } from "zustand";
import type { AppUserRole } from "../types";

interface AppState {
  sidebarOpen: boolean;
  searchOpen: boolean;
  currentUserRole: AppUserRole;

  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setSearchOpen: (open: boolean) => void;
  toggleSearch: () => void;
  setCurrentUserRole: (role: AppUserRole) => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: false,
  searchOpen: false,
  currentUserRole: "guest",

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSearchOpen: (open) => set({ searchOpen: open }),
  toggleSearch: () => set((s) => ({ searchOpen: !s.searchOpen })),
  setCurrentUserRole: (role) => set({ currentUserRole: role }),
}));
