import { Skeleton } from "@/components/ui/skeleton";

export function BookmarkListSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="rounded-md border border-border bg-background p-5"
        >
          <div className="space-y-3">
            <Skeleton strong className="h-4 w-full" />
            <Skeleton strong className="h-4 w-10/12" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
