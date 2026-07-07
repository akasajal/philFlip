import { Skeleton } from "@/components/ui/skeleton";

export function QuotePreviewSkeleton() {
  return (
    <div className="rounded-md border border-border bg-background p-5">
      <div className="space-y-4">
        <Skeleton strong className="h-5 w-11/12" />
        <Skeleton strong className="h-5 w-8/12" />
        <Skeleton className="h-4 w-40" />
      </div>
    </div>
  );
}
