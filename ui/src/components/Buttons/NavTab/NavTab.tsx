import type { Icon } from "@tabler/icons-react";

export interface NavTabProps {
  label: string;
  icon: Icon;
  isActive: boolean;
  onNavTabClick: () => void;
}

function NavTab({ label, icon: Icon, isActive, onNavTabClick }: NavTabProps) {
  return (
    <div
      className={`flex flex-row gap-1.5 h-7 rounded-md justify-center items-center px-3
      ${
        isActive
          ? "bg-primary text-primary-foreground"
          : "hover:cursor-pointer hover:bg-muted"
      }`}
      onClick={onNavTabClick}
    >
      <Icon className="size-4 " aria-hidden="true" />
      <p className="text-xs font-medium">{label}</p>
    </div>
  );
}

export default NavTab;
