export type PaginationMeta = {
  page: number;
  size: number;
  total: number;
  pages: number;
  has_next: boolean;
  has_previous: boolean;
};

export type PaginatedResponse<T> = {
  items: T[];
  pagination: PaginationMeta;
};
