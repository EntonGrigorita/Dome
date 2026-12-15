export const panels = [
  "upload",
  "summary",
  "tags",
  "analysis",
  "graph",
] as const;
export type PanelId = (typeof panels)[number];
