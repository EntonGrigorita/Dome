import { IconFileText } from "@tabler/icons-react";
import { type StatusId, IDLE, LOADING, PROCESSED, ERROR } from "@/types/file";
import { FILE_MANAGER, SUMMARY } from "@/types/tab";
import type { Icon } from "@tabler/icons-react";
import { IconLoaderQuarter, IconCheck, IconX } from "@tabler/icons-react";
import { useNavigationStore } from "@/stores/navigationStore";

interface FileItemProps {
  id: string;
  name: string;
  status: StatusId;
}

interface iconStyle {
  icon: Icon;
  style?: string;
}

const statusIcon: Record<StatusId, iconStyle> = {
  [IDLE]: { icon: IconFileText },
  [LOADING]: { icon: IconLoaderQuarter, style: "animate-spin" },
  [PROCESSED]: { icon: IconCheck, style: "text-success" },
  [ERROR]: { icon: IconX, style: "text-destructive" },
};

function FileItem({ id, name, status }: FileItemProps) {
  const { icon: StatusIcon, style } = statusIcon[status];
  const clickedFile = useNavigationStore((state) => state.clickedFile);
  const setClickedFile = useNavigationStore((state) => state.setClickedFile);
  const clickedTab = useNavigationStore((state) => state.clickedTab);
  const areTabsEnabled = useNavigationStore((state) => state.areTabsEnabled);
  const setClickedTab = useNavigationStore((state) => state.setClickedTab);

  function handleOnClick() {
    if (clickedTab === FILE_MANAGER && areTabsEnabled) {
      setClickedFile(id);
      setClickedTab(SUMMARY);
    }
  }

  return (
    <div
      className={`flex flex-row gap-4 p-2 items-center rounded-md hover:bg-muted hover:cursor-pointer 
        ${clickedFile === id ? "bg-muted" : ""}`}
      onClick={handleOnClick}
    >
      <StatusIcon className={`size-4 ${style}`} />
      <p className="flex-1 text-xs lowercase truncate font-manrope">{name}</p>
    </div>
  );
}

export default FileItem;
