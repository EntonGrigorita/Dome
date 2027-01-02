import NavigationTab from "./NavigationTab";
import {
  type TabId,
  SUMMARY,
  TAGS,
  ANALYSIS,
  GRAPH,
  SETTINGS,
} from "@/types/tab";
import { useNavigationStore } from "@/stores/navigationStore";
import type { Icon } from "@tabler/icons-react";
import {
  IconFileText,
  IconTag,
  IconAnalyze,
  IconChartDots3,
  IconSettings,
} from "@tabler/icons-react";

const navigationTabList: { id: TabId; icon: Icon }[] = [
  { id: SUMMARY, icon: IconFileText },
  { id: TAGS, icon: IconTag },
  { id: ANALYSIS, icon: IconAnalyze },
  { id: GRAPH, icon: IconChartDots3 },
];

function Header() {
  const activeTab = useNavigationStore((state) => state.clickedTab);
  const setClickedTab = useNavigationStore((state) => state.setClickedTab);
  const areTabsEnabled = useNavigationStore((state) => state.areTabsEnabled);

  return (
    <header
      data-tauri-drag-region
      className="h-11 bg-background flex flex-row justify-center items-center border-b border-b-border "
    >
      <div className="flex flex-row gap-1 justify-center items-center">
        {navigationTabList.map((element) => (
          <NavigationTab
            key={element.id}
            label={element.id}
            icon={element.icon}
            isActive={activeTab === element.id}
            isDisabled={!areTabsEnabled}
            onNavTabClick={() => setClickedTab(element.id)}
          />
        ))}
      </div>
      <span className="absolute right-2">
        <NavigationTab
          label=""
          icon={IconSettings}
          isActive={false}
          isDisabled={false}
          onNavTabClick={() => setClickedTab(SETTINGS)}
        />
      </span>
    </header>
  );
}

export default Header;
