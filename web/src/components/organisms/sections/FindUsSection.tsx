import { Button } from "@/components/atoms/Button";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { PlaceholderMark } from "@/components/atoms/PlaceholderMark";
import { Section } from "@/components/layouts/Section";
import { AccessLinkCard } from "@/components/molecules/AccessLinkCard";
import { MapPanel } from "@/components/molecules/MapPanel";
import { hours, site, visit } from "@/lib/content/home";
import { Reveal } from "@/lib/motion/Reveal";

interface FindUsSectionProps {
  /** Weekday index in Africa/Addis_Ababa (Monday = 0). */
  todayIndex?: number;
}

const labelClass =
  "font-sans text-[0.6rem] font-medium uppercase tracking-[0.22em] text-brass";

/**
 * Location & access. Address and hours live in a white card you could screenshot and
 * hand to a driver; the map is the real place link, and the two dark cards are the
 * shortcuts people actually use afterwards.
 */
export function FindUsSection({ todayIndex }: FindUsSectionProps) {
  return (
    <Section
      id="visit"
      tone="paper"
      aria-labelledby="visit-title"
      className="border-t border-line"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Eyebrow>{visit.eyebrow}</Eyebrow>
          <Heading id="visit-title" className="mt-4 max-w-md">
            {visit.title}
          </Heading>

          <div className="mt-8 rounded-card border border-line bg-surface p-6 text-ink shadow-lift sm:p-7">
            <p className={labelClass}>{visit.addressLabel}</p>
            <address className="mt-2 font-sans text-[1.02rem] not-italic leading-relaxed text-ink">
              {site.address}
              <br />
              <span className="text-ink/60">{site.addressNote}</span>
            </address>
            <p className="mt-2 max-w-sm font-sans text-[0.82rem] leading-relaxed text-ink/60">
              {visit.note}
            </p>

            <div className="mt-6 grid gap-6 border-t border-line pt-5 sm:grid-cols-2">
              <div>
                <p className={`${labelClass} flex items-center gap-2`}>
                  {visit.hoursLabel}
                  <PlaceholderMark />
                </p>
                <dl className="mt-2.5 space-y-1.5">
                  {hours.map((row) => {
                    const isToday =
                      typeof todayIndex === "number" && row.days.includes(todayIndex);
                    return (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-3 font-sans text-[0.8rem]"
                      >
                        <dt className={isToday ? "text-ink" : "text-ink/60"}>
                          <span title={row.label}>{row.short}</span>
                          {isToday ? (
                            <span className="ml-1.5 rounded-full bg-cobalt/10 px-1.5 py-0.5 text-[0.52rem] uppercase tracking-[0.12em] text-cobalt">
                              Today
                            </span>
                          ) : null}
                        </dt>
                        <dd className="tabular-nums text-ink/80">{row.hours}</dd>
                      </div>
                    );
                  })}
                </dl>
              </div>

              <div>
                <p className={labelClass}>{visit.phoneLabel}</p>
                <ul className="mt-2.5 space-y-1.5 font-sans text-[0.8rem]">
                  <li>
                    <a
                      href={site.phoneHref}
                      className="inline-flex items-center gap-1.5 text-ink/80 transition-colors hover:text-cobalt"
                    >
                      {site.phone}
                      <PlaceholderMark />
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink/80 transition-colors hover:text-cobalt"
                    >
                      WhatsApp the host
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="break-all text-ink/60 transition-colors hover:text-cobalt"
                    >
                      {site.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Button href={site.mapsUrl} size="lg" className="w-full">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" strokeLinejoin="round" />
                <circle cx="12" cy="10" r="2.4" />
              </svg>
              {visit.ctaDirections}
            </Button>
            <Button
              href={site.whatsapp}
              variant="outline"
              size="lg"
              className="w-full"
            >
              {visit.ctaWhatsapp}
            </Button>
          </div>
        </div>

        <Reveal className="lg:col-span-7" y={24}>
          <MapPanel
            src={site.mapEmbed}
            href={site.mapsUrl}
            label={visit.mapLabel}
            note={visit.mapNote}
          />
        </Reveal>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <AccessLinkCard
          brand="tripadvisor"
          title={visit.reviews.title}
          badge={visit.reviews.rating}
          meta={visit.reviews.meta}
          href={visit.reviews.href}
        />
        <AccessLinkCard
          brand="instagram"
          title={visit.instagram.title}
          meta={visit.instagram.meta}
          href={visit.instagram.href}
        />
      </div>
    </Section>
  );
}
