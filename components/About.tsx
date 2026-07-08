import { FACEBOOK_URL } from "@/lib/site";
import type { Content } from "@/content/types";

interface AboutProps {
  content: Content["about"];
}

export function About({ content }: AboutProps) {
  return (
    <section
      id="about"
      className="border-b border-sand/60"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-xs font-medium tracking-[0.14em] text-sand uppercase">
          {content.eyebrow}
        </p>
        <h2
          id="about-heading"
          className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          {content.title}
        </h2>
        <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-ink/80 sm:text-lg">
          {content.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <a
          href={FACEBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mt-8 inline-flex text-sm font-medium text-banknote underline decoration-sand underline-offset-4 transition-colors hover:text-ink"
        >
          {content.facebookLabel}
        </a>
      </div>
    </section>
  );
}
