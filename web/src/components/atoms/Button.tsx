import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost" | "whatsapp";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium " +
  "transition-[background-color,border-color,color,transform] duration-300 ease-editorial " +
  "active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-cobalt text-white hover:bg-lapis",
  outline: "border border-ink/25 text-ink hover:border-cobalt hover:text-cobalt",
  ghost: "text-ink hover:text-cobalt",
  whatsapp: "border border-teal/45 text-teal hover:bg-teal hover:text-white",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-[0.9rem]",
  lg: "h-12 px-7 text-[0.95rem] sm:h-[3.25rem] sm:px-8",
};

interface ButtonProps {
  children: ReactNode;
  /**
   * Renders a <Link> when present. Pass "external" for links that leave the app
   * (WhatsApp, directions) so they get the right rel/target.
   */
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  onClick,
  disabled,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    return (
      <Link
        href={href}
        className={classes}
        aria-label={rest["aria-label"]}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      aria-label={rest["aria-label"]}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
