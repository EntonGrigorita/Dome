import { create } from "zustand";
import { FILE_UPLOAD, type TabId } from "@/types/tab";

interface NavigationStore {
  clickedTab: TabId;
  clickedFile: string;
  areTabsEnabled: boolean;
  setClickedTab: (clickedTab: TabId) => void;
  setClickedFile: (fileId: string) => void;
  setTabsEnabled: (enabled: boolean) => void;
}

export const useNavigationStore = create<NavigationStore>((set) => ({
  clickedTab: FILE_UPLOAD,
  clickedFile: "all",
  areTabsEnabled: false,
  setClickedTab: (selectedTab) => set({ clickedTab: selectedTab }),
  setClickedFile: (fileId) => set({ clickedFile: fileId }),
  setTabsEnabled: (enabled) => set({ areTabsEnabled: enabled }),
}));
