import { useNavigationStore } from "@/stores/navigationStore";
import UploadTab from "@/tabs/UploadTab";
import SummaryTab from "@/tabs/SummaryTab";
import TagsTab from "@/tabs/TagsTab";
import AnalysisTab from "@/tabs/AnalysisTab";
import GraphTab from "@/tabs/GraphTab";

function Page() {
  const activeTab = useNavigationStore((state) => state.activeTab);

  return (
    <>
      {activeTab === "upload" && <UploadTab />}
      {activeTab === "summary" && <SummaryTab />}
      {activeTab === "tags" && <TagsTab />}
      {activeTab === "analysis" && <AnalysisTab />}
      {activeTab === "graph" && <GraphTab />}
    </>
  );
}

export default Page;
