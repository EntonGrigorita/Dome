import Chip from "./Chip";
import type { PanelId } from "@/types/panels";
import { panels } from "@/types/panels";

interface PanelChipProps {
  activePanel: string;
  onPanelSelect: (panel: PanelId) => void;
}

function PanelChip({ activePanel, onPanelSelect }: PanelChipProps) {
  return (
    <>
      <nav className="z-10 shadow-[0_2px_7px_0_rgb(0_0_0/0.18)] flex absolute top-25 left-1/2 -translate-x-1/2 rounded-full">
        {panels.map((panel) => (
          <Chip
            title={panel}
            onClick={() => onPanelSelect(panel)}
            isActive={activePanel === panel}
          />
        ))}
      </nav>
    </>
  );
}

export default PanelChip;
