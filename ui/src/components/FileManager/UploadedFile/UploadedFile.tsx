import {
  IconFileTypePdf,
  IconFileTypeDocx,
  IconFileTypeTxt,
  IconFile,
  IconX,
} from "@tabler/icons-react";
import { useFileStore } from "@/stores/fileStore";

interface UploadedFileProps {
  id: string;
  name: string;
  size: string;
}

function UploadedFile({ id, name, size }: UploadedFileProps) {
  const remove = useFileStore((state) => state.remove);

  return (
    <div className="flex items-center justify-between p-3 border-border/25 border rounded-xl">
      <div className="flex justify-center items-center gap-3">
        {name.toLowerCase().endsWith("pdf") ? (
          <IconFileTypePdf />
        ) : name.toLowerCase().endsWith("docx") ? (
          <IconFileTypeDocx />
        ) : name.toLowerCase().endsWith("txt") ? (
          <IconFileTypeTxt />
        ) : (
          <IconFile />
        )}
        <p className="text-foreground text-sm">{name}</p>
      </div>

      <div className="flex justify-center items-center gap-3">
        <p className="text-sm text-muted-foreground">{size}</p>

        <button
          type="button"
          onClick={() => remove(id)}
          aria-label={`Rimuovi ${name}`}
          className="text-muted-foreground hover:text-destructive hover:cursor-pointer"
        >
          <IconX className="size-4" />
        </button>
      </div>
    </div>
  );
}

export default UploadedFile;
