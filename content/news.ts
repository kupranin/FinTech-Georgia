export type NewsCategory =
  | "regulation"
  | "open-banking"
  | "startups"
  | "events"
  | "ecosystem";

export interface NewsItem {
  id: string;
  title: string; // Georgian headline
  summary: string; // one short sentence, our own words
  source: string; // e.g. "Business Insider Georgia"
  date: string | null; // ISO "YYYY-MM-DD"; null = don't display a date
  url: string; // external link
  category: NewsCategory;
  /** Card image under /public (e.g. /news/slug.jpg) */
  image: string;
}

/** Georgian category labels — use this map only; do not hardcode elsewhere. */
export const newsCategoryLabels: Record<NewsCategory, string> = {
  regulation: "რეგულირება",
  "open-banking": "ღია ბანკინგი",
  startups: "სტარტაპები",
  events: "ღონისძიებები",
  ecosystem: "ეკოსისტემა",
};

export const newsFilterAllLabel = "ყველა";

export const newsSectionCopy = {
  title: "სიახლეები",
  viewAll: "ყველა სიახლე",
  pageTitle: "სიახლეები",
  pageDescription:
    "კურირებული პრესის მიმოხილვა — სტატიები საქართველოს ფინტექ ეკოსისტემაზე, გარე წყაროებიდან.",
  emptyFilter: "ამ კატეგორიაში სიახლეები არ არის.",
} as const;

const GEORGIAN_MONTHS = [
  "იანვარი",
  "თებერვალი",
  "მარტი",
  "აპრილი",
  "მაისი",
  "ივნისი",
  "ივლისი",
  "აგვისტო",
  "სექტემბერი",
  "ოქტომბერი",
  "ნოემბერი",
  "დეკემბერი",
] as const;

/** Format ISO date as „24 ივნისი, 2026”. Returns null when date is missing. */
export function formatNewsDateKa(iso: string | null): string | null {
  if (!iso) return null;
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return null;
  const monthName = GEORGIAN_MONTHS[month - 1];
  if (!monthName) return null;
  return `${day} ${monthName}, ${year}`;
}

export function sortNewsItems(items: NewsItem[]): NewsItem[] {
  return [...items].sort((a, b) => {
    if (a.date === null && b.date === null) return 0;
    if (a.date === null) return 1;
    if (b.date === null) return -1;
    return b.date.localeCompare(a.date);
  });
}

export function getLatestNews(limit = 6): NewsItem[] {
  return sortNewsItems(newsItems).slice(0, limit);
}

export function getNewsByCategory(
  category: NewsCategory | "all",
): NewsItem[] {
  const sorted = sortNewsItems(newsItems);
  if (category === "all") return sorted;
  return sorted.filter((item) => item.category === category);
}

export const newsItems: NewsItem[] = [
  {
    id: "gtw-tbilisi-2026",
    title:
      "Global Tech Weekend Tbilisi 2026 — საქართველო რეგიონის ტექნოლოგიურ ეპიცენტრში",
    summary:
      "19-21 ივნისს თბილისმა 10 000-ზე მეტ სტუმარს უმასპინძლა — ფინტექი ღონისძიების ერთ-ერთი მთავარი მიმართულება იყო.",
    source: "Business Insider Georgia",
    date: "2026-06-24",
    url: "https://www.businessinsider.ge/Bussines/19-21-ivniss-global-tech-weekend-tbilisi-2026-chatarda-saqartvelo-regionis-teqnologiur-epitsentrshi-37976?lng=geo",
    image: "/news/gtw-tbilisi-2026.jpg",
    category: "events",
  },
  {
    id: "nbg-best-central-bank-2026",
    title:
      "ეროვნულმა ბანკმა ინოვაციების ხელშემწყობი საუკეთესო ცენტრალური ბანკის აღიარება მოიპოვა",
    summary:
      "სებ-ი ორ საერთაშორისო ფინტექ ფორუმზე — SPRING-სა და PLUS-Forum Digital Uzbekistan-ზე — დაჯილდოვდა.",
    source: "Business Insider Georgia",
    date: "2026-05-28",
    url: "https://www.businessinsider.ge/Economic/erovnulma-bankma-saertashoriso-finteq-forumebze-inovatsiebis-khelshemtskobi-sauketeso-tsentraluri-bankis-aghiareba-moipova-36825?lng=geo",
    image: "/news/nbg-best-central-bank-2026.jpg",
    category: "regulation",
  },
  {
    id: "startup-funding-guide-2026",
    title: "სტარტაპის დაფინანსება საქართველოში: გრანტები და ფონდები",
    summary:
      "გზამკვლევი სახელმწიფო პროგრამების, საერთაშორისო ფონდებისა და ვენჩურული კაპიტალის შესახებ ქართველი დამფუძნებლებისთვის.",
    source: "IBN — Infinity Business News",
    date: "2026-05-13",
    url: "https://ibn.ge/startapis-dafinanseba-saqartveloshi-grantebi-fondebi/",
    image: "/news/startup-funding-guide-2026.jpg",
    category: "startups",
  },
  {
    id: "nbg-innovation-office",
    title: "ეროვნული ბანკის ინოვაციების ოფისის მხარდაჭერა ფინტექ სექტორს",
    summary:
      "სებ-ი IFC-სთან ერთად ღია ბანკინგის ტექნიკურ სენდბოქსს ახორციელებს და ინოვატორებს პირდაპირ კონსულტაციებს სთავაზობს.",
    source: "საქართველოს ეროვნული ბანკი",
    date: "2023-10-09",
    url: "https://nbg.gov.ge/media/news/erovnuli-bankis-inovatsiebis-opisis-mkhardachera-pintek-sektors",
    image: "/news/nbg-innovation-office.jpg",
    category: "regulation",
  },
  {
    id: "keepz-open-banking-event",
    title:
      "სებ-ი, საბანკო ასოციაცია და Keepz-ი ღია ბანკინგზე ცნობიერების ასამაღლებელ ღონისძიებას მართავენ",
    summary:
      "Keepz გახდა პირველი არასაბანკო ფინტექ კომპანია ღია ბანკინგის ლიცენზიით — ღონისძიებაზე პირველი ცოცხალი გადარიცხვაც შესრულდა.",
    source: "BFM.ge",
    date: "2024-09-13",
    url: "https://bfm.ge/news/sazogadoeba/seb-i-sabanko-asotsiatsia-da-finteq-kompania-keepz-i-ghia-bankingis-shesakheb-tsnobierebis-amaghlebis-miznit-ghonisdziebas-martaven",
    image: "/news/keepz-open-banking-event.jpg",
    category: "open-banking",
  },
  {
    id: "sulaberidze-fintech-interview",
    title:
      "„ჩვენი მიზანია ტექნოლოგიურ სფეროში მოქმედი კომპანიების ფუნდამენტური ინტერესების წარმოჩენა\" — თორნიკე სულაბერიძე",
    summary:
      "ინტერვიუ ტექნოლოგიური სექტორის ერთობლივი ინტერესებისა და უკეთესი გარემოს შექმნის შესახებ.",
    source: "Business Insider Georgia",
    date: null, // TODO: verify date on the article page
    url: "https://www.businessinsider.ge/Bussines/dghes-chveni-mizania-teqnologiur-sferoshi-moqmedi-kompaniebis-fundamenturi-interesebis-tsarmochena-radgan-gvjera-rom-ertad-bevrad-uketesi-garemos-sheqmna-shegvidzlia-tornike-sulaberidze-36363?lng=geo",
    image: "/news/sulaberidze-fintech-interview.jpg",
    category: "ecosystem",
  },
  {
    id: "open-banking-9-3m",
    title:
      "ღია ბანკინგის სერვისების ჯამურმა გამოყენებამ ბოლო ერთ წელში 9.3 მილიონს გადააჭარბა — სებ",
    summary:
      "ეროვნული ბანკის მონაცემები ღია ბანკინგის მზარდ ათვისებაზე მიუთითებს.",
    source: "Business Insider Georgia",
    date: null, // TODO: verify date on the article page
    url: "https://www.businessinsider.ge/Economic/bolo-erti-tslis-monatsemebit-ghia-bankingis-servisebis-jamurma-gamokenebam-9-3-milions-gadaacharba-seb-34228?lng=geo",
    image: "/news/open-banking-9-3m.jpg",
    category: "open-banking",
  },
  {
    id: "turnava-financial-sector",
    title:
      "„საფინანსო სექტორი დინამიურად ვითარდება და სულ უფრო მიმზიდველი ხდება ინვესტორებისთვის\" — ნათია თურნავა",
    summary:
      "ეროვნული ბანკის შეფასება საქართველოს საფინანსო სექტორის ზრდასა და საერთაშორისო ინტერესზე.",
    source: "Business Insider Georgia",
    date: null, // TODO: verify date on the article page
    url: "https://www.businessinsider.ge/Economic/saqartveloshi-safinanso-seqtori-dinamiurad-vitardeba-da-sul-ufro-mimzidveli-khdeba-saertashoriso-kompaniebisa-da-investorebistvis-natia-turnava-33611?lng=geo",
    image: "/news/turnava-financial-sector.jpg",
    category: "ecosystem",
  },
  {
    id: "nbg-fintech-strategy",
    title:
      "ეროვნულმა ბანკმა ფინტექ ასოციაციის წევრ კომპანიებს ფინტექ სტრატეგია და მარეგულირებლის ხედვა გააცნო",
    summary:
      "სებ-ის შეხვედრა ფინტექ ასოციაციასთან სექტორის განვითარების სტრატეგიაზე.",
    source: "Imedi News",
    date: null, // TODO: verify date on the article page
    url: "https://imedinews.ge/ge/ekonomika/396587/erovnulma-bankma-pinteq-asotsiatsiis-tsevr-kompaniebs-pinteq-strategia-da-maregulireblis-khedva-gaatsno",
    image: "/news/nbg-fintech-strategy.jpg",
    category: "regulation",
  },
  {
    id: "commersant-open-banking",
    title:
      "ღია ბანკინგი ფინტექ კომპანიებს ინოვაციური, მომხმარებელზე ორიენტირებული სერვისების განვითარების საშუალებას აძლევს",
    summary:
      "მიმოხილვა იმის შესახებ, თუ როგორ ხსნის ღია ბანკინგი ახალ შესაძლებლობებს ქართული ფინტექისთვის.",
    source: "Commersant",
    date: null, // TODO: verify date on the article page
    url: "https://commersant.ge/index.php/news/finances/ghia-bankingi-finteq-kompaniebs-sashualebas-adzlevs-ganavitaron-mati-inovatsiuri-midgomebi-da-momkhmareblebze-orientirebuli-servisebi",
    image: "/news/commersant-open-banking.jpg",
    category: "open-banking",
  },
  {
    id: "jeladze-singapore-fintech",
    title:
      "ეროვნული ბანკის ვიცე-პრეზიდენტმა ნინო ჯელაძემ სინგაპურის ფინტექ ფესტივალში მიიღო მონაწილეობა",
    summary:
      "საქართველოს წარმომადგენლობა მსოფლიოს ერთ-ერთ უმსხვილეს ფინტექ ღონისძიებაზე.",
    source: "პირველი არხი",
    date: null, // TODO: verify date on the article page
    url: "https://1tv.ge/news/erovnuli-bankis-vice-prezidentma-nino-jeladzem-singapuris-finteq-festivalshi-miigho-monawileoba/",
    image: "/news/jeladze-singapore-fintech.jpg",
    category: "events",
  },
  {
    id: "fintech-companies-60",
    title: "ფინტექ კომპანიების რაოდენობა 60-მდე გაიზარდა",
    summary:
      "ქართული ფინტექ ეკოსისტემის ზრდის მაჩვენებელი — რეგისტრირებული კომპანიების რაოდენობა მუდმივად იმატებს.",
    source: "BP.ge",
    date: null, // TODO: verify date on the article page
    url: "https://bp.ge/news/finansebi/finteq-kompaniebis-raodenoba-60-mde-gaizarda",
    image: "/news/fintech-companies-60.jpg",
    category: "ecosystem",
  },
];
