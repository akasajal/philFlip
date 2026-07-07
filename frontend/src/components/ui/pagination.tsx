import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PaginationMeta } from "@/types/api";

type PaginationProps = {
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
  itemLabel?: string;
  className?: string;
};

export function Pagination({
  pagination,
  onPageChange,
  itemLabel,
  className,
}: PaginationProps) {
  const total = `${pagination.total}${itemLabel ? ` ${itemLabel}` : ""}`;

  return (
    <div
      className={cn(
        "flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <p className="text-sm text-muted-foreground">
        Page {pagination.page} of {Math.max(pagination.pages, 1)} · {total}
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="secondary"
          disabled={!pagination.has_previous}
          onClick={() => onPageChange(pagination.page - 1)}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Previous
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={!pagination.has_next}
          onClick={() => onPageChange(pagination.page + 1)}
        >
          Next
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
