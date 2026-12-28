export const ACCEPTED = [".pdf", ".docx", ".txt"];
export type StatusId = "idle" | "loading" | "processed" | "error";

export interface StoredFile {
  id: string;
  file: File;
  status: StatusId;
}
