import { ArchFrame } from "@/components/atoms/ArchFrame";
import { Price } from "@/components/atoms/Price";
import { Prose } from "@/components/atoms/Prose";
import { Tag } from "@/components/atoms/Tag";
import type { Dish } from "@/lib/content/home";
import { cn } from "@/lib/cn";

function SpiceLevel({ level }: { level: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`Spice level ${level} of 3`}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn("h-1.5 w-1.5 rounded-full", i < level ? "bg-tomato" : "bg-ink/15")}
        />
      ))}
    </span>
  );
}

interface DishCardProps {
  dish: Dish;
  /** "feature" = tall arch portrait card; "row" = compact horizontal card. */
  variant?: "feature" | "row";
  className?: string;
}

export function DishCard({ dish, variant = "feature", className }: DishCardProps) {
  const meta = (
    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
      {dish.tag ? <Tag tone="cobalt">{dish.tag}</Tag> : null}
      {dish.dietary?.map((d) => (
        <Tag key={d} tone="outline">
          {d}
        </Tag>
      ))}
      {typeof dish.spice === "number" ? <SpiceLevel level={dish.spice} /> : null}
    </div>
  );

  if (variant === "row") {
    return (
      <article className={cn("group flex items-start gap-5 sm:gap-6", className)}>
        <ArchFrame
          src={dish.image}
          alt={dish.alt}
          className="aspect-4/5 w-20 shrink-0 sm:w-28"
          sizes="112px"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-[1.2rem] leading-tight tracking-[-0.01em]">
              {dish.name}
            </h3>
            <Price amount={dish.price} />
          </div>
          <Prose variant="small" className="mt-2 text-ink/70">
            {dish.description}
          </Prose>
          {meta}
        </div>
      </article>
    );
  }

  return (
    <article className={cn("group flex h-full flex-col", className)}>
      <ArchFrame
        src={dish.image}
        alt={dish.alt}
        className="aspect-3/4 w-full"
        sizes="(min-width: 1024px) 38vw, (min-width: 640px) 60vw, 100vw"
      />
      <div className="mt-6 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[clamp(1.3rem,1.8vw,1.55rem)] leading-tight tracking-[-0.015em]">
          {dish.name}
        </h3>
        <Price amount={dish.price} />
      </div>
      <Prose variant="small" className="mt-2.5 text-ink/70">
        {dish.description}
      </Prose>
      {meta}
    </article>
  );
}
