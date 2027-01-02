import type { StoredFile } from "@/types/file";
import FileItem from "./FileItem";
import AddDocumentButton from "../Buttons/AddDocumentsButton";
import AllFilesButton from "../Buttons/AllFilesButton";

interface FileSideBarProps {
  files: StoredFile[];
}

function FileSideBar({ files }: FileSideBarProps) {
  return (
    <div className="flex flex-col h-full w-auto max-w-72 p-5 gap-4 border-r border-r-border">
      <AddDocumentButton />
      <AllFilesButton />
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
