import { cn } from "@/lib/cn";

interface RatingProps {
  /** 0–5, one decimal. */
  value: number;
  /** Optional review count shown after the stars. */
  count?: number;
  tone?: "ink" | "cream";
  className?: string;
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn(filled ? "text-brass" : "text-current opacity-25")}
    >
      <path
        fill="currentColor"
        d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.6 9.4l6.5-.9z"
      />
    </svg>
  );
}

export function Rating({ value, count, tone = "ink", className }: RatingProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-2", tone === "cream" ? "text-cream" : "text-ink", className)}
      aria-label={`Rated ${value} out of 5${count ? ` from ${count} reviews` : ""}`}
    >
      <span className="flex items-center gap-[3px]" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} filled={i < Math.round(value)} />
        ))}
      </span>
      <span className="font-sans text-[0.8rem] tabular-nums tracking-[0.06em]">{value.toFixed(1)}</span>
      {count ? (
        <span className="font-sans text-[0.8rem] tracking-[0.06em] opacity-60">
          · {count.toLocaleString("en-US")} reviews
        </span>
      ) : null}
    </span>
  );
}
