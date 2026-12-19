import { IconCloudUpload } from "@tabler/icons-react";
import DefaultButton from "@/components/Buttons/DefaultButton/DefaultButton";

function UploadTab() {
  return (
    <section className="h-full flex justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-3.5">
        <IconCloudUpload className="size-16" stroke={1.5} />
        <p className="font-semibold font-manrope text-2xl">
          Drag and Drop files
        </p>
        <p>or</p>
        <DefaultButton
          label="browse files"
          onButtonClick={() => console.log("click")}
        />
      </div>
    </section>
  );
}

export default UploadTab;
