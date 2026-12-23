import { create } from "zustand";

interface NavigationStore {
  activeTab: string;
  setActiveTab: (clickedTab: string) => void;
}

export const useNavigationStore = create<NavigationStore>((set) => ({
  activeTab: "upload",
  setActiveTab: (clickedTab) => set({ activeTab: clickedTab }),
}));
