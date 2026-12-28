import { useNavigationStore } from "@/stores/navigationStore";
import UploadTab from "@/tabs/UploadTab";
import FileSideBar from "@/components/FileSideBar/FileSideBar";
import { useFileStore } from "@/stores/fileStore";
import { type ComponentType } from "react";
import type { TabId } from "@/types/tab";

const pages: Record<TabId, ComponentType> = {
  upload: UploadTab,
};

function Page() {
  const clickedTab = useNavigationStore((state) => state.clickedTab);
  const files = useFileStore((state) => state.files);
  const ActivePage = pages[clickedTab];

  return (
    <section className="h-full flex flex-row overflow-hidden">
      {files.length !== 0 && <FileSideBar files={files} />}
      <ActivePage />
    </section>
  );
}

export default Page;
