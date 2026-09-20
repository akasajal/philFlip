"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar, Compass, MapPin, Sparkles } from "lucide-react";

import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { getAuthorEraInfo } from "@/features/authors/components/author-card";
import { AuthorTimeline } from "@/features/authors/components/author-timeline";
import { useAuthorBooks } from "@/features/books/hooks/use-books";
import { SaveEntityButton } from "@/features/collections/components/save-entity-button";
import type { Author } from "@/features/authors/types/author";
import { formatHistoricalLifespan, formatHistoricalYear } from "@/lib/format-year";
import { cn } from "@/lib/utils";

type AuthorDetailProps = {
  author: Author;
};

export function AuthorDetail({ author }: AuthorDetailProps) {
  const [imgError, setImgError] = useState(false);
  const eraInfo = getAuthorEraInfo(author.birth_year);
  const lifespan = formatHistoricalLifespan(author.birth_year, author.death_year);

  const { data: booksData, isLoading: isBooksLoading } = useAuthorBooks(author.slug);
  const books = booksData?.items ?? [];

  const initials = author.name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  const showImage = Boolean(author.image) && !imgError;

  return (
    <article className="mx-auto max-w-3xl space-y-12">
      {/* Navigation Breadcrumb */}
      <nav aria-label="Breadcrumb">
        <Link
          href="/authors"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to all thinkers</span>
        </Link>
      </nav>

      {/* Hero Header Section with Portrait Cameo */}
      <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
        {/* Cameo Frame */}
        <div className="relative size-28 sm:size-36 shrink-0">
          <div className="absolute -inset-2 rounded-3xl bg-primary/20 blur-xl opacity-70" />
          <div className="relative size-full overflow-hidden rounded-3xl border-2 border-border/80 bg-muted/40 shadow-lg ring-1 ring-border/50">
            {showImage ? (
              <Image
                src={author.image!}
                alt={author.name}
                fill
                sizes="144px"
                className="object-cover object-top"
                unoptimized
                onError={() => setImgError(true)}
                priority
              />
            ) : (
              <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary/20 via-primary/10 to-surface font-serif text-3xl font-bold text-primary tracking-wider select-none">
                {initials || "Φ"}
              </div>
            )}
          </div>
        </div>

        {/* Identity & Metadata */}
        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wide uppercase",
                  eraInfo.badgeClass,
                )}
              >
                {eraInfo.label}
              </span>
              <span className="font-mono text-xs text-muted-foreground/70">
                PHIL-#{author.id}
              </span>
            </div>
            <SaveEntityButton
              type="author"
              slug={author.slug}
              title={author.name}
              subtitle={eraInfo.label}
              size="sm"
            />
          </div>

          <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {author.name}
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
            {lifespan && (
              <span className="flex items-center gap-1 text-primary">
                <Calendar className="size-3.5 text-primary/70 shrink-0" />
                <span>{lifespan}</span>
              </span>
            )}
            {author.birth_place && (
              <span className="flex items-center gap-1">
                <MapPin className="size-3.5 text-muted-foreground/70 shrink-0" />
                <span>{author.birth_place}</span>
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Historical Milestones / Timeline */}
      <AuthorTimeline
        birthYear={author.birth_year}
        deathYear={author.death_year}
        birthPlace={author.birth_place}
      />

      {/* Biography */}
      {author.biography ? (
        <section className="space-y-4">
          <ReadingSectionTitle className="text-lg font-serif">
            Philosophical Biography
          </ReadingSectionTitle>
          <ReadingBody className="leading-relaxed text-foreground/90">
            {author.biography}
          </ReadingBody>
        </section>
      ) : null}

      {/* Authored Treatises & Canonical Texts */}
      <section className="space-y-4 border-t border-border/80 pt-8">
        <div className="flex items-center justify-between">
          <ReadingSectionTitle className="flex items-center gap-2 text-lg font-serif">
            <BookOpen className="size-5 text-primary" />
            <span>Authored Treatises & Works</span>
          </ReadingSectionTitle>
          <span className="font-mono text-xs text-muted-foreground">
            {books.length} {books.length === 1 ? "work recorded" : "works recorded"}
          </span>
        </div>

        {isBooksLoading ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-xl border border-border bg-card/40"
              />
            ))}
          </div>
        ) : books.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {books.map((book) => (
              <Link
                key={book.slug}
                href={`/books/${book.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border/80 bg-card/60 p-4 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:bg-card hover:shadow-md"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-primary">
                      {formatHistoricalYear(book.published_year, "Treatise")}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground/60">
                      Canonical Folio
                    </span>
                  </div>

                  <h3 className="font-serif text-base font-bold text-foreground transition-colors group-hover:text-primary line-clamp-1">
                    {book.title}
                  </h3>

                  {book.summary && (
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {book.summary}
                    </p>
                  )}
                </div>

                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-primary group-hover:underline">
                  <span>Explore treatise &rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-border/60 bg-surface/40 p-5 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">
              Direct written treatises not preserved or composed orally.
            </p>
            <p className="mt-1 text-xs">
              Philosophers such as Socrates or Epictetus taught orally; their thought
              survives through the recorded dialogues, lecture notes, and fragments of
              their students.
            </p>
          </div>
        )}
      </section>

      {/* Tradition & Intellectual Heritage */}
      <section className="space-y-3 border-t border-border/80 pt-8">
        <ReadingSectionTitle className="flex items-center gap-2 text-lg font-serif">
          <Compass className="size-5 text-primary" />
          <span>Tradition & Lineage</span>
        </ReadingSectionTitle>
        <div className="rounded-xl border border-border/60 bg-surface/40 p-5 space-y-2 text-sm">
          <p className="font-medium text-foreground">
            Historical Epoch: <span className="text-primary">{eraInfo.label}</span>
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {author.name} is a seminal figure whose inquiries helped formulate the
            foundational debates of world philosophy. Their arguments continue to be
            analyzed across ethics, epistemology, metaphysics, and political thought.
          </p>
          <div className="pt-2 flex items-center gap-2 text-xs">
            <Sparkles className="size-3.5 text-primary" />
            <Link
              href={`/quotes?author=${author.slug}`}
              className="font-semibold text-primary hover:underline"
            >
              Browse all quotes by {author.name} in the master quote catalog &rarr;
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
