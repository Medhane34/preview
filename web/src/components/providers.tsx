"use client";

import { ThemeProvider } from "next-themes";

/**
 * The single theme mechanism for the app: next-themes writes `data-theme` on <html>,
 * which is exactly what src/styles/themes/*.css select on.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="iznik"
      enableSystem={false}
      themes={["iznik", "char"]}
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
