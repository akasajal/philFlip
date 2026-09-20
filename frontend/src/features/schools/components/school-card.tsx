import Link from "next/link";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import type { School } from "@/features/schools/api/schools-api";

interface SchoolCardProps {
  school: School;
}

export function SchoolCard({ school }: SchoolCardProps) {
  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card/60 p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:bg-card hover:shadow-md">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-xs font-semibold text-primary">
            <Compass className="size-3" />
            Tradition
          </span>
          <span className="font-mono text-[11px] text-muted-foreground/60">
            SCH-#{school.id}
          </span>
        </div>

        <h3 className="font-serif text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
          {school.name}
        </h3>

        {school.description && (
          <p className="text-xs leading-relaxed text-muted-foreground line-clamp-3">
            {school.description}
          </p>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-3 text-xs">
        <Link
          href={`/quotes?theme=${school.slug}`}
          className="inline-flex items-center gap-1 font-semibold text-primary transition-all group-hover:underline"
        >
          <span>Explore Quotes</span>
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
        <span className="text-[11px] text-muted-foreground/80 flex items-center gap-1">
          <Sparkles className="size-3 text-primary/70" />
          <span>Living Heritage</span>
        </span>
      </div>
    </article>
  );
}
