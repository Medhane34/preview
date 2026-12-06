import type { ReactNode } from "react";

import { PageContainer } from "@/components/layouts/PageContainer";
import { SiteFooter } from "@/components/organisms/site/SiteFooter";
import { SiteHeader } from "@/components/organisms/site/SiteHeader";
import { notice } from "@/lib/content/home";

/**
 * Page chrome for marketing routes: preview banner → header → sections → footer.
 * Pages supply organisms only; they never build their own shell.
 */
export function MarketingTemplate({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="border-b border-brass/25 bg-brass/8">
        <PageContainer className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5">
          <span className="font-sans text-[0.56rem] font-medium uppercase tracking-[0.2em] text-brass">
            Preview
          </span>
          <p className="font-sans text-[0.72rem] leading-snug text-ink/60">{notice}</p>
        </PageContainer>
      </div>

      <SiteHeader />

      <main className="flex-1">{children}</main>

      <SiteFooter />
    </>
  );
}
