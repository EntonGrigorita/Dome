import { IconFiles } from "@tabler/icons-react";
import { useNavigationStore } from "@/stores/navigationStore";
import { FILE_MANAGER } from "@/types/tab";

function AllFilesButton() {
  const clickedTab = useNavigationStore((state) => state.clickedTab);
  const setClickedTab = useNavigationStore((state) => state.setClickedTab);

  return (
    <div
      className={`flex flex-row gap-4 items-center p-2 rounded-md hover:cursor-pointer hover:bg-muted 
        ${clickedTab === FILE_MANAGER ? "bg-muted" : ""}`}
      onClick={() => setClickedTab(FILE_MANAGER)}
    >
      <IconFiles className="size-4" />
      <p className="text-foreground text-xs font-manrope">All files</p>
    </div>
  );
}

export default AllFilesButton;
