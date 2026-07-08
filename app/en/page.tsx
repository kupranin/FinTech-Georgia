import type { Metadata } from "next";
import { contentEn } from "@/content/en";
import { SitePage } from "@/components/SitePage";
import { BASE_URL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: contentEn.meta.title,
  description: contentEn.meta.description,
  alternates: {
    canonical: "/en",
    languages: {
      ka: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    title: contentEn.meta.title,
    description: contentEn.meta.description,
    url: `${BASE_URL}/en`,
    locale: "en_US",
    alternateLocale: ["ka_GE"],
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: contentEn.meta.title,
    description: contentEn.meta.description,
  },
};

export default function EnglishPage() {
  return <SitePage content={contentEn} locale="en" />;
}
