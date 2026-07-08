import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import type { Content } from "@/content/types";

interface LanguageSwitcherProps {
  locale: Locale;
  labels: Content["languageSwitcher"];
  className?: string;
  /** `onDark` for ink footer surfaces */
  variant?: "default" | "onDark";
}

export function LanguageSwitcher({
  locale,
  labels,
  className = "",
  variant = "default",
}: LanguageSwitcherProps) {
  const kaActive = locale === "ka";
  const enActive = locale === "en";

  const inactive =
    variant === "onDark"
      ? "text-paper/55 hover:text-white"
      : "text-ink/60 hover:text-ink";
  const active =
    variant === "onDark"
      ? "font-semibold text-white"
      : "font-semibold text-banknote";
  const divider = variant === "onDark" ? "text-paper/30" : "text-sand";

  return (
    <nav
      className={`inline-flex items-center gap-1 text-sm tracking-wide ${className}`}
      aria-label={labels.ariaLabel}
    >
      <a
        href={localePath("ka")}
        lang="ka"
        hrefLang="ka"
        className={`focus-ring rounded px-2 py-1 transition-colors ${
          kaActive ? active : inactive
        }`}
        aria-current={kaActive ? "page" : undefined}
      >
        {labels.ka}
      </a>
      <span className={divider} aria-hidden="true">
        /
      </span>
      <a
        href={localePath("en")}
        lang="en"
        hrefLang="en"
        className={`focus-ring rounded px-2 py-1 transition-colors ${
          enActive ? active : inactive
        }`}
        aria-current={enActive ? "page" : undefined}
      >
        {labels.en}
      </a>
    </nav>
  );
}
