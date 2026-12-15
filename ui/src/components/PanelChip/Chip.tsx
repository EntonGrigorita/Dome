interface ChipProps {
  title: string;
  onClick: () => void;
  isActive: boolean;
}

function Chip({ title, onClick, isActive }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      className={`${isActive ? "bg-primary text-primary-foreground shadow-[inset_1px_2px_4px_0_rgba(0,0,0,0.28)]" : "bg-background text-foregrond hover:bg-muted"} py-2.5 w-22.5 text-xs border-r border-r-border first:rounded-l-full last:rounded-r-full last:border-r-0 hover:cursor-pointer`}
      onClick={onClick}
    >
      {title}
    </button>
  );
}

export default Chip;
