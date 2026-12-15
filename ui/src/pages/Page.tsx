import { useState } from "react";
import PanelChip from "@/components/PanelChip/PanelChip";
import UploadPanel from "@/panels/UploadPanel";
import SummaryPanel from "@/panels/SummaryPanel";
import TagsPanel from "@/panels/TagsPanel";
import AnalysisPanel from "@/panels/AnalysisPanel";
import GraphPanel from "@/panels/GarphPanel";
import type { PanelId } from "@/types/panels";

function Page() {
  const [panel, setPanel] = useState<PanelId>("upload");

  return (
    <section className="h-full">
      <PanelChip activePanel={panel} onPanelSelect={setPanel} />

      {panel === "upload" && <UploadPanel />}
      {panel === "summary" && <SummaryPanel />}
      {panel === "tags" && <TagsPanel />}
      {panel === "analysis" && <AnalysisPanel />}
      {panel === "graph" && <GraphPanel />}
    </section>
  );
}

export default Page;
