import { IconFiles } from "@tabler/icons-react";
import type { StoredFile } from "@/types/file";
import FileItem from "./FileItem";
import AddDocumentButton from "../Buttons/AddDocumentsButton";

interface FileSideBarProps {
  files: StoredFile[];
}

function FileSideBar({ files }: FileSideBarProps) {
  return (
    <div className="flex flex-col h-full w-auto max-w-72 p-5 gap-4 border-r border-r-border">
      <AddDocumentButton />
      <div className="flex flex-row gap-4 items-center p-2 rounded-md hover:cursor-pointer hover:bg-muted">
        <IconFiles className="size-4" />
        <p className="text-foreground text-xs font-manrope">All files</p>
      </div>
      <span className="border-b border-b-border"></span>
      <div className="flex flex-col gap-0.5 overflow-y-auto overscroll-contain">
        {files.map((file) => (
          <FileItem
            key={file.id}
            id={file.id}
            name={file.file.name}
            status={file.status}
          />
        ))}
      </div>
    </div>
  );
}

export default FileSideBar;
