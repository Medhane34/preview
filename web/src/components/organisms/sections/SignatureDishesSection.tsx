import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { Prose } from "@/components/atoms/Prose";
import { Section } from "@/components/layouts/Section";
import { DishCard } from "@/components/molecules/DishCard";
import { signature } from "@/lib/content/home";
import { Reveal } from "@/lib/motion/Reveal";

export function SignatureDishesSection() {
  const [feature, ...rest] = signature.dishes;

  return (
    <Section id="signature" aria-labelledby="signature-title">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>{signature.eyebrow}</Eyebrow>
          <Heading id="signature-title" className="mt-4 max-w-lg">
            {signature.title}
          </Heading>
        </div>
        <Prose variant="small" className="max-w-sm text-ink/65 md:text-right">
          {signature.intro}
        </Prose>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <DishCard dish={feature} />
        </Reveal>

        <div className="grid gap-12 sm:grid-cols-2 lg:col-span-7 lg:gap-10">
          {rest.map((dish, i) => (
            <Reveal key={dish.name} delay={0.08 * (i + 1)} className={i === 1 ? "lg:mt-16" : ""}>
              <DishCard dish={dish} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
