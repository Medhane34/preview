import type { Testimonial } from "@/lib/content/home";
import { cn } from "@/lib/cn";

interface TestimonialCardProps {
  testimonial: Testimonial;
  /** "large" for the lead quote, "compact" for the second. */
  size?: "large" | "compact";
  className?: string;
}

export function TestimonialCard({
  testimonial,
  size = "large",
  className,
}: TestimonialCardProps) {
  return (
    <figure className={cn("flex h-full flex-col", className)}>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 text-brass/60"
        fill="currentColor"
      >
        <path d="M9.4 5.2c-3.1 1.3-5 4-5 7.6 0 3.4 1.9 5.8 4.6 5.8 2.2 0 3.9-1.6 3.9-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.9.1-1 .2.4-1.7 1.7-3.1 3.4-4zM20.6 5.2c-3.1 1.3-5 4-5 7.6 0 3.4 1.9 5.8 4.6 5.8 2.2 0 3.9-1.6 3.9-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.9.1-1 .2.4-1.7 1.7-3.1 3.4-4z" />
      </svg>
      <blockquote
        className={cn(
          "mt-5 font-display font-normal text-pretty text-ink",
          size === "large"
            ? "text-[clamp(1.3rem,2vw,1.85rem)] leading-[1.32] tracking-[-0.015em]"
            : "text-[clamp(1.1rem,1.4vw,1.3rem)] leading-[1.4] tracking-[-0.01em]",
        )}
      >
        {testimonial.quote}
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-4 pt-5">
        <span className="h-px w-6 bg-brass" aria-hidden="true" />
        <span className="font-sans text-[0.78rem] uppercase tracking-[0.16em] text-ink">
          {testimonial.name}
        </span>
        <span className="font-sans text-[0.78rem] tracking-[0.04em] text-muted">
          {testimonial.meta}
        </span>
      </figcaption>
    </figure>
  );
}
