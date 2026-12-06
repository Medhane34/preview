import Image from "next/image";

import { cn } from "@/lib/cn";

interface ArchFrameProps {
  src: string;
  alt: string;
  /**
   * Any sizing utilities — the frame has no intrinsic ratio, so the caller decides
   * (e.g. "aspect-[3/4]").
   */
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Pointed/elliptical top — the system's one image device. */
  arch?: boolean;
  /** Slow zoom on hover; requires the parent to have the `group` class. */
  zoomOnHover?: boolean;
}

export function ArchFrame({
  src,
  alt,
  className,
  imageClassName,
  sizes = "(min-width: 1024px) 45vw, 100vw",
  priority = false,
  arch = true,
  zoomOnHover = true,
}: ArchFrameProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-surface-2 transition-colors duration-500",
        arch ? "u-arch" : "rounded-(--radius-frame)",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn(
          "object-cover transition-transform duration-[900ms] ease-editorial",
          zoomOnHover && "group-hover:scale-[1.04]",
          imageClassName,
        )}
      />
    </div>
  );
}
