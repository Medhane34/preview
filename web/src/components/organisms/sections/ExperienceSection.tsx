import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { Prose } from "@/components/atoms/Prose";
import { Section } from "@/components/layouts/Section";
import { ExperienceTile } from "@/components/molecules/ExperienceTile";
import { experience } from "@/lib/content/home";
import { Reveal } from "@/lib/motion/Reveal";

export function ExperienceSection() {
  return (
    <Section id="experience" aria-labelledby="experience-title">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>{experience.eyebrow}</Eyebrow>
          <Heading id="experience-title" className="mt-4">
            {experience.title}
          </Heading>
        </div>
        <Prose variant="small" className="max-w-sm text-ink/65 md:text-right">
          {experience.intro}
        </Prose>
      </div>

      <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:gap-8">
        {experience.tiles.map((tile, i) => (
          <Reveal key={tile.caption} delay={0.07 * i} className={i === 1 ? "sm:mt-14" : ""}>
            <ExperienceTile
              index={i + 1}
              image={tile.image}
              alt={tile.alt}
              caption={tile.caption}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
