"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";

import { ArchFrame } from "@/components/atoms/ArchFrame";
import { PlaceholderMark } from "@/components/atoms/PlaceholderMark";
import { Price } from "@/components/atoms/Price";
import { Tag } from "@/components/atoms/Tag";
import { menuCategories } from "@/lib/content/menu";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Course selector — one tab per menu category, the active course revealed underneath.
 *
 * Disclosure is real tabs: roving tabindex, Arrow/Home/End, `aria-selected` and a
 * labelled panel. Only the active panel is mounted, so a 40-item menu costs one
 * course of images at a time. The active pill is a shared layout element, so it
 * travels between tabs instead of two buttons cross-fading.
 */
export function MenuTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduce = useReducedMotion();
  const category = menuCategories[active];

  function select(index: number, moveFocus = false) {
    const next = (index + menuCategories.length) % menuCategories.length;
    setActive(next);
    if (moveFocus) {
      tabs.current[next]?.focus();
      tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "center" });
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        select(index + 1, true);
        break;
      case "ArrowLeft":
        event.preventDefault();
        select(index - 1, true);
        break;
      case "Home":
        event.preventDefault();
        select(0, true);
        break;
      case "End":
        event.preventDefault();
        select(menuCategories.length - 1, true);
        break;
    }
  }

  return (
    <div>
      <div className="relative">
        <div
          role="tablist"
          aria-label="Menu courses"
          className="-mx-5 -mt-1 flex snap-x gap-2 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {menuCategories.map((cat, index) => {
            const selected = index === active;
            return (
              <button
                key={cat.id}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`menu-tab-${cat.id}`}
                aria-selected={selected}
                aria-controls={`menu-panel-${cat.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "relative isolate shrink-0 snap-start rounded-full border px-4 py-2.5 font-sans text-[0.72rem] uppercase tracking-[0.14em]",
                  "transition-[background-color,border-color,color] duration-300 ease-editorial",
                  selected
                    ? "border-transparent text-cream"
                    : "border-ink/15 bg-paper text-ink/70 hover:border-ink/40 hover:text-ink",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="menu-pill"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-lapis"
                    transition={reduce ? { duration: 0 } : { duration: 0.42, ease }}
                  />
                ) : null}
                <span className="relative">{cat.label}</span>
              </button>
            );
          })}
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-surface-2 to-transparent sm:hidden"
        />
      </div>

      <div
        role="tabpanel"
        id={`menu-panel-${category.id}`}
        aria-labelledby={`menu-tab-${category.id}`}
        tabIndex={0}
        className="mt-8 rounded-card outline-offset-4"
      >
        <motion.div
          key={category.id}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="grid gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-5">
            <div className="group">
              <ArchFrame
                src={category.image}
                alt={category.imageAlt}
                arch={false}
                className="aspect-4/5 w-full lg:aspect-4/5"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
            </div>
            <p className="mt-5 max-w-sm font-sans text-[0.82rem] leading-relaxed text-ink/65">
              {category.note}
            </p>
            <p className="mt-3 flex items-center gap-2 font-sans text-[0.6rem] uppercase tracking-[0.16em] text-muted">
              {category.items.length} dishes
              <PlaceholderMark />
            </p>
          </div>

          <ul className="lg:col-span-7">
            {category.items.map((item, index) => (
              <motion.li
                key={item.name}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease, delay: reduce ? 0 : index * 0.045 }}
                className="group border-b border-line py-5 first:pt-0 last:border-0"
              >
                <div className="flex items-baseline gap-4">
                  <h3 className="font-display text-[1.22rem] leading-snug tracking-[-0.01em] transition-colors duration-300 group-hover:text-cobalt">
                    {item.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 origin-left bg-line transition-[background-color,transform] duration-500 ease-editorial group-hover:scale-y-[2] group-hover:bg-brass/60"
                  />
                  <Price amount={item.price} />
                </div>
                <p className="mt-1.5 max-w-lg font-sans text-[0.85rem] leading-relaxed text-ink/65">
                  {item.description}
                </p>
                {item.tag || item.dietary?.length ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {item.tag ? <Tag tone="cobalt">{item.tag}</Tag> : null}
                    {item.dietary?.map((diet) => (
                      <Tag key={diet} tone="outline">
                        {diet}
                      </Tag>
                    ))}
                  </div>
                ) : null}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
