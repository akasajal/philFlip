import { Skeleton } from "@/components/ui/skeleton";

export function ThemeDetailSkeleton() {
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <div className="space-y-6">
        <Skeleton className="h-4 w-16" />
        <Skeleton strong className="h-12 w-2/3" />
      </div>
      <div className="space-y-3">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-24 w-full" />
      </div>
    </div>
  );
}
