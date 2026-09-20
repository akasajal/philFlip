import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Compass, Flame, Network } from "lucide-react";
import { ReadingSectionTitle } from "@/components/ui/typography";
import {
  getAuthorLineage,
  type AuthorLineage,
} from "@/features/authors/lib/author-lineages";

interface AuthorLineageSectionProps {
  authorSlug: string;
  authorName: string;
  eraLabel: string;
}

export function AuthorLineageSection({
  authorSlug,
  authorName,
  eraLabel,
}: AuthorLineageSectionProps) {
  const lineage: AuthorLineage | null = getAuthorLineage(authorSlug);

  return (
    <section className="space-y-4 border-t border-border/80 pt-8">
      <div className="flex items-center justify-between">
        <ReadingSectionTitle className="flex items-center gap-2 text-lg font-serif">
          <Network className="size-5 text-primary" />
          <span>Tradition & Intellectual Lineage</span>
        </ReadingSectionTitle>
        {lineage && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
            <Compass className="size-3" />
            {lineage.school}
          </span>
        )}
      </div>

      <div className="rounded-2xl border border-border/70 bg-card/50 p-6 space-y-6">
        {lineage ? (
          <>
            {/* Lineage Tree Grid */}
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Influenced By */}
              <div className="space-y-3 rounded-xl border border-border/60 bg-surface/40 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <ArrowDownRight className="size-4 text-sky-500" />
                  <span>Intellectual Predecessors (Influenced By)</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {lineage.influencedBy.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/authors/${item.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary hover:shadow-xs"
                    >
                      <span>{item.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Influenced */}
              <div className="space-y-3 rounded-xl border border-border/60 bg-surface/40 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <ArrowUpRight className="size-4 text-emerald-500" />
                  <span>Philosophical Successors (Influenced)</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {lineage.influenced.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/authors/${item.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary hover:shadow-xs"
                    >
                      <span>{item.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Theses Pills */}
            {lineage.coreTheses.length > 0 && (
              <div className="space-y-2.5 pt-2 border-t border-border/50">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Flame className="size-3.5 text-amber-500" />
                  <span>Foundational Doctrines & Inquiries</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {lineage.coreTheses.map((thesis) => (
                    <span
                      key={thesis}
                      className="inline-flex items-center rounded-md border border-border/80 bg-surface px-2.5 py-1 text-xs font-medium text-foreground/90"
                    >
                      {thesis}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-2 text-sm">
            <p className="font-medium text-foreground">
              Historical Epoch: <span className="text-primary">{eraLabel}</span>
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {authorName} is a foundational thinker whose inquiries helped formulate the
              core debates of philosophy. Their arguments continue to be analyzed across
              ethics, epistemology, metaphysics, and political thought.
            </p>
          </div>
        )}

        <div className="pt-2 flex items-center justify-between border-t border-border/40 text-xs">
          <Link
            href={`/quotes?author=${authorSlug}`}
            className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>Browse all quotes by {authorName} &rarr;</span>
          </Link>
          <Link
            href="/authors"
            className="text-muted-foreground hover:text-foreground"
          >
            View all philosophers
          </Link>
        </div>
      </div>
    </section>
  );
}
