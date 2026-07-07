"use client";

import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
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

  function handleReset() {
    reset({
      author: "",
      theme: "",
      language: "",
      verified: "all",
    });
    onReset();
  }

  return (
    <form
      className="grid gap-3 rounded-md border border-border bg-surface p-4 md:grid-cols-[1fr_1fr_1fr_160px_auto]"
      onSubmit={handleSubmit(onApply)}
    >
      <label className="grid gap-1 text-sm">
        <span className="font-medium">Author</span>
        <input
          className="h-10 rounded-md border border-border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          placeholder="seneca"
          {...register("author")}
        />
      </label>

      <label className="grid gap-1 text-sm">
        <span className="font-medium">Theme</span>
        <input
          className="h-10 rounded-md border border-border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          placeholder="virtue"
          {...register("theme")}
        />
      </label>

      <label className="grid gap-1 text-sm">
        <span className="font-medium">Language</span>
        <input
          className="h-10 rounded-md border border-border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          placeholder="English"
          {...register("language")}
        />
      </label>

      <label className="grid gap-1 text-sm">
        <span className="font-medium">Verification</span>
        <select
          className="h-10 rounded-md border border-border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          {...register("verified")}
        >
          <option value="all">All</option>
          <option value="true">Verified</option>
          <option value="false">Unverified</option>
        </select>
      </label>

      <div className="flex items-end gap-2">
        <Button type="submit">Apply</Button>
        <Button type="button" variant="ghost" onClick={handleReset}>
          Reset
        </Button>
      </div>
    </form>
  );
}
