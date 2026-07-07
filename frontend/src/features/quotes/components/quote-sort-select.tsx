"use client";

import { ArrowDownUp } from "lucide-react";

import { QUOTE_SORT_OPTIONS } from "@/features/quotes/constants";

type QuoteSortSelectProps = {
  value: string;
  onChange: (value: string) => void;
};

export function QuoteSortSelect({ value, onChange }: QuoteSortSelectProps) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <ArrowDownUp className="size-4 text-muted-foreground" aria-hidden="true" />
      <span className="font-medium">Sort</span>
      <select
        className="h-10 rounded-md border border-border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {QUOTE_SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
