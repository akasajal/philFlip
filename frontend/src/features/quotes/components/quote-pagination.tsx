import { Pagination } from "@/components/ui/pagination";
import type { PaginationMeta } from "@/types/api";

type QuotePaginationProps = {
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
};

export function QuotePagination({ pagination, onPageChange }: QuotePaginationProps) {
  return (
    <Pagination pagination={pagination} onPageChange={onPageChange} itemLabel="quotes" />
  );
}
