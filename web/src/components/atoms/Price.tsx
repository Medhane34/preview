import { cn } from "@/lib/cn";

interface PriceProps {
  /** Numeric amount in ETB, or a short label like "Market price". */
  amount: number | string;
  currency?: string;
  /** Prefix used on the menu for shareable platters. */
  from?: boolean;
  tone?: "ink" | "cream" | "brass";
  className?: string;
}

const tones = {
  ink: "text-ink",
  cream: "text-cream",
  brass: "text-brass",
};

export function Price({
  amount,
  currency = "ETB",
  from = false,
  tone = "ink",
  className,
}: PriceProps) {
  const formatted = typeof amount === "number" ? amount.toLocaleString("en-US") : amount;

  return (
    <span className={cn("inline-flex items-baseline gap-1.5", tones[tone], className)}>
      {from && (
        <span className="font-sans text-[0.7rem] uppercase tracking-[0.16em] text-muted">from</span>
      )}
      {typeof amount === "number" && (
        <span className="font-sans text-[0.68rem] uppercase tracking-[0.16em] text-muted">
          {currency}
        </span>
      )}
      <span className="font-display text-[1.05rem] tabular-nums tracking-[-0.01em]">
        {formatted}
      </span>
    </span>
  );
}
