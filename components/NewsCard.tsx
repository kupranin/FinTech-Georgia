import Image from "next/image";
import {
  formatNewsDateKa,
  newsCategoryLabels,
  type NewsItem,
} from "@/content/news";

interface NewsCardProps {
  item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
  const formattedDate = formatNewsDateKa(item.date);
  const categoryLabel = newsCategoryLabels[item.category];

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-ring group flex h-full flex-col overflow-hidden border border-sand bg-paper transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink/5">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <span className="inline-flex w-fit bg-mint/20 px-2 py-0.5 text-xs font-medium tracking-wide text-banknote">
          {categoryLabel}
        </span>
        <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-ink group-hover:text-banknote sm:text-xl">
          {item.title}
          <span
            className="ml-1.5 inline-block text-base font-normal text-sand"
            aria-hidden="true"
          >
            ↗
          </span>
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/75 sm:mt-3 sm:text-[0.95rem]">
          {item.summary}
        </p>
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-sand/60 pt-4">
          <span className="text-xs font-medium tracking-[0.12em] text-sand uppercase">
            {item.source}
          </span>
          {formattedDate ? (
            <time
              dateTime={item.date ?? undefined}
              className="text-xs text-ink/55"
            >
              {formattedDate}
            </time>
          ) : null}
        </div>
      </div>
    </a>
  );
}
