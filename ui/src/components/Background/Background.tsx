import type { ReactNode } from "react";

function Background({ children }: { children?: ReactNode }) {
  return (
    <section className="relative isolate flex-1 overflow-hidden bg-background">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(#C4C7CF_1px,transparent_1px)] [background-size:20px_20px]"
      />
      {children}
    </section>
  );
}

export default Background;
