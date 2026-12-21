import { useState } from "react";
import { IconFilePlus } from "@tabler/icons-react";
import UploadButton from "@/components/Buttons/UploadButton/UploadButton";

function FileSelector() {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div
      className="w-full h-4/7"
      onDragEnter={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node))
          setIsDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
      }}
    >
      <div
        className={`w-full h-full flex flex-col justify-center items-center border border-dashed rounded-2xl gap-3 transition-colors
          ${isDragging ? "border-icon bg-muted" : "border-border"}`}
      >
        <IconFilePlus className="size-14 text-foreground" stroke={1.5} />
        <p className="text-foreground font-manrope font-semibold text-xl">
          {isDragging ? "Release to add" : "Drag and Drop files"}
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

export default FileSelector;
