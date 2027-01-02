export const FILE_UPLOAD = "fileUpload";
export const FILE_MANAGER = "fileManager";
export const SETTINGS = "settings";
export const SUMMARY = "summary";
export const TAGS = "tags";
export const ANALYSIS = "analysis";
export const GRAPH = "graph";

export type TabId =
  | typeof FILE_UPLOAD
  | typeof FILE_MANAGER
  | typeof SETTINGS
  | typeof SUMMARY
  | typeof TAGS
  | typeof ANALYSIS
  | typeof GRAPH;
