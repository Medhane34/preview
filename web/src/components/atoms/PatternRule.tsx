import { cn } from "@/lib/cn";

/**
 * The Iznik rosette — the site's only decorative glyph.
 * Used exactly three times per page: header lockup area, one section divider, footer.
 */
export function Rosette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("h-4 w-4", className)}>
      <rect
        x="6.4"
        y="6.4"
        width="11.2"
        height="11.2"
        transform="rotate(45 12 12)"
        fill="currentColor"
        opacity="0.55"
      />
      <path
        d="M12 3.2l2.1 6.7 6.7 2.1-6.7 2.1L12 20.8l-2.1-6.7L3.2 12l6.7-2.1z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="1.9" fill="var(--k-bg)" />
    </svg>
  );
}

interface PatternRuleProps {
  className?: string;
  tone?: "ink" | "cream" | "brass";
}

/** Hairline — rosette — hairline. The editorial section divider. */
export function PatternRule({ className, tone = "brass" }: PatternRuleProps) {
  const tones = {
    ink: "text-ink/25",
    cream: "text-cream/40",
    brass: "text-brass/70",
  };

  return (
    <div
      className={cn("flex items-center gap-4", tones[tone], className)}
      role="presentation"
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-current" />
      <Rosette className="h-3.5 w-3.5 shrink-0" />
      <span className="h-px flex-1 bg-current" />
    </div>
  );
}
