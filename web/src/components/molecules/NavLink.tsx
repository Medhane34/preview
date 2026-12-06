import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  /** The section currently in the middle of the viewport. */
  active?: boolean;
  className?: string;
}

export function NavLink({ href, children, active = false, className }: NavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={cn(
        "group relative inline-block py-1 font-sans text-[0.74rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ease-editorial",
        active ? "text-ink" : "text-ink/70 hover:text-ink",
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "absolute bottom-0 left-0 h-px bg-cobalt transition-[width,opacity] duration-500 ease-editorial",
          active ? "w-full opacity-100" : "w-0 opacity-70 group-hover:w-full",
        )}
      />
    </Link>
  );
}
