export const ACCEPTED = [".pdf", ".docx", ".txt"];

export const IDLE = "idle";
export const LOADING = "loading";
export const PROCESSED = "processed";
export const ERROR = "error";

export type StatusId =
  | typeof IDLE
  | typeof LOADING
  | typeof PROCESSED
  | typeof ERROR;

export interface StoredFile {
  id: string;
  file: File;
  status: StatusId;
}
