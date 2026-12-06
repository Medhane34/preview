import { ArchFrame } from "@/components/atoms/ArchFrame";
import { cn } from "@/lib/cn";

interface ExperienceTileProps {
  index: number;
  image: string;
  alt: string;
  caption: string;
  className?: string;
}

export function ExperienceTile({ index, image, alt, caption, className }: ExperienceTileProps) {
  return (
    <figure className={cn("group", className)}>
      <ArchFrame
        src={image}
        alt={alt}
        arch={false}
        className="aspect-4/5 w-full"
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 80vw"
      />
      <figcaption className="mt-4 flex items-baseline gap-2.5 transition-transform duration-500 ease-editorial group-hover:-translate-y-1">
        <span className="font-sans text-[0.66rem] tabular-nums tracking-[0.14em] text-brass">
          {String(index).padStart(2, "0")}
        </span>
        <span className="font-sans text-[0.7rem] uppercase tracking-[0.2em] text-muted">
          {caption}
        </span>
      </figcaption>
    </figure>
  );
}
