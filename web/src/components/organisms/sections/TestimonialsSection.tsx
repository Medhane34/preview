import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { PlaceholderMark } from "@/components/atoms/PlaceholderMark";
import { Rating } from "@/components/atoms/Rating";
import { Section } from "@/components/layouts/Section";
import { TestimonialCard } from "@/components/molecules/TestimonialCard";
import { testimonials } from "@/lib/content/home";
import { Reveal } from "@/lib/motion/Reveal";

export function TestimonialsSection() {
  return (
    <Section id="reviews" aria-labelledby="reviews-title">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>{testimonials.eyebrow}</Eyebrow>
          <Heading id="reviews-title" className="mt-4">
            {testimonials.title}
          </Heading>
        </div>
        <div className="flex items-center gap-2">
          <Rating value={testimonials.rating.value} count={testimonials.rating.count} />
          <PlaceholderMark />
        </div>
      </div>

      <div className="mt-14 grid gap-12 border-t border-line pt-12 md:grid-cols-2 md:gap-16">
        {testimonials.items.map((item, i) => (
          <Reveal key={item.name} delay={0.08 * i}>
            <TestimonialCard
              testimonial={item}
              size={i === 0 ? "large" : "compact"}
              className={i === 1 ? "md:pt-1" : ""}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
