"use client";

import { Search, X } from "lucide-react";

type ThemeFilterBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ThemeFilterBar({ value, onChange }: ThemeFilterBarProps) {
  return (
    <div className="max-w-sm">
      <label className="sr-only" htmlFor="theme-filter">
        Filter themes
      </label>
      <div className="flex items-center gap-3 rounded-md border border-border bg-background px-4 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-ring">
        <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <input
          id="theme-filter"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Filter themes..."
          className="h-6 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        {value.length > 0 ? (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Clear filter"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
