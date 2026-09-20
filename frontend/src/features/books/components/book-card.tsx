import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

import { type Book } from "@/features/books/api/books-api";
import { cn } from "@/lib/utils";

export type BookEra = "all" | "antiquity" | "medieval" | "enlightenment" | "nineteenth" | "twentieth";

export function getBookEra(book: Book): {
  era: BookEra;
  label: string;
  yearDisplay: string;
  spineColor: string;
} {
  const year = book.published_year ?? 0;

  let era: BookEra = "twentieth";
  let label = "20th Century";
  let spineColor = "border-l-primary";

  if (year < 500) {
    era = "antiquity";
    label = "Classical Antiquity";
    spineColor = "border-l-amber-600 dark:border-l-amber-500";
  } else if (year < 1600) {
    era = "medieval";
    label = "Medieval & Renaissance";
    spineColor = "border-l-emerald-600 dark:border-l-emerald-500";
  } else if (year < 1800) {
    era = "enlightenment";
    label = "Enlightenment";
    spineColor = "border-l-teal-600 dark:border-l-teal-400";
  } else if (year < 1900) {
    era = "nineteenth";
    label = "19th Century";
    spineColor = "border-l-blue-600 dark:border-l-blue-400";
  }

  const yearDisplay =
    year === 0
      ? "Classical"
      : year < 0
      ? `${Math.abs(year)} BCE`
      : `${year} CE`;

  return { era, label, yearDisplay, spineColor };
}

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  const { label, yearDisplay, spineColor } = getBookEra(book);

  return (
    <article
      className={cn(
        "group flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-surface/70 shadow-xs backdrop-blur-xs transition-all duration-200",
        "border-l-[6px] hover:bg-surface hover:shadow-md hover:border-primary/40",
        spineColor,
      )}
    >
      <div className="p-5 sm:p-6 space-y-4">
        {/* Folio Metadata Header */}
        <div className="flex items-center justify-between gap-2 border-b border-border/50 pb-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
            <BookOpen className="size-3.5" />
            <span>{yearDisplay}</span>
          </span>

          <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground opacity-70">
            {label}
          </span>
        </div>

        {/* Book Title */}
        <h2 className="text-xl font-bold tracking-tight text-foreground font-serif group-hover:text-primary transition-colors">
          <Link
            href={`/books/${book.slug}`}
            className="focus:outline-none focus:underline"
          >
            {book.title}
          </Link>
        </h2>

        {/* Summary Snippet */}
        {book.summary && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {book.summary}
          </p>
        )}
      </div>

      {/* Footer / Ex-Libris Seal */}
      <div className="border-t border-border/50 px-5 py-3.5 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-1 text-[11px] text-muted-foreground opacity-60">
          <Clock className="size-3" />
          <span>Canonical Treatise</span>
        </div>

        <Link
          href={`/books/${book.slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline group-hover:translate-x-0.5 transition-transform"
        >
          <span>Read treatise</span>
          <ArrowRight className="size-3" />
        </Link>
      </div>
    </article>
  );
}
