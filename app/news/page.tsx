import type { Metadata } from "next";
import { contentKa } from "@/content/ka";
import { newsSectionCopy } from "@/content/news";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NewsPageContent } from "@/components/NewsPageContent";
import { SetHtmlLang } from "@/components/SetHtmlLang";
import { BASE_URL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `${newsSectionCopy.pageTitle} — ${SITE_NAME}`,
  description: newsSectionCopy.pageDescription,
  alternates: {
    canonical: "/news",
  },
  openGraph: {
    title: `${newsSectionCopy.pageTitle} — ${SITE_NAME}`,
    description: newsSectionCopy.pageDescription,
    url: `${BASE_URL}/news`,
    locale: "ka_GE",
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function NewsPage() {
  return (
    <>
      <SetHtmlLang lang="ka" />
      <Header content={contentKa} locale="ka" homeHref="/" />
      <main>
        <NewsPageContent />
      </main>
      <Footer content={contentKa} locale="ka" />
    </>
  );
}
