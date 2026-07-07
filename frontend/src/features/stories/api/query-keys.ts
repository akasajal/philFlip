export const storiesQueryKeys = {
  all: ["stories"] as const,
  lists: () => [...storiesQueryKeys.all, "list"] as const,
  list: (page: number, size: number) => [...storiesQueryKeys.lists(), { page, size }] as const,
  detail: (slug: string) => [...storiesQueryKeys.all, "detail", slug] as const,
};
