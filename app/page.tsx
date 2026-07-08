import type { Metadata } from "next";
import { contentKa } from "@/content/ka";
import { SitePage } from "@/components/SitePage";
import { SetHtmlLang } from "@/components/SetHtmlLang";
import { BASE_URL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: contentKa.meta.title,
  description: contentKa.meta.description,
  alternates: {
    canonical: "/",
    languages: {
      ka: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    title: contentKa.meta.title,
    description: contentKa.meta.description,
    url: BASE_URL,
    locale: "ka_GE",
    alternateLocale: ["en_US"],
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: contentKa.meta.title,
    description: contentKa.meta.description,
  },
};

export default function HomePage() {
  return (
    <>
      <SetHtmlLang lang="ka" />
      <SitePage content={contentKa} locale="ka" />
    </>
  );
}
