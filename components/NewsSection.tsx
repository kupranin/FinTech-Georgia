import { getLatestNews, newsSectionCopy } from "@/content/news";
import { NewsCard } from "./NewsCard";

export function NewsSection() {
  const items = getLatestNews(6);

  return (
    <section
      id="news"
      className="border-b border-sand/60"
      aria-labelledby="news-heading"
    >
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
        <h2
          id="news-heading"
          className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          {newsSectionCopy.title}
        </h2>

        <ul className="mt-10 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} className="h-full">
              <NewsCard item={item} />
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <a
            href="/news"
            className="focus-ring inline-flex text-sm font-medium text-banknote underline decoration-sand underline-offset-4 transition-colors hover:text-ink"
          >
            {newsSectionCopy.viewAll}
          </a>
        </div>
      </div>
    </section>
  );
}
