import { create } from "zustand";
import { type TabId } from "@/types/tab";

interface NavigationStore {
  clickedTab: TabId;
  areTabsEnabled: boolean;
  setTabsEnabled: (enabled: boolean) => void;
  setClickedTab: (clickedTab: TabId) => void;
}

export const useNavigationStore = create<NavigationStore>((set) => ({
  clickedTab: "upload",
  areTabsEnabled: false,
  setTabsEnabled: (enabled) => set({ areTabsEnabled: enabled }),
  setClickedTab: (selectedTab) => set({ clickedTab: selectedTab }),
}));
