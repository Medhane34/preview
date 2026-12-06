import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  tone?: "ink" | "cream";
  className?: string;
}

export function ArrowLink({ href, children, tone = "ink", className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 font-sans text-[0.78rem] font-medium uppercase tracking-[0.18em]",
        "transition-colors duration-300 ease-editorial",
        tone === "cream" ? "text-cream/80 hover:text-cream" : "text-ink/75 hover:text-cobalt",
        className,
      )}
    >
      <span>{children}</span>
      <span className="relative block h-px w-7 overflow-hidden bg-current/40">
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full bg-current transition-transform duration-500 ease-editorial group-hover:translate-x-0"
        />
      </span>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="h-3 w-3 transition-transform duration-500 ease-editorial group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
