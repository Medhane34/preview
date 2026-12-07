"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";

interface ThemeSwitchProps {
  className?: string;
  /** Show a text label beside the icon (used in the phone menu). */
  withLabel?: boolean;
}

/**
 * Day (iznik) ⇄ night (char) toggle.
 * Reads and writes the same next-themes state as the Providers component, so there is
 * only ever one source of truth for the active theme.
 */
export function ThemeSwitch({ className, withLabel = false }: ThemeSwitchProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Render a same-size placeholder before hydration so the header does not jump.
  if (!mounted) {
    return (
      <div
        className={cn(withLabel ? "h-9 w-[5.5rem]" : "h-9 w-9", className)}
        aria-hidden="true"
      />
    );
  }

  const isNight = resolvedTheme === "char";
  const nextLabel = isNight ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={() => setTheme(isNight ? "iznik" : "char")}
      aria-label={nextLabel}
      aria-pressed={isNight}
      title={nextLabel}
      className={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded-full border border-line text-ink/70",
        "transition-colors duration-300 ease-editorial hover:border-cobalt hover:text-cobalt",
        withLabel ? "px-3.5" : "w-9",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        {isNight ? (
          <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z" strokeLinejoin="round" />
        ) : (
          <>
            <circle cx="12" cy="12" r="3.6" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" strokeLinecap="round" />
          </>
        )}
      </svg>
      {withLabel ? (
        <span className="font-sans text-[0.62rem] uppercase tracking-[0.16em]">
          {isNight ? "Dark" : "Light"}
        </span>
      ) : null}
    </button>
  );
}
