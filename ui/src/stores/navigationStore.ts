import { create } from "zustand";
import type { TabId } from "@/types/tab";

interface NavigationStore {
  clickedTab: TabId;
  areTabsEnabled: boolean;
  clickedFile: string | undefined;
  setClickedTab: (clickedTab: TabId) => void;
  setTabsEnabled: (enabled: boolean) => void;
  setClickedFile: (fileId: string) => void;
}

export const useNavigationStore = create<NavigationStore>((set) => ({
  clickedTab: "upload",
  areTabsEnabled: false,
  clickedFile: undefined,
  setTabsEnabled: (enabled) => set({ areTabsEnabled: enabled }),
  setClickedTab: (selectedTab) => set({ clickedTab: selectedTab }),
  setClickedFile: (fileId) => set({ clickedFile: fileId }),
}));
