import { CONTACT_EMAIL, FACEBOOK_URL } from "@/lib/site";
import type { Content } from "@/content/types";

interface ContactProps {
  content: Content["contact"];
}

export function Contact({ content }: ContactProps) {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-medium tracking-[0.14em] text-sand uppercase">
          {content.eyebrow}
        </p>
        <h2
          id="contact-heading"
          className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          {content.title}
        </h2>

        <dl className="mt-10 max-w-md space-y-6">
          <div>
            <dt className="text-xs font-medium tracking-[0.12em] text-sand uppercase">
              {content.emailLabel}
            </dt>
            <dd className="mt-1.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="focus-ring break-all text-base text-ink underline decoration-sand underline-offset-4 transition-colors hover:text-banknote"
              >
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-[0.12em] text-sand uppercase">
              {content.facebookLabel}
            </dt>
            <dd className="mt-1.5">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring text-base text-ink underline decoration-sand underline-offset-4 transition-colors hover:text-banknote"
              >
                {content.facebookLabel}
              </a>
            </dd>
          </div>
        </dl>

        <p className="mt-10 max-w-md text-sm leading-relaxed text-ink/60">
          {content.newsletterNote}
        </p>
      </div>
    </section>
  );
}
