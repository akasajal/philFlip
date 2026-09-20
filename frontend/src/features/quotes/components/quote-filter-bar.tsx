"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { Filter, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuthors } from "@/features/authors/hooks/use-authors";
import { useThemes } from "@/features/themes/hooks/use-themes";
import type { QuoteFilterValues } from "@/features/quotes/types/quote-filters";

type QuoteFilterBarProps = {
  filters: QuoteFilterValues;
  onApply: (values: QuoteFilterValues) => void;
  onReset: () => void;
};

export function QuoteFilterBar({
  filters,
  onApply,
  onReset,
}: QuoteFilterBarProps) {
  const { handleSubmit, register, reset } = useForm<QuoteFilterValues>({
    values: filters,
  });

  const { data: authorsData } = useAuthors({ page: 1, size: 100 });
  const { data: themesData } = useThemes();

  const sortedAuthors = useMemo(() => {
    return [...(authorsData?.items ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  }, [authorsData?.items]);

  const sortedThemes = useMemo(() => {
    return [...(themesData?.items ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  }, [themesData?.items]);

  function handleReset() {
    reset({
      author: "",
      theme: "",
      language: "",
      verified: "all",
    });
    onReset();
  }

  const hasActiveFilters = Boolean(
    filters.author || filters.theme || filters.language || (filters.verified && filters.verified !== "all")
  );

  return (
    <form
      className="grid gap-3.5 rounded-2xl border border-border/80 bg-surface/70 p-4 sm:p-5 shadow-xs backdrop-blur-xs md:grid-cols-[1.3fr_1.3fr_1fr_130px_auto]"
      onSubmit={handleSubmit(onApply)}
    >
      {/* Author Select */}
      <label className="grid gap-1.5 text-xs font-semibold text-muted-foreground">
        <span>Thinker / Author</span>
        <select
          className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary truncate transition-colors"
          {...register("author")}
        >
          <option value="">All Thinkers</option>
          {sortedAuthors.map((a) => (
            <option key={a.slug} value={a.slug}>
              {a.name}
            </option>
          ))}
        </select>
      </label>

      {/* Theme Select */}
      <label className="grid gap-1.5 text-xs font-semibold text-muted-foreground">
        <span>Philosophical Theme</span>
        <select
          className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary truncate transition-colors"
          {...register("theme")}
        >
          <option value="">All Themes</option>
          {sortedThemes.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.name}
            </option>
          ))}
        </select>
      </label>

      {/* Language Select */}
      <label className="grid gap-1.5 text-xs font-semibold text-muted-foreground">
        <span>Language</span>
        <select
          className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          {...register("language")}
        >
          <option value="">All Languages</option>
          <option value="English">English</option>
          <option value="Ancient Greek">Ancient Greek</option>
          <option value="Latin">Latin</option>
          <option value="German">German</option>
          <option value="French">French</option>
          <option value="Chinese">Classical Chinese</option>
          <option value="Sanskrit">Sanskrit</option>
          <option value="Arabic">Classical Arabic</option>
        </select>
      </label>

      {/* Verification Select */}
      <label className="grid gap-1.5 text-xs font-semibold text-muted-foreground">
        <span>Authenticity</span>
        <select
          className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          {...register("verified")}
        >
          <option value="all">All</option>
          <option value="true">Verified</option>
          <option value="false">Unverified</option>
        </select>
      </label>

      {/* Action Buttons */}
      <div className="flex items-end gap-2 pt-1">
        <Button type="submit" className="h-10 rounded-xl px-4 text-xs font-semibold">
          <Filter className="size-3.5 mr-1" />
          Filter
        </Button>
        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            onClick={handleReset}
            className="h-10 rounded-xl px-3 text-xs text-muted-foreground hover:text-foreground"
            title="Reset filters"
          >
            <RotateCcw className="size-3.5" />
          </Button>
        )}
      </div>
    </form>
  );
}
