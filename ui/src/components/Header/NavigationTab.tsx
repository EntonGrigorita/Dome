import type { Icon } from "@tabler/icons-react";

export interface NavigationTabProps {
  label: string;
  icon: Icon;
  isActive: boolean;
  isDisabled: boolean;
  onNavTabClick: () => void;
}

function NavigationTab({
  label,
  icon: Icon,
  isActive,
  isDisabled,
  onNavTabClick,
}: NavigationTabProps) {
  return (
    <div
      className={`flex flex-row gap-1.5 h-7 rounded-md justify-center items-center px-3 
      ${isActive ? "bg-muted text-primary-foreground" : ""}
      ${isDisabled ? "hover:cursor-default" : "hover:cursor-pointer"}
      `}
      aria-current={isActive ? "page" : undefined}
      onClick={isDisabled ? undefined : onNavTabClick}
    >
      <Icon
        className={`size-4 ${isDisabled ? "text-muted-foreground" : "text-icon"}`}
        aria-hidden="true"
      />
      <p
        className={`text-xs font-medium ${isDisabled ? "text-muted-foreground" : "text-foreground "}`}
      >
        {label}
      </p>
    </div>
  );
}

export default NavigationTab;
