"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, Compass, Sparkles } from "lucide-react";

import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { getThemeBranch } from "@/features/themes/components/theme-card";
import type { Theme } from "@/features/themes/types/theme";
import { cn } from "@/lib/utils";

type ThemeDetailProps = {
  theme: Theme;
};

export function ThemeDetail({ theme }: ThemeDetailProps) {
  const { label, badgeClass, Icon } = getThemeBranch(theme);

  return (
    <article className="mx-auto max-w-3xl space-y-10">
      {/* Back Navigation */}
      <nav aria-label="Breadcrumb">
        <Link
          href="/themes"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to all philosophical themes</span>
        </Link>
      </nav>

      {/* Header Section */}
      <header className="space-y-4 rounded-2xl border border-border/80 bg-card/60 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wide uppercase",
              badgeClass,
            )}
          >
            <Icon className="size-3.5" />
            <span>{label}</span>
          </span>
          <span className="font-mono text-xs text-muted-foreground/70">
            THEME-#{theme.id}
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Philosophical Thread & Branch
          </p>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {theme.name}
          </h1>
        </div>
      </header>

      {/* Description */}
      {theme.description ? (
        <section className="space-y-3 rounded-2xl border border-border/60 bg-surface/50 p-6 sm:p-8 shadow-xs">
          <ReadingSectionTitle className="text-lg font-serif">
            Thematic Scope & Inquiries
          </ReadingSectionTitle>
          <ReadingBody className="leading-relaxed text-foreground/90 font-sans">
            {theme.description}
          </ReadingBody>
        </section>
      ) : null}

      {/* Intellectual Cross-References */}
      <section className="space-y-4 rounded-2xl border border-border/60 bg-card/40 p-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground font-serif">
          <Compass className="size-4 text-primary" />
          <span>Cross-Tradition Connections</span>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Questions of <strong className="text-foreground">{theme.name}</strong> recur throughout the history of human thought—from ancient Greek dialogues and Vedic Upanishadic meditations to Enlightenment treatises and 20th-century existentialism.
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
          <Link
            href={`/quotes?theme=${theme.slug}`}
            className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <Sparkles className="size-3 text-primary" />
            <span>Browse all quotes exploring {theme.name} &rarr;</span>
          </Link>
          <Link
            href="/books"
            className="font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
          >
            <BookOpen className="size-3 text-primary" />
            <span>Browse canonical books</span>
          </Link>
        </div>
      </section>
    </article>
  );
}
