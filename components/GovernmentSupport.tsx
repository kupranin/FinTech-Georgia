import type { Content } from "@/content/types";

interface GovernmentSupportProps {
  content: Content["governmentSupport"];
}

export function GovernmentSupport({ content }: GovernmentSupportProps) {
  return (
    <section
      id="government"
      className="border-b border-sand/60"
      aria-labelledby="government-heading"
    >
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-medium tracking-[0.14em] text-sand uppercase">
          {content.eyebrow}
        </p>
        <h2
          id="government-heading"
          className="mt-3 max-w-2xl font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          {content.title}
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">
          {content.intro}
        </p>

        <ol className="relative mt-12 max-w-2xl list-none space-y-0 border-l border-sand p-0 pl-0">
          {content.milestones.map((milestone) => (
            <li
              key={`${milestone.date}-${milestone.title}`}
              className="relative pb-10 pl-10 last:pb-0"
            >
              <span
                className="absolute top-0 -left-[0.7rem] font-display text-xl leading-none text-banknote"
                aria-hidden="true"
              >
                ₾
              </span>
              <time className="block text-xs font-medium tracking-[0.12em] text-sand uppercase">
                {milestone.date}
              </time>
              <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink">
                {milestone.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75 sm:text-[0.95rem]">
                {milestone.description}
              </p>
              <a
                href={milestone.href}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-3 inline-flex text-sm font-medium text-banknote underline decoration-sand underline-offset-4 transition-colors hover:text-ink"
              >
                {milestone.linkLabel}
                <span className="sr-only"> ({milestone.title})</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
