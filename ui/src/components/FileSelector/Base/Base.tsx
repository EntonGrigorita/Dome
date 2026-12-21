import { IconFilePlus } from "@tabler/icons-react";
import UploadButton from "@/components/Buttons/UploadButton/UploadButton";

function Base() {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center border border-dashed border-border rounded-2xl gap-3">
      <IconFilePlus className="size-14 text-foreground" stroke={1.5} />
      <p className="text-foreground font-manrope font-semibold text-xl">
        Drag and Drop files
      </p>
      <p className="text-sm text-muted-foreground">or</p>
      <UploadButton />
      <p className="text-xs text-muted-foreground uppercase">pdf, docx, txt</p>
    </div>
  );
}

export default Base;
