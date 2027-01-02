import { addFiles } from "@/stores/fileStore";
import { useNavigationStore } from "@/stores/navigationStore";
import { FILE_MANAGER } from "@/types/tab";

function UploadButton() {
  const setClickedTab = useNavigationStore((state) => state.setClickedTab);

  function handleOnChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.target.files) {
      addFiles(event.target.files);
      setClickedTab(FILE_MANAGER);
    }
    event.target.value = "";
  }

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
        onChange={(event) => handleOnChange(event)}
      />
    </label>
  );
}

export default UploadButton;
