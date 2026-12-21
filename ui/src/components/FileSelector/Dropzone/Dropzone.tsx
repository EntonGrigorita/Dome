import { IconFilePlus } from "@tabler/icons-react";

function Dropzone() {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center border border-dashed border-icon bg-muted rounded-2xl gap-3">
      <IconFilePlus className="size-14 text-foreground" stroke={1.5} />
      <p className="text-foreground font-manrope font-semibold text-xl">
        Release to add
      </p>
      <p className="text-xs text-muted-foreground uppercase">pdf, docx, txt</p>
    </div>
  );
}

export default Dropzone;
