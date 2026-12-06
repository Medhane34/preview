import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface TrustItemProps {
  children: ReactNode;
  className?: string;
}

/** One credential in the trust strip: a brass dot and a small-caps phrase. */
export function TrustItem({ children, className }: TrustItemProps) {
  return (
    <li className={cn("flex items-center gap-2.5", className)}>
      <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-brass" aria-hidden="true" />
      <span className="font-sans text-[0.68rem] uppercase tracking-[0.2em] text-ink/65">
        {children}
      </span>
    </li>
  );
}
