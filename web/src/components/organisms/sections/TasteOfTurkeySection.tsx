import { ArchFrame } from "@/components/atoms/ArchFrame";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { PlaceholderMark } from "@/components/atoms/PlaceholderMark";
import { Prose } from "@/components/atoms/Prose";
import { TileBand } from "@/components/atoms/TileBand";
import { Section } from "@/components/layouts/Section";
import { story } from "@/lib/content/home";
import { Reveal } from "@/lib/motion/Reveal";

export function TasteOfTurkeySection() {
  return (
    <Section id="story" tone="linen" aria-labelledby="story-title" className="overflow-hidden">
      <TileBand className="absolute inset-x-0 top-0" />

      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="group">
            <ArchFrame
              src={story.image}
              alt={story.imageAlt}
              className="aspect-4/5 w-full"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Eyebrow>{story.eyebrow}</Eyebrow>
          <Heading id="story-title" className="mt-4 max-w-xl">
            {story.title}
          </Heading>

          <div className="mt-7 space-y-5">
            {story.paragraphs.map((paragraph) => (
              <Prose key={paragraph} className="text-ink/75">
                {paragraph}
              </Prose>
            ))}
          </div>

          <blockquote className="mt-9 border-l border-brass pl-6">
            <p className="font-display text-[clamp(1.15rem,1.6vw,1.4rem)] leading-[1.4] tracking-[-0.01em] text-ink">
              {story.quote}
            </p>
            <footer className="mt-3 flex items-center gap-2 font-sans text-[0.66rem] uppercase tracking-[0.2em] text-muted">
              {story.quoteAttribution}
              <PlaceholderMark />
            </footer>
          </blockquote>
        </div>
      </div>
    </Section>
  );
}
