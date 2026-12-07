"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/atoms/Button";
import { Rosette } from "@/components/atoms/PatternRule";
import { PageContainer } from "@/components/layouts/PageContainer";
import { NavLink } from "@/components/molecules/NavLink";
import { MobileNav } from "@/components/organisms/site/MobileNav";
import { ThemeSwitch } from "@/components/ui/shared/ThemeSwitch";
import { navLinks, site } from "@/lib/content/home";
import { cn } from "@/lib/cn";

const SECTION_IDS = navLinks.map((link) => link.href.replace("#", ""));

/**
 * Sticky chrome with two pieces of state:
 * - compacts after 80px of scroll (height + logo step down), re-rendering only when
 *   the threshold is crossed rather than on every scroll frame,
 * - the section in the middle of the viewport marked in the nav via one observer.
 * The bottom progress hairline is a CSS scroll timeline, so it costs no JavaScript.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const scrolledRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 80;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => Boolean(element),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-paper/85 backdrop-blur-md transition-colors duration-500",
        scrolled ? "border-line" : "border-line/70",
      )}
    >
      <PageContainer
        className={cn(
          "flex items-center justify-between gap-3 transition-[height] duration-500 ease-editorial sm:gap-6",
          scrolled ? "h-14 sm:h-16" : "h-16 sm:h-[4.5rem]",
        )}
      >
        <Link href="#top" className="group flex items-center gap-3" aria-label="Grand Kubi — back to top">
          <Rosette className="h-4 w-4 shrink-0 text-cobalt transition-transform duration-500 ease-editorial group-hover:rotate-45" />
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-display tracking-[-0.015em] transition-[font-size] duration-500 ease-editorial",
                scrolled ? "text-[1.05rem]" : "text-[1.15rem]",
              )}
            >
              {site.name}
            </span>
            <span
              className={cn(
                "font-sans text-[0.52rem] uppercase tracking-[0.26em] text-muted transition-[opacity,margin] duration-500",
                scrolled ? "mt-0.5 opacity-70" : "mt-1 opacity-100",
              )}
            >
              Turkish · Addis Ababa
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href} active={active === link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeSwitch className="hidden sm:inline-flex" />
          <a
            href={site.phoneHref}
            className="hidden font-sans text-[0.72rem] uppercase tracking-[0.18em] text-ink/55 transition-colors hover:text-ink lg:block"
          >
            Call
          </a>
          <Button href="#reserve">Reserve</Button>
          <MobileNav />
        </div>
      </PageContainer>

      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-line/50">
        <span className="u-scroll-progress block h-full w-full origin-left bg-cobalt/70" />
      </span>
    </header>
  );
}
