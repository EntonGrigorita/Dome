import FileUploader from "@/components/FileUploader/FileUploader";
import FileManager from "@/components/FileManager/FileManager";
import { useFileStore } from "@/stores/fileStore";

function UploadTab() {
  const files = useFileStore((state) => state.files);

  return (
    <section
      className={`h-full p-10 flex flex-col ${files.length !== 0 ? "justify-start" : "justify-center"} items-center`}
    >
      <FileUploader />
      {files.length !== 0 && <FileManager files={files} />}
    </section>
  );
}

export default UploadTab;
