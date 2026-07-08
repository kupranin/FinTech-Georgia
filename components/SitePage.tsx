import type { Locale } from "@/lib/site";
import type { Content } from "@/content/types";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { NewsSection } from "./NewsSection";
import { WhatIsFintech } from "./WhatIsFintech";
import { WhyItMatters } from "./WhyItMatters";
import { GovernmentSupport } from "./GovernmentSupport";
import { About } from "./About";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

interface SitePageProps {
  content: Content;
  locale: Locale;
}

export function SitePage({ content, locale }: SitePageProps) {
  return (
    <>
      <Header content={content} locale={locale} />
      <main>
        <Hero content={content.hero} />
        <WhatIsFintech content={content.whatIsFintech} />
        <WhyItMatters content={content.whyItMatters} />
        <GovernmentSupport content={content.governmentSupport} />
        <About content={content.about} />
        <Contact content={content.contact} />
        <NewsSection />
      </main>
      <Footer content={content} locale={locale} />
    </>
  );
}
