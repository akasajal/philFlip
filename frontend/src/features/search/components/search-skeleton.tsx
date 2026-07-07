import { PageShell } from "@/components/ui/page-shell";

export function SearchSkeleton() {
  return (
    <PageShell className="space-y-8">
      <div className="mx-auto max-w-3xl space-y-3 text-center">
        <div className="mx-auto h-10 w-56 animate-pulse rounded-md bg-surface-strong" />
        <div className="mx-auto h-5 w-96 max-w-full animate-pulse rounded-md bg-surface" />
      </div>
      <div className="mx-auto h-16 max-w-3xl animate-pulse rounded-md bg-surface" />
      <div className="mx-auto grid max-w-4xl gap-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-28 animate-pulse rounded-md border border-border bg-background"
          />
        ))}
      </div>
    </PageShell>
  );
}
