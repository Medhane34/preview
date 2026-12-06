import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface ProseProps {
  children: ReactNode;
  /** "lead" for the one introductory paragraph per section. */
  variant?: "body" | "lead" | "small";
  className?: string;
}

const variants = {
  body: "text-[1.0625rem] leading-[1.75]",
  lead: "text-[clamp(1.125rem,1.35vw,1.3125rem)] leading-[1.62]",
  small: "text-[0.9375rem] leading-[1.65]",
};

export function Prose({ children, variant = "body", className }: ProseProps) {
  return <p className={cn("max-w-[62ch] text-pretty", variants[variant], className)}>{children}</p>;
}
