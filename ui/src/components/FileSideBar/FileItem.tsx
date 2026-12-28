import { IconFileText } from "@tabler/icons-react";
import type { StatusId } from "@/types/file";
import type { Icon } from "@tabler/icons-react";
import { IconLoaderQuarter, IconCheck, IconX } from "@tabler/icons-react";

interface FileItem {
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

function FileItem({ name, status }: FileItem) {
  const { icon: StatusIcon, style } = statusIcon[status];

  return (
    <div className="flex flex-row gap-4 p-2 items-center rounded-md hover:bg-muted hover:cursor-pointer">
      <StatusIcon className={`size-4 ${style}`} />
      <p className="flex-1 text-xs lowercase truncate font-manrope">{name}</p>
    </div>
  );
}

export default FileItem;
