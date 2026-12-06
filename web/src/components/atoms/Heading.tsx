import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Size = "display" | "h2" | "h3" | "h4";
type Level = "h1" | "h2" | "h3" | "h4" | "p" | "div";

interface HeadingProps {
  children: ReactNode;
  /** Visual size; independent of the semantic tag so the outline stays valid. */
  size?: Size;
  as?: Level;
  className?: string;
  id?: string;
}

const sizes: Record<Size, string> = {
  display:
    "font-display text-[clamp(2.55rem,6.2vw,5.5rem)] leading-[0.94] tracking-[-0.03em] font-normal",
  h2: "font-display text-[clamp(1.95rem,3.5vw,3.1rem)] leading-[1.03] tracking-[-0.022em] font-normal",
  h3: "font-display text-[clamp(1.35rem,1.9vw,1.7rem)] leading-[1.15] tracking-[-0.012em] font-normal",
  h4: "font-sans text-[0.95rem] font-medium uppercase tracking-[0.14em] leading-snug",
};

export function Heading({ children, size = "h2", as, className, id }: HeadingProps) {
  const Component = as ?? (size === "display" ? "h1" : size === "h4" ? "h4" : "h2");
  return (
    <Component id={id} className={cn(sizes[size], className)}>
      {children}
    </Component>
  );
}
