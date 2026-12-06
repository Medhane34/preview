"use client";

import { useState } from "react";

interface MapPanelProps {
  src: string;
  href: string;
  label: string;
  note: string;
  className?: string;
}

/**
 * Landmark map for the Visit band. The iframe is keyless and lazy, so it only costs
 * the network once someone reaches this section; a cream plate with the pin holds
 * the space until it paints, then the map fades in over it (never a white flash).
 * The caption is the escape hatch to the full Google Maps place page.
 */
export function MapPanel({ src, href, label, note, className }: MapPanelProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={
        "relative isolate aspect-4/3 overflow-hidden rounded-card border border-line bg-surface-2 shadow-lift " +
        (className ?? "")
      }
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface-2"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cobalt/10 text-cobalt">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" strokeLinejoin="round" />
            <circle cx="12" cy="10" r="2.4" />
          </svg>
        </span>
        <span className="font-sans text-[0.58rem] uppercase tracking-[0.22em] text-muted">
          Loading map
        </span>
      </div>

      <iframe
        src={src}
        title={label}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        onLoad={() => setLoaded(true)}
        className={
          "absolute inset-0 h-full w-full border-0 transition-opacity duration-700 ease-editorial " +
          (loaded ? "opacity-100" : "opacity-0")
        }
      />

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full bg-lapis/92 px-3.5 py-2 font-sans text-[0.7rem] tracking-[0.02em] text-cream shadow-lift transition-colors hover:bg-lapis"
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brass" />
        <span className="truncate">{label}</span>
        <span aria-hidden="true" className="text-cream/60">
          ↗
        </span>
        <span className="sr-only">({note}, opens in a new tab)</span>
      </a>
    </div>
  );
}
