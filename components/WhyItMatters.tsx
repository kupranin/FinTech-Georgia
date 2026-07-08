import type { Content } from "@/content/types";

interface WhyItMattersProps {
  content: Content["whyItMatters"];
}

export function WhyItMatters({ content }: WhyItMattersProps) {
  return (
    <section
      id="why"
      className="border-b border-sand/60"
      aria-labelledby="why-heading"
    >
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-medium tracking-[0.14em] text-sand uppercase">
          {content.eyebrow}
        </p>
        <h2
          id="why-heading"
          className="mt-3 max-w-2xl font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          {content.title}
        </h2>

        <ul className="mt-10 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {content.cards.map((card) => (
            <li
              key={card.title}
              className="border border-sand bg-paper p-6 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none"
            >
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-[0.95rem]">
                {card.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
