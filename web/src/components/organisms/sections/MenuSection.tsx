import { Button } from "@/components/atoms/Button";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { PlaceholderMark } from "@/components/atoms/PlaceholderMark";
import { Prose } from "@/components/atoms/Prose";
import { Section } from "@/components/layouts/Section";
import { MenuTabs } from "@/components/organisms/menu/MenuTabs";
import { menuIntro } from "@/lib/content/menu";
import { site } from "@/lib/content/home";

/** The middle act: the full menu, one course at a time. */
export function MenuSection() {
  return (
    <Section
      id="menu"
      tone="linen"
      aria-labelledby="menu-title"
      className="border-y border-line"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>{menuIntro.eyebrow}</Eyebrow>
          <Heading id="menu-title" className="mt-4">
            {menuIntro.title}
          </Heading>
        </div>
        <Prose variant="small" className="max-w-sm text-ink/65 md:text-right">
          {menuIntro.intro}
        </Prose>
      </div>

      <div className="mt-10 sm:mt-12">
        <MenuTabs />
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 font-sans text-[0.66rem] uppercase tracking-[0.16em] text-muted">
          Prices in Ethiopian Birr · service included
          <PlaceholderMark />
        </p>
        <Button href={site.whatsapp} variant="outline">
          {menuIntro.cta}
          <span aria-hidden="true">→</span>
        </Button>
      </div>
    </Section>
  );
}
