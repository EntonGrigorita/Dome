import { useState } from "react";
import Chip from "./Chip";
import UploadPanel from "@/panels/UploadPanel";

type PanelId = "upload" | "summary" | "tags" | "analysis" | "graph";

function PanelChip() {
  const [panel, setPanel] = useState<PanelId>("upload");

  return (
    <>
      <nav className="z-10 shadow-[0_2px_7px_0_rgb(0_0_0/0.18)] flex absolute top-25 left-1/2 -translate-x-1/2 rounded-full">
        <Chip
          title={"upload"}
          onClick={() => setPanel("upload")}
          isActive={panel === "upload"}
        />
        <Chip
          title={"summary"}
          onClick={() => setPanel("summary")}
          isActive={panel === "summary"}
        />
        <Chip
          title={"tags"}
          onClick={() => setPanel("tags")}
          isActive={panel === "tags"}
        />
        <Chip
          title={"analysis"}
          onClick={() => setPanel("analysis")}
          isActive={panel === "analysis"}
        />
        <Chip
          title={"graph"}
          onClick={() => setPanel("graph")}
          isActive={panel === "graph"}
        />
      </nav>

      {panel === "upload" && <UploadPanel />}
    </>
  );
}

export default PanelChip;
