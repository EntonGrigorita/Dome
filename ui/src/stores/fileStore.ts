import { create } from "zustand";
import type { StoredFile } from "@/types/file";

interface FileStore {
  files: StoredFile[];
  add: (newFile: StoredFile) => void;
  remove: (id: string) => void;
  clear: () => void;
}

export const useFileStore = create<FileStore>((set) => ({
  files: [],
  add: (newFile) =>
    set((state) => ({
      files: [...state.files, newFile],
    })),

  remove: (id) =>
    set((state) => ({
      files: state.files.filter((file) => file.id !== id),
    })),

  clear: () => set({ files: [] }),
}));
