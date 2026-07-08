import { FACEBOOK_URL } from "@/lib/site";
import type { Content } from "@/content/types";

interface HeroProps {
  content: Content["hero"];
}

export function Hero({ content }: HeroProps) {
  return (
    <section
      id="top"
      className="hero-geometry relative overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute -right-14 top-[58%] select-none font-display text-[min(78vw,28rem)] leading-none text-white/[0.06] sm:-right-8 md:top-[40%]"
        aria-hidden="true"
      >
        ₾
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-28 md:py-32">
        <div className="motion-fade-up max-w-2xl">
          <h1
            id="hero-heading"
            className="font-display text-[1.9rem] font-bold leading-[1.16] tracking-tight text-white sm:text-5xl md:text-[3.25rem]"
          >
            {content.headline}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:mt-5 sm:text-xl">
            {content.subline}
          </p>
          <div className="mt-7 sm:mt-9">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex w-full items-center justify-center bg-white px-5 py-3 text-sm font-medium tracking-wide text-banknote transition-colors hover:bg-paper sm:w-auto"
            >
              {content.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
