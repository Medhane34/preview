"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/atoms/Button";
import { ThemeSwitch } from "@/components/ui/shared/ThemeSwitch";
import { cn } from "@/lib/cn";
import { navLinks, site } from "@/lib/content/home";

import { PageContainer } from "@/components/layouts/PageContainer";

const PANEL_ID = "mobile-navigation";

const mobileLinks = [...navLinks, { label: "Reservations", href: "#reserve" }];

/**
 * Phone navigation. The nav links are hidden below `md`, so this renders the only
 * way to reach them on a phone: a disclosure trigger plus a full-height panel that
 * behaves like a dialog (focus moves in, Tab stays inside, Escape closes).
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;

    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);

    focusables()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function toggle() {
    setOpen((value) => !value);
  }

  function close(restoreFocus = false) {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  }

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-haspopup="dialog"
        aria-label={open ? "Close menu" : "Open menu"}
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center rounded-full border text-ink",
          "transition-colors duration-300 ease-editorial hover:border-cobalt hover:text-cobalt",
          open ? "border-cobalt text-cobalt" : "border-line",
        )}
      >
        <span aria-hidden="true" className="relative block h-4 w-5">
          <span
            className={cn(
              "absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ease-editorial",
              open && "translate-y-[7px] rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-[7px] h-px w-full bg-current transition-opacity duration-200",
              open && "opacity-0",
            )}
          />
          <span
            className={cn(
              "absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ease-editorial",
              open && "-translate-y-[8px] -rotate-45",
            )}
          />
        </span>
      </button>

      {open ? (
        <div
          id={PANEL_ID}
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="absolute inset-x-0 top-full z-50 flex max-h-[calc(100svh-4rem)] flex-col overflow-hidden border-t border-line bg-paper sm:max-h-[calc(100svh-4.5rem)]"
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="font-sans text-[0.58rem] uppercase tracking-[0.26em] text-muted">
              Menu
            </span>
            <button
              type="button"
              onClick={() => close(true)}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-3.5 font-sans text-[0.64rem] uppercase tracking-[0.16em] text-ink transition-colors duration-300 ease-editorial hover:border-cobalt hover:text-cobalt"
            >
              Close
              <svg aria-hidden="true" viewBox="0 0 12 12" className="h-2.5 w-2.5">
                <path
                  d="M1 1l10 10M11 1L1 11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <PageContainer className="flex-1 overflow-y-auto py-6">
            <nav aria-label="Mobile">
              <ul className="divide-y divide-line/80">
                {mobileLinks.map((link, index) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => close()}
                      className="group flex items-baseline justify-between gap-4 py-4"
                    >
                      <span className="font-display text-[1.45rem] leading-none tracking-[-0.01em] text-ink transition-colors duration-300 ease-editorial group-hover:text-cobalt">
                        {link.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-sans text-[0.56rem] uppercase tracking-[0.2em] text-muted"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 space-y-4 pb-8">
              <Button href="#reserve" size="lg" className="w-full" onClick={() => close()}>
                Reserve a Table
              </Button>

              <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
                <span className="font-sans text-[0.58rem] uppercase tracking-[0.22em] text-muted">
                  Appearance
                </span>
                <ThemeSwitch withLabel />
              </div>
              <div className="flex flex-col items-start gap-1.5 font-sans text-[0.86rem] text-ink/70">
                <a href={site.phoneHref} className="transition-colors hover:text-cobalt">
                  {site.phone}
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cobalt"
                >
                  WhatsApp us
                </a>
                <span className="text-muted">{site.addressNote}</span>
              </div>
            </div>
          </PageContainer>
        </div>
      ) : null}
    </div>
  );
}
