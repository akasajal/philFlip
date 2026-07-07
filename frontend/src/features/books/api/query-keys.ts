export const booksQueryKeys = {
  all: ["books"] as const,
  lists: () => [...booksQueryKeys.all, "list"] as const,
  list: (page: number, size: number) => [...booksQueryKeys.lists(), { page, size }] as const,
  detail: (slug: string) => [...booksQueryKeys.all, "detail", slug] as const,
};
