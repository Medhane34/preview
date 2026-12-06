"use client";

import { cubicBezier, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

const editorialEase = cubicBezier(0.22, 1, 0.36, 1);

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds. Only used for short sequencing inside a section. */
  delay?: number;
  /** Travel distance in px; 0 for a pure fade. */
  y?: number;
}

/**
 * The site's one scroll move: rise + fade, once, 700ms.
 * Reduced-motion users get an instant fade with no travel.
 *
 * `motion.div`, not `m.div`: the `m` component only receives the features loaded by
 * a <LazyMotion> provider, and without one `whileInView` never arms — every wrapper
 * stayed at `opacity: 0`, which hid every image on the page below the hero.
 */
export function Reveal({ children, className, delay = 0, y = 32 }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}
      transition={{ duration: reduce ? 0.2 : 0.7, delay: reduce ? 0 : delay, ease: editorialEase }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
