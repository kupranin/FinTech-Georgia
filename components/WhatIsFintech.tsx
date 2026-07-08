import type { Content } from "@/content/types";

interface WhatIsFintechProps {
  content: Content["whatIsFintech"];
}

export function WhatIsFintech({ content }: WhatIsFintechProps) {
  return (
    <section
      className="border-b border-sand/60"
      aria-labelledby="what-heading"
    >
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-medium tracking-[0.14em] text-sand uppercase">
          {content.eyebrow}
        </p>
        <h2
          id="what-heading"
          className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          {content.title}
        </h2>
        <div className="mt-6 max-w-2xl space-y-5 text-base leading-relaxed text-ink/80 sm:text-lg">
          {content.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
