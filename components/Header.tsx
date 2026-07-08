import Image from "next/image";
import { FACEBOOK_URL, SITE_NAME, type Locale } from "@/lib/site";
import type { Content } from "@/content/types";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface HeaderProps {
  content: Content;
  locale: Locale;
  /** When set, in-page anchors are prefixed (e.g. "/" for /news). */
  homeHref?: string;
}

export function Header({ content, locale, homeHref = "" }: HeaderProps) {
  const anchor = (hash: string) =>
    homeHref ? `${homeHref}${hash}` : hash;

  const navItems = [
    { label: content.nav.about, href: anchor("#about") },
    { label: content.nav.why, href: anchor("#why") },
    { label: content.nav.government, href: anchor("#government") },
    { label: content.nav.contact, href: anchor("#contact") },
    { label: content.nav.news, href: "/news" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-sand/70 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3.5 sm:px-8">
        <a
          href={homeHref || "#top"}
          className="focus-ring flex items-center gap-2.5 rounded"
        >
          <Image
            src="/logo-fg.png"
            alt={SITE_NAME}
            width={40}
            height={40}
            className="h-9 w-9 sm:h-10 sm:w-10"
            priority
          />
          <span className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {SITE_NAME}
          </span>
        </a>

        <nav
          className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink/75 sm:order-none sm:w-auto sm:justify-center md:gap-x-5"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <a
              key={item.href + item.label}
              href={item.href}
              className="focus-ring rounded whitespace-nowrap transition-colors hover:text-banknote"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher
            locale={locale}
            labels={content.languageSwitcher}
          />
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring hidden rounded text-ink/50 transition-colors hover:text-banknote sm:inline-flex"
            aria-label="Facebook"
          >
            <FacebookIcon />
          </a>
        </div>
      </div>
    </header>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.4V9.84c0-2.37 1.41-3.68 3.57-3.68 1.03 0 2.12.18 2.12.18v2.33h-1.2c-1.18 0-1.55.73-1.55 1.48v1.78h2.64l-.42 2.91h-2.22V22c4.78-.75 8.44-4.91 8.44-9.93z" />
    </svg>
  );
}
