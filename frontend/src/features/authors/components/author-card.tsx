"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Sparkles } from "lucide-react";

import type { Author } from "@/features/authors/types/author";
import { cn } from "@/lib/utils";

type AuthorCardProps = {
  author: Author;
};

export function formatLifespan(birthYear: number | null, deathYear: number | null): string | null {
  if (birthYear === null && deathYear === null) {
    return null;
  }

  const formatYear = (y: number | null, fallback: string) => {
    if (y === null) return fallback;
    return y < 0 ? `${Math.abs(y)} BCE` : `${y} CE`;
  };

  if (birthYear !== null && deathYear !== null) {
    if (birthYear < 0 && deathYear < 0) {
      return `${Math.abs(birthYear)} – ${Math.abs(deathYear)} BCE`;
    }
    if (birthYear < 0 && deathYear >= 0) {
      return `${Math.abs(birthYear)} BCE – ${deathYear} CE`;
    }
    return `${birthYear} – ${deathYear} CE`;
  }

  return `${formatYear(birthYear, "?")} – ${formatYear(deathYear, "present")}`;
}

export function getAuthorEraInfo(birthYear: number | null): {
  label: string;
  badgeClass: string;
} {
  const birth = birthYear ?? 0;
  if (birth < 500) {
    return {
      label: "Antiquity",
      badgeClass: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25",
    };
  }
  if (birth < 1500) {
    return {
      label: "Medieval",
      badgeClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25",
    };
  }
  if (birth < 1800) {
    return {
      label: "Early Modern",
      badgeClass: "bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/25",
    };
  }
  if (birth < 1900) {
    return {
      label: "19th Century",
      badgeClass: "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/25",
    };
  }
  return {
    label: "20th C. & Modern",
    badgeClass: "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25",
  };
}

export function AuthorCard({ author }: AuthorCardProps) {
  const [imgError, setImgError] = useState(false);
  const lifespan = formatLifespan(author.birth_year, author.death_year);
  const eraInfo = getAuthorEraInfo(author.birth_year);

  // Initials for avatar fallback
  const initials = author.name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  const showImage = Boolean(author.image) && !imgError;

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xs shadow-xs transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/50 hover:bg-card hover:shadow-xl hover:shadow-primary/5">
      {/* Top Accent Line on Hover */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10" />

      {/* Ambient background glow on hover */}
      <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-primary/5 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0" />

      <div className="p-5 sm:p-6 space-y-4">
        {/* Top bar: Era Tag */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase transition-colors",
              eraInfo.badgeClass
            )}
          >
            {eraInfo.label}
          </span>
          <span className="text-[11px] font-mono font-medium text-muted-foreground/60 tracking-wider">
            PHIL-#{author.id}
          </span>
        </div>

        {/* Hero Section: Portrait & Identity */}
        <div className="flex items-start gap-4">
          {/* Portrait Cameo */}
          <div className="relative size-20 sm:size-22 shrink-0">
            {/* Ambient cameo backlight on hover */}
            <div className="absolute -inset-1 rounded-2xl bg-primary/20 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative size-full overflow-hidden rounded-2xl border border-border/80 bg-muted/30 shadow-xs ring-1 ring-border/50 transition-all duration-300 group-hover:ring-primary/50 group-hover:shadow-md">
              {showImage ? (
                <Image
                  src={author.image!}
                  alt={author.name}
                  fill
                  sizes="88px"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110"
                  unoptimized
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary/15 via-primary/5 to-surface font-serif text-lg font-bold text-primary tracking-wider select-none">
                  {initials || "Φ"}
                </div>
              )}
            </div>
          </div>

          {/* Name & Historical Context */}
          <div className="min-w-0 flex-1 space-y-1.5">
            <h2 className="text-lg sm:text-xl font-bold font-serif tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary leading-snug line-clamp-2">
              <Link
                href={`/authors/${author.slug}`}
                className="focus:outline-none focus:underline after:absolute after:inset-0 after:z-0"
              >
                {author.name}
              </Link>
            </h2>

            {lifespan && (
              <div className="flex items-center gap-1.5 font-mono text-xs text-primary/90 font-medium">
                <Calendar className="size-3 text-primary/70 shrink-0" />
                <span className="truncate">{lifespan}</span>
              </div>
            )}

            {author.birth_place && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground truncate">
                <MapPin className="size-3 text-muted-foreground/70 shrink-0" />
                <span className="truncate">{author.birth_place}</span>
              </div>
            )}
          </div>
        </div>

        {/* Biography Snippet */}
        {author.biography && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground/90 font-sans border-t border-border/40 pt-3">
            {author.biography}
          </p>
        )}
      </div>

      {/* Elevated Footer */}
      <div className="relative z-10 mt-auto border-t border-border/50 px-5 py-3.5 sm:px-6 flex items-center justify-between bg-surface/30 group-hover:bg-surface/60 transition-colors">
        <span className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70">
          <Sparkles className="size-3 text-primary/70" />
          <span>Thinker Dossier</span>
        </span>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:underline">
          <span>Explore quotes</span>
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
      </div>
    </article>
  );
}
