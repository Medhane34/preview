import Image from "next/image";
import type { CSSProperties } from "react";

import { Button } from "@/components/atoms/Button";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { PlaceholderMark } from "@/components/atoms/PlaceholderMark";
import { Prose } from "@/components/atoms/Prose";
import { PageContainer } from "@/components/layouts/PageContainer";
import { hero } from "@/lib/content/home";

/** Stagger for the hero copy: four beats, 90 ms apart. */
const beat = (index: number): CSSProperties => ({ animationDelay: `${0.15 + index * 0.09}s` });

/**
 * The one full-bleed photograph. The image drifts 4.5% over ten seconds and slides at
 * 0.06 of the scroll distance (54 px over 900 px); the copy arrives in a 90 ms stagger.
 *
 * All three are CSS only — scroll timelines and keyframes — so they start before
 * hydration, cost no scroll listeners, and every element is visible if JS never runs.
 * The section is padded vertically for the parallax overscan.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[86svh] flex-col justify-end overflow-hidden bg-lapis"
    >
      <div className="u-parallax absolute inset-x-0 -top-14 -bottom-14 -z-10">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="u-hero-drift object-cover object-center"
        />
      </div>
      {/*
       * One gradient, from the lapis ink up so the type always has ground, but it
       * clears to transparent at the top so the photograph reads as an image rather
       * than a tinted block.
       */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-lapis from-8% via-lapis/60 via-50% to-lapis/20"
      />

      <PageContainer className="relative z-10 pb-10 pt-24 sm:pb-16 sm:pt-36 lg:pb-20">
        <div className="max-w-3xl text-cream">
          <div className="u-rise" style={beat(0)}>
            <Eyebrow tone="cream">{hero.eyebrow}</Eyebrow>
          </div>
          <div className="u-rise" style={beat(1)}>
            <Heading as="h1" size="display" className="mt-5 text-cream" id="hero-title">
              {hero.title}
            </Heading>
          </div>
          <div className="u-rise" style={beat(2)}>
            <Prose variant="lead" className="mt-7 max-w-xl text-cream/80">
              {hero.supporting}
            </Prose>
          </div>
          <div className="u-rise mt-9 flex flex-wrap items-center gap-3" style={beat(3)}>
            <Button href="#reserve" size="lg">
              {hero.primaryCta}
            </Button>
            <Button
              href="#menu"
              variant="outline"
              size="lg"
              className="border-cream/35 text-cream hover:border-cream hover:text-cream"
            >
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/20 pt-5">
          <p className="flex items-center gap-2.5 font-sans text-[0.7rem] uppercase tracking-[0.18em] text-cream/70">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-teal opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal" />
            </span>
            {hero.status}
            <PlaceholderMark className="border-cream/25 text-cream/50" />
          </p>

          <div className="hidden items-center gap-4 sm:flex">
            <p className="font-sans text-[0.7rem] uppercase tracking-[0.18em] text-cream/45">
              Bole · Addis Ababa
            </p>
            <span className="flex items-center gap-2" aria-hidden="true">
              <span className="block h-7 w-px overflow-hidden bg-cream/20">
                <span className="u-cue block h-full w-px bg-cream/70" />
              </span>
              <span className="font-sans text-[0.56rem] uppercase tracking-[0.22em] text-cream/40">
                Scroll
              </span>
            </span>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
