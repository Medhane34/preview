import { MarketingTemplate } from "@/components/templates/MarketingTemplate";
import { ExperienceSection } from "@/components/organisms/sections/ExperienceSection";
import { FinalCtaSection } from "@/components/organisms/sections/FinalCtaSection";
import { FindUsSection } from "@/components/organisms/sections/FindUsSection";
import { HeroSection } from "@/components/organisms/sections/HeroSection";
import { MenuSection } from "@/components/organisms/sections/MenuSection";
import { ShareTableSection } from "@/components/organisms/sections/ShareTableSection";
import { SignatureDishesSection } from "@/components/organisms/sections/SignatureDishesSection";
import { TasteOfTurkeySection } from "@/components/organisms/sections/TasteOfTurkeySection";
import { TestimonialsSection } from "@/components/organisms/sections/TestimonialsSection";
import { TrustStrip } from "@/components/organisms/sections/TrustStrip";

/** Keeps the "Today" row honest without shipping any client JS. */
export const revalidate = 3600;

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

function addisWeekdayIndex() {
  const short = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Addis_Ababa",
    weekday: "short",
  }).format(new Date());

  const index = WEEKDAYS.indexOf(short as (typeof WEEKDAYS)[number]);
  return index === -1 ? undefined : index;
}

export default function HomePage() {
  return (
    <MarketingTemplate>
      <HeroSection />
      <TrustStrip />
      <SignatureDishesSection />
      <MenuSection />
      <TasteOfTurkeySection />
      <ExperienceSection />
      <ShareTableSection />
      <TestimonialsSection />
      <FindUsSection todayIndex={addisWeekdayIndex()} />
      <FinalCtaSection />
    </MarketingTemplate>
  );
}
