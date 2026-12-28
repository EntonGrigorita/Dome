import NavigationTab from "./NavigationTab";
import type { TabId } from "@/types/tab";
import { useNavigationStore } from "@/stores/navigationStore";
import type { Icon } from "@tabler/icons-react";
import {
  IconFileText,
  IconTag,
  IconAnalyze,
  IconChartDots3,
} from "@tabler/icons-react";

const navigationTabList: { id: TabId; icon: Icon }[] = [
  { id: "summary", icon: IconFileText },
  { id: "tags", icon: IconTag },
  { id: "analysis", icon: IconAnalyze },
  { id: "graph", icon: IconChartDots3 },
];

function Header() {
  const activeTab = useNavigationStore((state) => state.clickedTab);
  const setClickedTab = useNavigationStore((state) => state.setClickedTab);
  const areTabsEnabled = useNavigationStore((state) => state.areTabsEnabled);

  return (
    <header
      data-tauri-drag-region
      className="h-11 bg-background flex flex-row gap-1 justify-center items-center border-b border-b-border"
    >
      {navigationTabList.map((element) => (
        <NavigationTab
          key={element.id}
          label={element.id}
          icon={element.icon}
          isActive={activeTab === element.id}
          isDisabled={element.id !== "upload" && !areTabsEnabled}
          onNavTabClick={() => setClickedTab(element.id)}
        />
      ))}
    </header>
  );
}

export default Header;
