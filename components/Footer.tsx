import Image from "next/image";
import { FACEBOOK_URL, type Locale } from "@/lib/site";
import type { Content } from "@/content/types";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface FooterProps {
  content: Content;
  locale: Locale;
}

export function Footer({ content, locale }: FooterProps) {
  return (
    <footer className="border-t border-banknote bg-banknote text-paper">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-7 sm:flex-row sm:items-center sm:px-8 sm:py-8">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-white p-1">
            <Image
              src="/logo-fg.png"
              alt=""
              width={28}
              height={28}
              className="h-6 w-6"
            />
          </span>
          <p className="text-xs text-paper/70 sm:text-sm">{content.footer.copyright}</p>
        </div>

        <div className="flex items-center gap-5">
          <LanguageSwitcher
            locale={locale}
            labels={content.languageSwitcher}
            variant="onDark"
          />
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded text-paper/60 transition-colors hover:text-white"
            aria-label="Facebook"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.4V9.84c0-2.37 1.41-3.68 3.57-3.68 1.03 0 2.12.18 2.12.18v2.33h-1.2c-1.18 0-1.55.73-1.55 1.48v1.78h2.64l-.42 2.91h-2.22V22c4.78-.75 8.44-4.91 8.44-9.93z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
