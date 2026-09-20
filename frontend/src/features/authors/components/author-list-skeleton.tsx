import { Skeleton } from "@/components/ui/skeleton";

export function AuthorListSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 shadow-xs"
        >
          <div className="space-y-4">
            {/* Era pill skeleton */}
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-20 rounded-full" />
              <Skeleton className="h-3 w-12" />
            </div>

            {/* Portrait + Name */}
            <div className="flex items-start gap-4">
              <Skeleton className="size-20 sm:size-22 rounded-2xl shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton strong className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </div>

            {/* Biography */}
            <div className="space-y-1.5 border-t border-border/40 pt-3">
              <Skeleton className="h-3.5 w-full" />
              <Skeleton className="h-3.5 w-5/6" />
              <Skeleton className="h-3.5 w-2/3" />
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 border-t border-border/40 pt-3 flex items-center justify-between">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}
