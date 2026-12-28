import { addFiles } from "@/stores/fileStore";

function UploadButton() {
  return (
    <label
      className="px-7 py-2.5 bg-primary text-primary-foreground first-letter:uppercase rounded-xl text-base font-manrope font-medium
      hover:cursor-pointer hover:bg-primary/75"
    >
      Browse files
      <input
        className="hover:cursor-pointer"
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
  );
}

export default UploadButton;
