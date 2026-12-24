import FileUploader from "@/components/FileUploader/FileUploader";
import FileManager from "@/components/FileManager/FileManager";
import { useFileStore } from "@/stores/fileStore";
import AnalysisButton from "@/components/Buttons/AnalysisButton/AnalysisButton";

function UploadTab() {
  const files = useFileStore((state) => state.files);

  return (
    <section className={`h-full p-10 flex flex-col justify-center`}>
      <FileUploader />
      {files.length !== 0 && (
        <>
          <FileManager files={files} />
          <div>
            <AnalysisButton />
          </div>
        </>
      )}
    </section>
  );
}

export default UploadTab;
