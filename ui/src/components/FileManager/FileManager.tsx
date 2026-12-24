import type { StoredFile } from "@/types/file";
import UploadedFile from "@/components/UploadedFile/UploadedFile";
import { formatFileSize } from "@/utils/utils";

interface FileManagerProps {
  files: StoredFile[];
}

function FileManager({ files }: FileManagerProps) {
  return (
    <div className="flex flex-col gap-3 w-full my-10 h-3/7">
      <p className="font-sans text-muted-foreground text-xs">File manager</p>
      <div className="flex flex-col gap-3">
        {files.map((file) => (
          <UploadedFile
            key={file.id}
            id={file.id}
            name={file.file.name}
            size={formatFileSize(file.file.size)}
          />
        ))}
      </div>
    </div>
  );
}

export default FileManager;
