import { cn } from "@/lib/cn";

/**
 * Woven tibeb / kilim band — the single cultural bridge to Addis.
 * Appears twice on the page: above "A Taste of Turkey" and at the footer edge.
 * Drawn from computed polygons so it needs no <pattern> id and stays SSR-safe.
 */
export function TileBand({ className }: { className?: string }) {
  const cells = Array.from({ length: 30 });

  return (
    <div className={cn("pointer-events-none select-none leading-[0]", className)} aria-hidden="true">
      <svg
        viewBox="0 0 300 18"
        preserveAspectRatio="none"
        className="block h-[18px] w-full"
        focusable="false"
      >
        <rect width="300" height="18" fill="var(--k-cream)" />
        {/* centre cobalt stripe */}
        <rect y="7" width="300" height="4" fill="var(--k-kilim-blue)" />
        {/* upper fringe — kilim red triangles */}
        {cells.map((_, i) => (
          <path
            key={`t${i}`}
            d={`M${i * 10} 0 L${i * 10 + 5} 5 L${i * 10 + 10} 0 Z`}
            fill="var(--k-kilim-red)"
            opacity={i % 2 === 0 ? 1 : 0.75}
          />
        ))}
        {/* lower fringe — saffron triangles */}
        {cells.map((_, i) => (
          <path
            key={`b${i}`}
            d={`M${i * 10} 18 L${i * 10 + 5} 13 L${i * 10 + 10} 18 Z`}
            fill="var(--k-kilim-saffron)"
            opacity={i % 2 === 0 ? 1 : 0.8}
          />
        ))}
        {/* hairlines */}
        <rect y="5.6" width="300" height="1" fill="var(--k-deep)" opacity="0.35" />
        <rect y="11.4" width="300" height="1" fill="var(--k-deep)" opacity="0.35" />
      </svg>
    </div>
  );
}
