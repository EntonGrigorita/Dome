import { useState } from "react";
import { IconPlayerPlayFilled, IconLoaderQuarter } from "@tabler/icons-react";

function AnalysisButton() {
  const [loading, setLoading] = useState<boolean>(false);

  async function handleClick() {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
    } catch {
      console.log("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      className="px-5.5 py-2.5 bg-primary text-primary-foreground text-base first-letter:uppercase rounded-xl flex gap-2 justify-center items-center hover:cursor-pointer hover:bg-primary/75"
      onClick={() => void handleClick()}
      disabled={loading}
    >
      {loading ? (
        <IconLoaderQuarter className="size-4 text-primary-foreground animate-spin" />
      ) : (
        <IconPlayerPlayFilled className="size-4 text-primary-foreground" />
      )}
      {loading ? "Analyzing..." : "Start analysis"}
    </button>
  );
}

export default AnalysisButton;
