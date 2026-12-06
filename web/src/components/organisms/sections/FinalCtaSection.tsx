import { Button } from "@/components/atoms/Button";
import { Heading } from "@/components/atoms/Heading";
import { PatternRule } from "@/components/atoms/PatternRule";
import { Prose } from "@/components/atoms/Prose";
import { Section } from "@/components/layouts/Section";
import { ReservationForm } from "@/components/organisms/forms/ReservationForm";
import { finalCta, reservation, site } from "@/lib/content/home";

/**
 * The reservation act. The form keeps the wide column; the narrow column is filled
 * with what the host actually does with the request, so the section no longer ends
 * in a column of empty linen.
 */
export function FinalCtaSection() {
  return (
    <Section
      id="reserve"
      tone="linen"
      spacing="lg"
      aria-labelledby="reserve-title"
      className="border-t border-line"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <PatternRule className="w-40" />
          <Heading
            id="reserve-title"
            as="h2"
            size="h2"
            className="mt-7 max-w-sm text-balance"
          >
            {finalCta.title}
          </Heading>
          <Prose className="mt-4 max-w-sm text-ink/65">{finalCta.supporting}</Prose>

          <ol className="mt-8 divide-y divide-line border-y border-line">
            {reservation.steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 py-4">
                <span className="mt-0.5 font-sans text-[0.62rem] tabular-nums tracking-[0.16em] text-brass">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-sans text-[0.86rem] font-medium text-ink">{step.title}</p>
                  <p className="mt-1 font-sans text-[0.78rem] leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button href={site.phoneHref} variant="outline">
              {finalCta.primaryCta}
            </Button>
            <Button href={site.whatsapp} variant="whatsapp">
              {finalCta.secondaryCta}
            </Button>
          </div>

          <p className="mt-5 font-sans text-[0.7rem] uppercase tracking-[0.14em] text-muted">
            {site.phone} · {site.address}
          </p>
        </div>

        <div className="lg:col-span-8">
          <ReservationForm />
        </div>
      </div>
    </Section>
  );
}
