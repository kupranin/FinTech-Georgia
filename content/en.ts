import type { Content } from "./types";
import { SITE_NAME } from "@/lib/site";

export const contentEn: Content = {
  meta: {
    title: `${SITE_NAME} — Fintech in Georgia`,
    description:
      "An independent hub following how financial technology is changing Georgia — what fintech is, why it matters, and how government supports it.",
  },
  nav: {
    about: "About",
    news: "News",
    why: "Why it matters",
    government: "Government support",
    contact: "Contact",
  },
  hero: {
    headline: "Fintech is Georgia's next chapter",
    subline:
      "An independent hub following how financial technology is changing Georgia.",
    cta: "Follow us on Facebook",
  },
  whatIsFintech: {
    eyebrow: "Introduction",
    title: "What is fintech?",
    paragraphs: [
      "Fintech — financial technology — means the digital ways we send, save, borrow, and exchange money. It is the apps and services that put banking tools in your phone or browser instead of a branch queue.",
      "You already meet it in everyday digital payments: tap-to-pay in a shop, sending money to family online, or checking your account without walking into a bank.",
      "Fintech also covers digital currency exchange, faster domestic and cross-border transfers, and lending apps where applications and decisions move more quickly than before.",
      "Simply put: fintech makes finance more accessible, faster, and more transparent — including for people who traditional banking has been hard to reach.",
    ],
  },
  whyItMatters: {
    eyebrow: "For Georgia",
    title: "Why fintech matters for Georgia",
    cards: [
      {
        title: "Financial inclusion",
        body: "Digital services can reach people and businesses outside traditional banking — in towns and villages where a branch is distant, or for anyone who needs simpler access.",
      },
      {
        title: "Saving money",
        body: "For customers, fintech often means lower fees on transfers and payments, clearer pricing, and tools that help you keep more of what you earn — without hidden costs or unnecessary trips to a branch.",
      },
      {
        title: "A growing economy",
        body: "Easier payments, saving, and credit help money move faster through shops, freelancers, and small businesses. At the same time, fintech startups create jobs and attract investment — strengthening Georgia’s economy for households and enterprises alike.",
      },
      {
        title: "Everyday convenience",
        body: "Faster payments, clearer terms, and services that sit in your phone — financial tools that feel simpler in daily life, not more opaque.",
      },
    ],
  },
  governmentSupport: {
    eyebrow: "Policy & regulation",
    title: "How the government supports fintech",
    intro:
      "In Georgia, regulators and policymakers have taken stepwise measures to support fintech — balancing trust, safety, and innovation. Below are several notable milestones (dates and wording are placeholders pending verification). Links go to National Bank of Georgia pages for further reading.",
    milestones: [
      // DRAFT: verify before publishing
      {
        date: "2019",
        title: "Regulatory sandbox",
        description:
          "A National Bank of Georgia framework allowing innovative financial products to be tested in a controlled environment.",
        href: "https://nbg.gov.ge/en/page/regulatory-laboratory",
        linkLabel: "Read more on nbg.gov.ge",
      },
      // DRAFT: verify before publishing
      {
        date: "2020–2021",
        title: "Payment services regulation",
        description:
          "Clearer rules and licensing for payment institutions and e-money providers.",
        href: "https://nbg.gov.ge/en/payment-ecosystem",
        linkLabel: "Read more on nbg.gov.ge",
      },
      // DRAFT: verify before publishing
      {
        date: "2023",
        title: "VASP / crypto registration regime",
        description:
          "Registration and oversight of virtual asset service providers to strengthen market transparency.",
        href: "https://nbg.gov.ge/en/faq/125",
        linkLabel: "Read more on nbg.gov.ge",
      },
      // DRAFT: verify before publishing
      {
        date: "2024",
        title: "Open banking steps",
        description:
          "Movement toward data-sharing and APIs that enable competition and new customer services.",
        href: "https://nbg.gov.ge/en/page/open-banking",
        linkLabel: "Read more on nbg.gov.ge",
      },
      // DRAFT: verify before publishing
      {
        date: "2025–",
        title: "Digital lari pilot",
        description:
          "Central bank initiatives exploring a digital lari (CBDC) through research and pilot work.",
        href: "https://nbg.gov.ge/en/page/financial-and-supervisory-technologies",
        linkLabel: "Read more on nbg.gov.ge",
      },
    ],
  },
  about: {
    eyebrow: "The initiative",
    title: "About the initiative",
    paragraphs: [
      "FintechGeorgia is an independent educational initiative covering the Georgian fintech ecosystem — in plain language, at the intersection of markets and policy.",
      "News, guides, and an ecosystem directory are coming soon. Until then, you can follow updates on our Facebook page.",
    ],
    facebookLabel: "Find us on Facebook",
  },
  contact: {
    eyebrow: "Stay in touch",
    title: "Contact & follow",
    emailLabel: "Email",
    facebookLabel: "Facebook",
    newsletterNote: "Coming soon: newsletter — no signup form yet.",
  },
  footer: {
    copyright: `© 2026 ${SITE_NAME}`,
  },
  languageSwitcher: {
    ka: "ქარ",
    en: "EN",
    ariaLabel: "Language",
  },
};
