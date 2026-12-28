import FileUploader from "@/components/FileUploader/FileUploader";
import FileManager from "@/components/FileManager/FileManager";
import { useFileStore } from "@/stores/fileStore";

function UploadTab() {
  const files = useFileStore((state) => state.files);

  return (
    <div className="flex flex-1 justify-center items-center overflow-y-auto overscroll-contain">
      {files.length !== 0 ? <FileManager files={files} /> : <FileUploader />}
    </div>
  );
}

export default UploadTab;
