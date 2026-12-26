import {
  IconFileTypePdf,
  IconFileTypeDocx,
  IconFileTypeTxt,
  IconX,
  type Icon,
} from "@tabler/icons-react";
import { useFileStore } from "@/stores/fileStore";

const extensionIcon: Record<string, Icon> = {
  pdf: IconFileTypePdf,
  docx: IconFileTypeDocx,
  txt: IconFileTypeTxt,
};

interface UploadedFileProps {
  id: string;
  name: string;
  size: string;
}

function UploadedFile({ id, name, size }: UploadedFileProps) {
  const remove = useFileStore((state) => state.remove);

  const extension = name.split(".").pop()?.toLowerCase() ?? "";
  const FileIcon = extensionIcon[extension];

  return (
    <div className="flex items-center justify-between p-3 border-border border rounded-xl">
      <div className="flex justify-center items-center gap-3">
        <FileIcon />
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
