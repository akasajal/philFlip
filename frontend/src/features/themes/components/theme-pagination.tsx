import { Pagination } from "@/components/ui/pagination";
import type { PaginationMeta } from "@/types/api";

type ThemePaginationProps = {
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
  itemLabel?: string;
};

export function ThemePagination({
  pagination,
  onPageChange,
  itemLabel = "themes",
}: ThemePaginationProps) {
  return (
    <Pagination
      pagination={pagination}
      onPageChange={onPageChange}
      itemLabel={itemLabel}
    />
  );
}
