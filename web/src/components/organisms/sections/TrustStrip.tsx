import { Section } from "@/components/layouts/Section";
import { TrustItem } from "@/components/molecules/TrustItem";
import { trustPoints } from "@/lib/content/home";

export function TrustStrip() {
  return (
    <Section
      tone="paper"
      spacing="sm"
      className="border-y border-line"
      aria-label="Good to know"
    >
      {/* Phones get a slow marquee; from sm up the five points simply sit in a row. */}
      <div className="relative -mx-5 overflow-hidden px-5 sm:hidden">
        <div className="u-marquee flex motion-safe:w-max motion-reduce:w-full motion-reduce:flex-wrap">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center gap-8 pr-8 motion-reduce:w-full motion-reduce:flex-wrap"
            >
              {trustPoints.map((point) => (
                <TrustItem key={point}>{point}</TrustItem>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <ul className="hidden flex-wrap items-center justify-center gap-x-8 gap-y-2 sm:flex sm:justify-between">
        {trustPoints.map((point) => (
          <TrustItem key={point}>{point}</TrustItem>
        ))}
      </ul>
    </Section>
  );
}
