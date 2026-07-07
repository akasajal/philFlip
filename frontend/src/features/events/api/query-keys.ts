export const eventsQueryKeys = {
  all: ["events"] as const,
  lists: () => [...eventsQueryKeys.all, "list"] as const,
  list: (page: number, size: number) => [...eventsQueryKeys.lists(), { page, size }] as const,
  detail: (slug: string) => [...eventsQueryKeys.all, "detail", slug] as const,
};
