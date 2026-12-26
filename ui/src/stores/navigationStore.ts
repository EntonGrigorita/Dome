import { create } from "zustand";

interface NavigationStore {
  activeTab: string;
  areTabsEnabled: boolean;
  setTabsEnabled: (enabled: boolean) => void;
  setActiveTab: (clickedTab: string) => void;
}

export const useNavigationStore = create<NavigationStore>((set) => ({
  activeTab: "upload",
  areTabsEnabled: false,
  setTabsEnabled: (enabled) => set({ areTabsEnabled: enabled }),
  setActiveTab: (clickedTab) => set({ activeTab: clickedTab }),
}));
