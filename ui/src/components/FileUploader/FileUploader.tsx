import { useState } from "react";
import { IconFilePlus } from "@tabler/icons-react";
import UploadButton from "@/components/Buttons/UploadButton/UploadButton";
import { useFileStore } from "@/stores/fileStore";
import { ACCEPTED } from "@/types/file";

function FileUploader() {
  const [isDragging, setIsDragging] = useState(false);
  const [wrongExtension, setWrongExtension] = useState<boolean>(false);
  const add = useFileStore((state) => state.add);
  const files = useFileStore((state) => state.files);

  function handleOnDragLeave(event: React.DragEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node))
      setIsDragging(false);
  }

  function addFiles(files: FileList) {
    setWrongExtension(false);

    Array.from(files).forEach((file) => {
      const accepted = ACCEPTED.some((ext) =>
        file.name.toLowerCase().endsWith(ext),
      );

      if (accepted) {
        add({ id: crypto.randomUUID(), file });
      } else {
        setWrongExtension(true);
      }
    });
  }

  function handleOnDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  }

  return (
    <div
      className={`w-full ${files.length !== 0 ? "h-2/7" : "h-4/7"}`}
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
            <UploadButton onFileUpload={addFiles} />
          </>
        )}
        <p className="text-xs text-muted-foreground uppercase">
          pdf, docx, txt
        </p>
        {wrongExtension && (
          <p className="text-destructive text-xs first-letter:uppercase">
            some file where not accepted because of wrong extension
          </p>
        )}
      </div>
    </div>
  );
}

export default FileUploader;
