import Chip from "./Chip";
import type { PanelId } from "@/types/panels";

interface PanelChipProps {
  panel: string;
  onPanelSelect: (panel: PanelId) => void;
}

function PanelChip({ panel, onPanelSelect }: PanelChipProps) {
  return (
    <>
      <nav className="z-10 shadow-[0_2px_7px_0_rgb(0_0_0/0.18)] flex absolute top-25 left-1/2 -translate-x-1/2 rounded-full">
        <Chip
          title={"upload"}
          onClick={() => onPanelSelect("upload")}
          isActive={panel === "upload"}
        />
        <Chip
          title={"summary"}
          onClick={() => onPanelSelect("summary")}
          isActive={panel === "summary"}
        />
        <Chip
          title={"tags"}
          onClick={() => onPanelSelect("tags")}
          isActive={panel === "tags"}
        />
        <Chip
          title={"analysis"}
          onClick={() => onPanelSelect("analysis")}
          isActive={panel === "analysis"}
        />
        <Chip
          title={"graph"}
          onClick={() => onPanelSelect("graph")}
          isActive={panel === "graph"}
        />
      </nav>
    </>
  );
}

export default PanelChip;
