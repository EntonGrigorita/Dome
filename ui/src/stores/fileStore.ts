import { create } from "zustand";
import type { StoredFile } from "@/types/file";
import { ACCEPTED } from "@/types/file";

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

export function addFiles(files: FileList) {
  const { add } = useFileStore.getState();

  Array.from(files).forEach((file) => {
    const accepted = ACCEPTED.some((ext) =>
      file.name.toLowerCase().endsWith(ext),
    );

    if (accepted) {
      add({ id: crypto.randomUUID(), file: file, status: "idle" });
    }
  });
}
