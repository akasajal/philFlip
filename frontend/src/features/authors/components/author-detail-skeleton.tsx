import { Skeleton } from "@/components/ui/skeleton";

export function AuthorDetailSkeleton() {
  return (
    <div className="mx-auto max-w-3xl space-y-12">
      {/* Back link skeleton */}
      <Skeleton className="h-4 w-32" />

      {/* Hero Header Skeleton */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
        <Skeleton className="size-28 sm:size-36 rounded-3xl shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="flex gap-2">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton strong className="h-10 sm:h-12 w-3/4" />
          <div className="flex gap-4">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-28" />
          </div>
        </div>
      </div>

      {/* Timeline skeleton */}
      <div className="grid gap-6 border-y border-border py-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton strong className="h-6 w-32" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton strong className="h-6 w-32" />
        </div>
      </div>

      {/* Biography skeleton */}
      <div className="space-y-3">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </div>

      {/* Books shelf skeleton */}
      <div className="space-y-4 border-t border-border pt-8">
        <Skeleton className="h-5 w-48" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-28 rounded-xl" />
          <Skeleton className="h-28 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
