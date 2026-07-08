export const SITE_NAME = "FintechGeorgia";

export const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61591495903383";

export const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://fintechgeorgia.ge";

export const CONTACT_EMAIL = "info@fintechgeorgia.ge";

export type Locale = "ka" | "en";

export function localePath(locale: Locale): string {
  return locale === "en" ? "/en" : "/";
}

export function alternatePath(locale: Locale): string {
  return locale === "ka" ? "/en" : "/";
}
