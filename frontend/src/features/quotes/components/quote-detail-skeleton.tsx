import { Skeleton } from "@/components/ui/skeleton";

export function QuoteDetailSkeleton() {
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <div className="space-y-6">
        <Skeleton className="h-4 w-20" />
        <Skeleton strong className="h-12 w-full" />
        <Skeleton strong className="h-12 w-10/12" />
      </div>
      <div className="grid gap-6 border-y border-border py-6 sm:grid-cols-2">
        <div className="space-y-3">
          <Skeleton className="h-4 w-20" />
          <Skeleton strong className="h-7 w-40" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-4 w-20" />
          <Skeleton strong className="h-7 w-48" />
        </div>
      </div>
      <Skeleton className="h-28 w-full" />
    </div>
  );
}
