import { useState } from "react";
import {
  type Icon,
  IconPlayerPlayFilled,
  IconLoaderQuarter,
  IconCheck,
  IconX,
} from "@tabler/icons-react";
import { useNavigationStore } from "@/stores/navigationStore";

type Status = "idle" | "loading" | "success" | "error";

const statusConfiguration: Record<
  Status,
  {
    label: string;
    icon: Icon;
    style: string;
    iconStyle?: string;
  }
> = {
  idle: {
    label: "Analyze",
    icon: IconPlayerPlayFilled,
    style: "bg-primary text-primary-foreground",
  },
  loading: {
    label: "Analyzing...",
    icon: IconLoaderQuarter,
    style: "bg-primary text-primary-foreground",
    iconStyle: "animate-spin",
  },
  success: {
    label: "Success",
    icon: IconCheck,
    style: "bg-success text-success-foreground",
  },
  error: {
    label: "Error",
    icon: IconX,
    style: "bg-destructive text-destructive-foreground",
  },
};

function AnalysisButton() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    label,
    icon: StatusIcon,
    style,
    iconStyle,
  } = statusConfiguration[status];
  const setTabsEnabled = useNavigationStore((state) => state.setTabsEnabled);

  async function handleClick() {
    setStatus("loading");
    setTabsEnabled(false);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setStatus("success");
      setTabsEnabled(true);
    } catch {
      setStatus("error");
      setTabsEnabled(false);
    }
  }

  return (
    <button
      type="button"
      className={`flex gap-2 justify-center items-center px-4 h-9 text-sm rounded-lg enabled:cursor-pointer ${style}`}
      onClick={() => void handleClick()}
      disabled={status !== "idle"}
    >
      <StatusIcon className={`size-4 ${iconStyle}`} aria-hidden="true" />
      {label}
    </button>
  );
}

export default AnalysisButton;
