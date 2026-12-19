import "@fontsource-variable/manrope";

interface DefaultButtonProps {
  label: string;
  onButtonClick: () => void;
}

function DefaultButton({ label, onButtonClick }: DefaultButtonProps) {
  return (
    <div
      className="px-7 py-2.5 bg-primary text-primary-foreground first-letter:uppercase text-md rounded-xl font-manrope
      hover:cursor-pointer hover:bg-primary/75"
      onClick={onButtonClick}
    >
      {label}
    </div>
  );
}

export default DefaultButton;
