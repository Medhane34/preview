import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface EyebrowProps {
  children: ReactNode;
  /** "brass" on cream, "cream" on the lapis band. */
  tone?: "muted" | "brass" | "cream";
  className?: string;
}

const tones = {
  muted: "text-muted",
  brass: "text-brass",
  cream: "text-cream/70",
};

/** Small caps label above a heading — the only place letter-spacing gets this wide. */
export function Eyebrow({ children, tone = "brass", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "font-sans text-[0.68rem] font-medium uppercase tracking-[0.28em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </p>
  );
}
