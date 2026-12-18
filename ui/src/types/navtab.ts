import type { Icon } from "@tabler/icons-react";

export interface NavTabProps {
  label: string;
  icon: Icon;
  isActive: boolean;
  onNavTabClick: () => void;
}
