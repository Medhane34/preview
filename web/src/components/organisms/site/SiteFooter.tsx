import Link from "next/link";

import { Rosette } from "@/components/atoms/PatternRule";
import { TileBand } from "@/components/atoms/TileBand";
import { PageContainer } from "@/components/layouts/PageContainer";
import { navLinks, site } from "@/lib/content/home";

export function SiteFooter() {
  return (
    <footer className="relative bg-lapis text-cream">
      <TileBand />

      <PageContainer className="py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Rosette className="h-4 w-4 text-brass" />
              <span className="font-display text-[1.35rem] tracking-[-0.015em]">{site.name}</span>
            </div>
            <p className="mt-4 max-w-xs font-sans text-[0.9rem] leading-relaxed text-cream/60">
              {site.fullName}. Charcoal, meze and long tables in the heart of {site.city}.
            </p>
          </div>

          <nav className="lg:col-span-3" aria-label="Footer">
            <h2 className="font-sans text-[0.6rem] uppercase tracking-[0.24em] text-cream/45">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-[0.88rem] text-cream/75 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#reserve"
                  className="font-sans text-[0.88rem] text-cream/75 transition-colors hover:text-cream"
                >
                  Reservations
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="font-sans text-[0.6rem] uppercase tracking-[0.24em] text-cream/45">
              Visit
            </h2>
            <address className="mt-5 space-y-2 font-sans text-[0.88rem] not-italic text-cream/75">
              <p>{site.address}</p>
              <p>{site.addressNote}</p>
              <p>
                <a href={site.phoneHref} className="transition-colors hover:text-cream">
                  {site.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-cream"
                >
                  {site.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[0.7rem] tracking-[0.06em] text-cream/40">
            © {new Date().getFullYear()} {site.fullName}
          </p>
          <p className="font-sans text-[0.7rem] tracking-[0.12em] text-cream/35">
            Preview build · placeholder content
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
