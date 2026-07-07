import { Skeleton } from "@/components/ui/skeleton";

export function QuoteListSkeleton() {
  return (
    <div className="grid gap-4">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="rounded-md border border-border bg-background p-5 shadow-sm"
        >
          <div className="space-y-4">
            <Skeleton strong className="h-5 w-11/12" />
            <Skeleton strong className="h-5 w-8/12" />
            <Skeleton className="h-4 w-44" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-24" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
