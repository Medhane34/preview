import { ArchFrame } from "@/components/atoms/ArchFrame";
import { Button } from "@/components/atoms/Button";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { Prose } from "@/components/atoms/Prose";
import { Section } from "@/components/layouts/Section";
import { share } from "@/lib/content/home";
import { Reveal } from "@/lib/motion/Reveal";

export function ShareTableSection() {
  return (
    <Section
      id="share"
      tone="lapis"
      aria-labelledby="share-title"
      className="overflow-hidden"
    >
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Eyebrow tone="cream">{share.eyebrow}</Eyebrow>
          <Heading id="share-title" className="mt-4 max-w-md text-cream">
            {share.title}
          </Heading>

          <div className="mt-7 space-y-5">
            {share.paragraphs.map((paragraph) => (
              <Prose key={paragraph} className="text-cream/70">
                {paragraph}
              </Prose>
            ))}
          </div>

          <div className="mt-9">
            <Button
              href="#reserve"
              variant="outline"
              size="lg"
              className="border-cream/35 text-cream hover:border-cream hover:text-cream"
            >
              {share.cta}
            </Button>
          </div>
        </div>

        <Reveal className="lg:col-span-6">
          <div className="group">
            <ArchFrame
              src={share.image}
              alt={share.imageAlt}
              className="aspect-4/3 w-full"
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
