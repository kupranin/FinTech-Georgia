export interface NavItem {
  label: string;
  href: string;
}

export interface WhyCard {
  title: string;
  body: string;
}

export interface TimelineMilestone {
  /** Placeholder dates — verify before publishing */
  date: string;
  title: string;
  description: string;
  /** Official source for further reading */
  href: string;
  linkLabel: string;
}

export interface Content {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    news: string;
    why: string;
    government: string;
    contact: string;
  };
  hero: {
    headline: string;
    subline: string;
    cta: string;
  };
  whatIsFintech: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  whyItMatters: {
    eyebrow: string;
    title: string;
    cards: WhyCard[];
  };
  governmentSupport: {
    eyebrow: string;
    title: string;
    intro: string;
    milestones: TimelineMilestone[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    facebookLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    emailLabel: string;
    facebookLabel: string;
    newsletterNote: string;
  };
  footer: {
    copyright: string;
  };
  languageSwitcher: {
    ka: string;
    en: string;
    ariaLabel: string;
  };
}
