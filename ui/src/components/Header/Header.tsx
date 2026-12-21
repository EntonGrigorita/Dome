import NavTab from "@/components/Buttons/NavTab/NavTab";
import { useNavigationStore } from "@/stores/navigationStore";
import type { Icon } from "@tabler/icons-react";
import {
  IconFilePlus,
  IconFileText,
  IconTag,
  IconAnalyze,
  IconChartDots3,
} from "@tabler/icons-react";

const navTabList: { label: string; icon: Icon }[] = [
  { label: "upload", icon: IconFilePlus },
  { label: "summary", icon: IconFileText },
  { label: "tags", icon: IconTag },
  { label: "analysis", icon: IconAnalyze },
  { label: "graph", icon: IconChartDots3 },
];

function Header() {
  const activeTab = useNavigationStore((state) => state.activeTab);
  const setActiveTab = useNavigationStore((state) => state.setActiveTab);

  return (
    <header
      data-tauri-drag-region
      className="h-11 bg-background flex flex-row gap-1 justify-center items-center border-b border-b-border/25"
    >
      {navTabList.map((element) => (
        <NavTab
          key={element.label}
          label={element.label}
          icon={element.icon}
          isActive={activeTab === element.label}
          onNavTabClick={() => setActiveTab(element.label)}
        />
      ))}
    </header>
  );
}

export default Header;
