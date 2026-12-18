import { create } from "zustand";

interface navigationStore {
  activeTab: string;
  setActiveTab: (activeTab: string) => void;
}

export const useNavigationStore = create<navigationStore>((set) => ({
  activeTab: "upload",
  setActiveTab: (activeTab) => set({ activeTab }),
}));
