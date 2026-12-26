import type { Icon } from "@tabler/icons-react";

export interface NavTabProps {
  label: string;
  icon: Icon;
  isActive: boolean;
  isDisabled: boolean;
  onNavTabClick: () => void;
}

function NavTab({
  label,
  icon: Icon,
  isActive,
  isDisabled,
  onNavTabClick,
}: NavTabProps) {
  return (
    <button
      disabled={isDisabled}
      className={`group flex flex-row gap-1.5 h-7 rounded-md justify-center items-center px-3 enabled:cursor-pointer enabled:hover:bg-muted
      ${isActive ? "bg-muted text-primary-foreground" : ""}`}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavTabClick}
    >
      <Icon
        className="size-4 text-icon group-disabled:text-muted-foreground"
        aria-hidden="true"
      />
      <span className="text-xs text-foreground group-disabled:text-muted-foreground font-medium">
        {label}
      </span>
    </button>
  );
}

export default NavTab;
