import { useNavigationStore } from "@/stores/navigationStore";
import FileUploaderTab from "@/tabs/FileUploaderTab";
import FileManagerTab from "@/tabs/FileManagerTab";
import FileSideBar from "@/components/FileSideBar/FileSideBar";
import { useFileStore } from "@/stores/fileStore";
import { type TabId, FILE_UPLOAD, FILE_MANAGER } from "@/types/tab";
import { useEffect, type ComponentType } from "react";

const tabs: Record<TabId, ComponentType> = {
  [FILE_UPLOAD]: FileUploaderTab,
  [FILE_MANAGER]: FileManagerTab,
};

function Page() {
  const clickedTab = useNavigationStore((state) => state.clickedTab);
  const setClickedTab = useNavigationStore((state) => state.setClickedTab);
  const files = useFileStore((state) => state.files);
  const ActiveTab = tabs[clickedTab];

  useEffect(() => {
    if (files.length === 0) setClickedTab(FILE_UPLOAD);
  }, [files, setClickedTab]);

  return (
    <section className="h-full flex flex-row overflow-hidden">
      {files.length !== 0 && <FileSideBar files={files} />}
      <ActiveTab />
    </section>
  );
}

export default Page;
