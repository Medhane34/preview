import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Tone = "outline" | "cobalt" | "tomato" | "brass" | "cream";

interface TagProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

const tones: Record<Tone, string> = {
  outline: "border border-ink/20 text-ink/70",
  cobalt: "border border-cobalt/25 bg-cobalt/8 text-cobalt",
  tomato: "border border-tomato/25 bg-tomato/8 text-tomato",
  brass: "border border-brass/30 bg-brass/8 text-brass",
  cream: "border border-cream/30 text-cream/85",
};

/** Small label used for dietary notes, dish badges and dish metadata. */
export function Tag({ children, tone = "outline", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
        "font-sans text-[0.68rem] font-medium uppercase tracking-[0.12em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
