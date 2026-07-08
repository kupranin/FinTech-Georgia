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
        className="pointer-events-none absolute -right-16 top-1/2 select-none font-display text-[min(70vw,28rem)] leading-none text-white/[0.06] sm:-right-8 md:top-[40%]"
        aria-hidden="true"
      >
        ₾
      </div>

      <div className="relative mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28 md:py-32">
        <div className="motion-fade-up max-w-2xl">
          <h1
            id="hero-heading"
            className="font-display text-[2.15rem] font-bold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-[3.25rem]"
          >
            {content.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            {content.subline}
          </p>
          <div className="mt-9">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center bg-white px-6 py-3 text-sm font-medium tracking-wide text-banknote transition-colors hover:bg-paper"
            >
              {content.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
