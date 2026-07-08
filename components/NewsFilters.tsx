"use client";

import {
  newsCategoryLabels,
  newsFilterAllLabel,
  type NewsCategory,
} from "@/content/news";

export type NewsFilterValue = NewsCategory | "all";

const FILTERS: { value: NewsFilterValue; label: string }[] = [
  { value: "all", label: newsFilterAllLabel },
  { value: "regulation", label: newsCategoryLabels.regulation },
  { value: "open-banking", label: newsCategoryLabels["open-banking"] },
  { value: "startups", label: newsCategoryLabels.startups },
  { value: "events", label: newsCategoryLabels.events },
  { value: "ecosystem", label: newsCategoryLabels.ecosystem },
];

interface NewsFiltersProps {
  value: NewsFilterValue;
  onChange: (value: NewsFilterValue) => void;
}

export function NewsFilters({ value, onChange }: NewsFiltersProps) {
  return (
    <div
      className="flex flex-wrap gap-x-1 gap-y-2"
      role="tablist"
      aria-label="კატეგორიები"
    >
      {FILTERS.map((filter) => {
        const active = value === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(filter.value)}
            className={`focus-ring rounded px-3 py-1.5 text-sm transition-colors ${
              active
                ? "bg-banknote font-medium text-paper"
                : "text-ink/65 hover:text-banknote"
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
