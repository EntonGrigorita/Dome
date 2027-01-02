import FileItem from "@/components/FileManager/FileItem";
import AnalysisButton from "@/components/Buttons/AnalysisButton";
import { formatFileSize } from "@/utils/utils";
import { useFileStore } from "@/stores/fileStore";

function FileManagerTab() {
  const files = useFileStore((state) => state.files);

  return (
    <div className="flex flex-col gap-3 w-full h-full p-5">
      <p className="font-medium text-muted-foreground text-xs">File manager</p>
      <div className="flex flex-col gap-3">
        {files.map((file) => (
          <FileItem
            key={file.id}
            id={file.id}
            name={file.file.name}
            size={formatFileSize(file.file.size)}
          />
        ))}
      </div>
      <div>
        <AnalysisButton />
      </div>
    </div>
  );
}

export default FileManagerTab;
