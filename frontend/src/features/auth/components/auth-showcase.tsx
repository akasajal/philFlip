import Link from "next/link";
import { BookOpen, Compass, Sparkles } from "lucide-react";

interface AuthShowcaseProps {
  quote: {
    text: string;
    author: string;
    work?: string;
  };
}

export function AuthShowcase({ quote }: AuthShowcaseProps) {
  return (
    <div className="relative hidden w-full flex-col justify-between overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-card via-card/80 to-primary/5 p-8 shadow-sm md:flex md:w-1/2 lg:p-10">
      {/* Subtle decorative watermark */}
      <div className="pointer-events-none absolute -right-8 -top-8 font-serif text-[180px] font-black text-primary/5 select-none">
        Φ
      </div>

      <div className="space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-serif text-xl font-bold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground font-serif text-sm font-bold shadow-xs">
            Φ
          </span>
          <span>PhilFlip</span>
        </Link>

        {/* Featured Meditation */}
        <div className="space-y-4 pt-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-0.5 text-xs font-semibold tracking-wider text-primary uppercase">
            <Sparkles className="size-3" />
            Meditation of the Day
          </span>

          <blockquote className="space-y-2">
            <p className="font-serif text-xl font-medium leading-relaxed italic text-foreground sm:text-2xl">
              &ldquo;{quote.text}&rdquo;
            </p>
            <footer className="text-sm font-medium text-primary">
              &mdash; {quote.author}
              {quote.work && (
                <cite className="font-normal text-muted-foreground not-italic">
                  , {quote.work}
                </cite>
              )}
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Feature Pills */}
      <div className="space-y-3 pt-10 border-t border-border/60">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Platform Architecture
        </p>
        <div className="grid gap-2.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <BookOpen className="size-3.5 text-primary shrink-0" />
            <span>Curate personal reading lists from 110+ canonical treatises.</span>
          </div>
          <div className="flex items-center gap-2">
            <Compass className="size-3.5 text-primary shrink-0" />
            <span>Explore 70+ paradoxes, parables, and historical timelines.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
