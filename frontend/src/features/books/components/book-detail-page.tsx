"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar, MapPin, Sparkles, User } from "lucide-react";

import { EntityDetailPage } from "@/components/ui/entity-detail-page";
import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { useAuthor } from "@/features/authors/hooks/use-author";
import { useBook } from "@/features/books/hooks/use-books";
import { SaveEntityButton } from "@/features/collections/components/save-entity-button";
import { formatHistoricalLifespan, formatHistoricalYear } from "@/lib/format-year";
import { cn } from "@/lib/utils";

const SPECIAL_BOOK_AUTHOR_MAP: Record<string, string> = {
  "outlines-of-pyrrhonism-sextus": "sextus-empiricus",
  "zhuangzi-inner-chapters": "zhuangzi",
  "mencius-book": "mencius",
  "tao-te-ching-laozi": "laozi",
  "letters-from-a-stoic-seneca": "seneca",
  "enchiridion-epictetus": "epictetus",
  "discourses-epictetus": "epictetus",
  "critique-of-pure-reason-kant": "immanuel-kant",
  "critique-of-practical-reason-kant": "immanuel-kant",
  "groundwork-of-the-metaphysics-of-morals-kant": "immanuel-kant",
  "beyond-good-and-evil-nietzsche": "friedrich-nietzsche",
  "thus-spoke-zarathustra-nietzsche": "friedrich-nietzsche",
  "genealogy-of-morality-nietzsche": "friedrich-nietzsche",
  "birth-of-tragedy-nietzsche": "friedrich-nietzsche",
  "twilight-of-the-idols-nietzsche": "friedrich-nietzsche",
  "tractatus-logico-philosophicus-wittgenstein": "ludwig-wittgenstein",
  "philosophical-investigations-wittgenstein": "ludwig-wittgenstein",
  "being-and-time-heidegger": "martin-heidegger",
  "being-and-nothingness-sartre": "jean-paul-sartre",
  "myth-of-sisyphus-camus": "albert-camus",
  "the-stranger-camus": "albert-camus",
  "the-rebel-camus": "albert-camus",
  "the-second-sex-de-beauvoir": "simone-de-beauvoir",
  "on-liberty-mill": "john-stuart-mill",
  "utilitarianism-mill": "john-stuart-mill",
  "the-prince-machiavelli": "niccolo-machiavelli",
  "discourses-on-livy-machiavelli": "niccolo-machiavelli",
  "leviathan-hobbes": "thomas-hobbes",
  "two-treatises-of-government-locke": "john-locke",
  "essay-concerning-human-understanding-locke": "john-locke",
  "the-social-contract-rousseau": "jean-jacques-rousseau",
  "emile-rousseau": "jean-jacques-rousseau",
  "ethics-spinoza": "baruch-spinoza",
  "theologico-political-treatise-spinoza": "baruch-spinoza",
  "treatise-of-human-nature-hume": "david-hume",
  "enquiry-concerning-human-understanding-hume": "david-hume",
  "phenomenology-of-spirit-hegel": "gwf-hegel",
  "elements-of-the-philosophy-of-right-hegel": "gwf-hegel",
  "world-as-will-and-representation-schopenhauer": "arthur-schopenhauer",
  "fear-and-trembling-kierkegaard": "soren-kierkegaard",
  "either-or-kierkegaard": "soren-kierkegaard",
  "sickness-unto-death-kierkegaard": "soren-kierkegaard",
  "das-kapital-marx": "karl-marx",
  "communist-manifesto-marx-engels": "karl-marx",
};

export function resolveAuthorSlug(slug: string): string | null {
  if (SPECIAL_BOOK_AUTHOR_MAP[slug]) {
    return SPECIAL_BOOK_AUTHOR_MAP[slug];
  }
  const parts = slug.split("-");
  return parts[parts.length - 1] || null;
}

function getBookEraBadge(year: number | null): { label: string; badgeClass: string; spineColor: string } {
  const y = year ?? 0;
  if (y < 500) {
    return {
      label: "Classical Antiquity",
      badgeClass: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25",
      spineColor: "border-l-amber-500",
    };
  }
  if (y < 1500) {
    return {
      label: "Medieval & Scholastic",
      badgeClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25",
      spineColor: "border-l-emerald-500",
    };
  }
  if (y < 1800) {
    return {
      label: "Enlightenment & Early Modern",
      badgeClass: "bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/25",
      spineColor: "border-l-sky-500",
    };
  }
  if (y < 1900) {
    return {
      label: "19th Century",
      badgeClass: "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/25",
      spineColor: "border-l-violet-500",
    };
  }
  return {
    label: "20th C. & Modern",
    badgeClass: "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25",
    spineColor: "border-l-rose-500",
  };
}

function BookAuthorCard({ authorSlug }: { authorSlug: string }) {
  const { data: author, isLoading } = useAuthor(authorSlug);
  const [imgError, setImgError] = useState(false);

  if (isLoading) {
    return (
      <div className="h-24 animate-pulse rounded-2xl border border-border bg-card/40 p-4" />
    );
  }

  if (!author) {
    return null;
  }

  const lifespan = formatHistoricalLifespan(author.birth_year, author.death_year);
  const showImage = Boolean(author.image) && !imgError;
  const initials = author.name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  return (
    <div className="rounded-2xl border border-border/80 bg-card/60 p-5 shadow-xs transition-all hover:border-primary/50 hover:bg-card">
      <div className="flex items-center justify-between gap-2 border-b border-border/40 pb-3 mb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <User className="size-3.5 text-primary" />
          <span>Author of this Treatise</span>
        </span>
        <span className="font-mono text-[11px] text-muted-foreground/60">
          PHIL-#{author.id}
        </span>
      </div>

      <div className="flex items-start gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-border/70 bg-muted/30 ring-1 ring-border/40">
          {showImage ? (
            <Image
              src={author.image!}
              alt={author.name}
              fill
              sizes="64px"
              className="object-cover object-top"
              unoptimized
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary/15 via-primary/5 to-surface font-serif text-base font-bold text-primary">
              {initials || "Φ"}
            </div>
          )}
        </div>

        <div className="flex-1 space-y-1">
          <h4 className="font-serif text-lg font-bold text-foreground hover:text-primary transition-colors">
            <Link href={`/authors/${author.slug}`}>{author.name}</Link>
          </h4>

          {lifespan && (
            <div className="flex items-center gap-1.5 font-mono text-xs text-primary font-medium">
              <Calendar className="size-3 text-primary/70 shrink-0" />
              <span>{lifespan}</span>
            </div>
          )}

          {author.birth_place && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground truncate">
              <MapPin className="size-3 text-muted-foreground/70 shrink-0" />
              <span>{author.birth_place}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Explore full biography & quotes</span>
        <Link
          href={`/authors/${author.slug}`}
          className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>View profile</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </div>
  );
}

type BookDetailPageProps = { slug: string };

export function BookDetailPage({ slug }: BookDetailPageProps) {
  const query = useBook(slug);
  const authorSlug = resolveAuthorSlug(slug);

  return (
    <EntityDetailPage query={query} listHref="/books" listLabel="Books">
      {(book) => {
        const era = getBookEraBadge(book.published_year);

        return (
          <article className="mx-auto max-w-3xl space-y-10">
            {/* Breadcrumb back navigation */}
            <nav aria-label="Breadcrumb">
              <Link
                href="/books"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
              >
                <ArrowLeft className="size-3.5" />
                <span>Back to all books</span>
              </Link>
            </nav>

            {/* Folio Header Section */}
            <header className={cn("space-y-4 rounded-2xl border border-border/80 bg-card/60 p-6 sm:p-8 border-l-[6px] shadow-xs", era.spineColor)}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={cn("inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wide uppercase", era.badgeClass)}>
                  {era.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground/70">
                    FOLIO-#{book.id}
                  </span>
                  <SaveEntityButton
                    type="book"
                    slug={slug}
                    title={book.title}
                    subtitle={era.label}
                    size="sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Canonical Treatise
                </p>
                <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                  {book.title}
                </h1>
              </div>

              {book.published_year != null && (
                <div className="flex items-center gap-1.5 font-mono text-xs text-primary font-medium pt-2">
                  <BookOpen className="size-3.5 text-primary/70 shrink-0" />
                  <span>Published / Composed: {formatHistoricalYear(book.published_year)}</span>
                </div>
              )}
            </header>

            {/* Author Attribution Card */}
            {authorSlug && <BookAuthorCard authorSlug={authorSlug} />}

            {/* Treatise Summary */}
            {book.summary ? (
              <section className="space-y-3 rounded-2xl border border-border/60 bg-surface/40 p-6 sm:p-7">
                <ReadingSectionTitle className="text-lg font-serif">
                  Synopsis & Core Argument
                </ReadingSectionTitle>
                <ReadingBody className="leading-relaxed text-foreground/90 font-sans">
                  {book.summary}
                </ReadingBody>
              </section>
            ) : null}

            {/* Thematic Context & Impact */}
            <section className="space-y-4 rounded-2xl border border-border/60 bg-card/40 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground font-serif">
                <Sparkles className="size-4 text-primary" />
                <span>Historical Reception & Philosophical Significance</span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                As a foundational canonical work of {era.label}, <strong className="text-foreground">{book.title}</strong> has shaped inquiries across political theory, ethics, and metaphysics for centuries. Its arguments, thought experiments, and definitions remain central to university seminars and philosophical scholarship worldwide.
              </p>
              <div className="pt-2">
                <Link
                  href={`/quotes?theme=${slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <span>Explore quotes related to this treatise &rarr;</span>
                </Link>
              </div>
            </section>
          </article>
        );
      }}
    </EntityDetailPage>
  );
}
