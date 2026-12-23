import type { StoredFile } from "@/types/file";

interface FileManagerProps {
  files: StoredFile[];
}

function FileManager({ files }: FileManagerProps) {
  return (
    <div className="w-full my-10 h-3/7">
      <p className="font-manrope text-muted-foreground text-sm">File manager</p>
      {files.map((file) => (
        <p key={file.id}>{file.file.name}</p>
      ))}
    </div>
  );
}

export default FileManager;
