import { cn } from "@/lib/cn";

type Brand = "tripadvisor" | "instagram";

interface AccessLinkCardProps {
  brand: Brand;
  title: string;
  meta: string;
  href: string;
  /** Small badge next to the title, e.g. the TripAdvisor rating. */
  badge?: string;
  className?: string;
}

function BrandMark({ brand }: { brand: Brand }) {
  if (brand === "instagram") {
    return (
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-cream">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
        </svg>
      </span>
    );
  }

  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#34e0a1] text-[#0a1f16]">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="7.5" cy="12.5" r="3.2" />
        <circle cx="16.5" cy="12.5" r="3.2" />
        <path d="M7.5 9.3 12 5l4.5 4.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Dark short-cut card: a review profile, a social account, a directions app. */
export function AccessLinkCard({ brand, title, meta, href, badge, className }: AccessLinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex items-center gap-4 rounded-card bg-lapis px-4 py-4 text-cream shadow-lift sm:px-5",
        "transition-[transform,background-color] duration-300 ease-editorial hover:-translate-y-0.5 hover:bg-[#122f52]",
        className,
      )}
    >
      <BrandMark brand={brand} />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-sans text-[0.98rem] font-medium">{title}</span>
          {badge ? (
            <span className="rounded-full bg-[#34e0a1] px-2 py-0.5 font-sans text-[0.66rem] font-semibold text-[#0a1f16]">
              {badge} ★
            </span>
          ) : null}
        </span>
        <span className="mt-0.5 block truncate font-sans text-[0.8rem] text-cream/60">{meta}</span>
      </span>
      <span
        aria-hidden="true"
        className="shrink-0 text-cream/45 transition-transform duration-300 ease-editorial group-hover:translate-x-1 group-hover:text-cream"
      >
        →
      </span>
    </a>
  );
}
