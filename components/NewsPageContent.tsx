"use client";

import { useMemo, useState } from "react";
import {
  getNewsByCategory,
  newsSectionCopy,
} from "@/content/news";
import { NewsCard } from "./NewsCard";
import { NewsFilters, type NewsFilterValue } from "./NewsFilters";

export function NewsPageContent() {
  const [filter, setFilter] = useState<NewsFilterValue>("all");
  const items = useMemo(() => getNewsByCategory(filter), [filter]);

  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {newsSectionCopy.pageTitle}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
        {newsSectionCopy.pageDescription}
      </p>

      <div className="mt-10">
        <NewsFilters value={filter} onChange={setFilter} />
      </div>

      {items.length === 0 ? (
        <p className="mt-12 text-sm text-ink/60">{newsSectionCopy.emptyFilter}</p>
      ) : (
        <ul className="mt-12 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} className="h-full">
              <NewsCard item={item} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
