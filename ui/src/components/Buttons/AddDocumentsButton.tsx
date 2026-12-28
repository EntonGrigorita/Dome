import { IconPlus } from "@tabler/icons-react";
import { addFiles } from "@/stores/fileStore";

function AddDocumentButton() {
  function addDocument() {
    console.log("click");
  }

  return (
    <div className="flex flex-row justify-between items-center">
      <p className="text-muted-foreground text-xs">Documents</p>
      <label>
        <IconPlus
          className="size-4 text-muted-foreground hover:text-icon hover:cursor-pointer"
          onClick={addDocument}
        />
        <input
          type="file"
          multiple
          accept=".pdf,.docx,.txt"
          hidden
          onChange={(event) => {
            if (event.target.files) addFiles(event.target.files);
            event.target.value = "";
          }}
        />
      </label>
    </div>
  );
}

export default AddDocumentButton;
