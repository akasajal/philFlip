import { Pagination } from "@/components/ui/pagination";
import type { PaginationMeta } from "@/types/api";

type AuthorPaginationProps = {
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
  itemLabel?: string;
};

export function AuthorPagination({
  pagination,
  onPageChange,
  itemLabel = "authors",
}: AuthorPaginationProps) {
  return (
    <Pagination
      pagination={pagination}
      onPageChange={onPageChange}
      itemLabel={itemLabel}
    />
  );
}
