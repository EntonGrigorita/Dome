import { IconFileText } from "@tabler/icons-react";
import type { StatusId } from "@/types/file";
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
  idle: { icon: IconFileText },
  loading: { icon: IconLoaderQuarter, style: "animate-spin" },
  processed: { icon: IconCheck, style: "text-success" },
  error: { icon: IconX, style: "text-destructive" },
};

function FileItem({ id, name, status }: FileItemProps) {
  const { icon: StatusIcon, style } = statusIcon[status];
  const clickedFile = useNavigationStore((state) => state.clickedFile);
  const setClickedFile = useNavigationStore((state) => state.setClickedFile);

  return (
    <div
      className={`flex flex-row gap-4 p-2 items-center rounded-md hover:bg-muted hover:cursor-pointer 
        ${clickedFile === id ? "bg-muted" : ""}`}
      onClick={() => setClickedFile(id)}
    >
      <StatusIcon className={`size-4 ${style}`} />
      <p className="flex-1 text-xs lowercase truncate font-manrope">{name}</p>
    </div>
  );
}

export default FileItem;
