import { cn } from "@/lib/cn";

/**
 * Marks invented facts (ratings, hours, address, phone, prices) so nobody mistakes
 * this preview for approved content. Screen readers get the same information.
 */
export function PlaceholderMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-brass/40 px-1.5 py-0.5",
        "font-sans text-[0.56rem] font-medium uppercase tracking-[0.14em] text-brass",
        "align-middle",
        className,
      )}
      title="Placeholder content — replace before launch"
    >
      <span className="sr-only">Placeholder: </span>
      ph
    </span>
  );
}
