import { cn } from "@/lib/cn";
import { ReactNode } from "react";

import { PageContainer } from "./PageContainer";

type Tone = "paper" | "linen" | "lapis";

interface SectionProps {
  children: ReactNode;
  /** Background mood. "lapis" is the page's one dark act. */
  tone?: Tone;
  id?: string;
  /** Vertical rhythm; "sm" for tight bands like the trust strip. */
  spacing?: "sm" | "md" | "lg";
  className?: string;
  containerClassName?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}

const toneClass: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  linen: "bg-surface-2 text-ink",
  lapis: "bg-lapis text-cream",
};

const spacingClass = {
  sm: "py-4 sm:py-5",
  md: "py-16 sm:py-20 lg:py-24",
  lg: "py-20 sm:py-28 lg:py-[7.5rem]",
};

/** Section = tone + vertical rhythm + container. Every organism sits inside one. */
export function Section({
  children,
  tone = "paper",
  id,
  spacing = "lg",
  className,
  containerClassName,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-20", toneClass[tone], spacingClass[spacing], className)}
      {...rest}
    >
      <PageContainer className={containerClassName}>{children}</PageContainer>
    </section>
  );
}
