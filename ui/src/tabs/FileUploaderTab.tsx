import { useState } from "react";
import { IconFilePlus } from "@tabler/icons-react";
import UploadButton from "@/components/Buttons/UploadButton";
import { useFileStore, addFiles } from "@/stores/fileStore";
import { useNavigationStore } from "@/stores/navigationStore";
import { FILE_MANAGER } from "@/types/tab";

function FileUploaderTab() {
  const [isDragging, setIsDragging] = useState(false);
  const files = useFileStore((state) => state.files);
  const setClickedTab = useNavigationStore((state) => state.setClickedTab);

  function handleOnDragLeave(event: React.DragEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node))
      setIsDragging(false);
  }

  function handleOnDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
    setClickedTab(FILE_MANAGER);
  }

  return (
    <div
      className="w-full h-full p-10"
      onDragEnter={() => setIsDragging(true)}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => handleOnDragLeave(event)}
      onDrop={(event) => handleOnDrop(event)}
    >
      <div
        className={`w-full h-full flex flex-col justify-center items-center border border-dashed rounded-2xl gap-3 transition-colors
          ${isDragging ? "border-icon bg-muted" : "border-border"}`}
      >
        {files.length === 0 && (
          <IconFilePlus className="size-14 text-foreground" stroke={1.5} />
        )}

        <p className="text-foreground font-manrope font-semibold text-xl">
          {isDragging
            ? "Release to add"
            : files.length !== 0
              ? "Drop other files"
              : "Drag and Drop files"}
        </p>
        {!isDragging && (
          <>
            <p className="text-sm text-muted-foreground">or</p>
            <UploadButton />
          </>
        )}
        <p className="text-xs text-muted-foreground uppercase">
          pdf, docx, txt
        </p>
      </div>
    </div>
  );
}

export default FileUploaderTab;
