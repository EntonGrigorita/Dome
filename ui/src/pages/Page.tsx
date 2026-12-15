import { useState } from "react";
import PanelChip from "@/components/PanelChip/PanelChip";
import UploadPanel from "@/panels/UploadPanel";
import type { PanelId } from "@/types/panels";

function Page() {
  const [panel, setPanel] = useState<PanelId>("upload");

  return (
    <section className="h-full">
      <PanelChip activePanel={panel} onPanelSelect={setPanel} />

      {panel === "upload" && <UploadPanel />}
    </section>
  );
}

export default Page;
