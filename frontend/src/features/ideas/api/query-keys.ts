export const ideasQueryKeys = {
  all: ["ideas"] as const,
  lists: () => [...ideasQueryKeys.all, "list"] as const,
  list: (page: number, size: number) => [...ideasQueryKeys.lists(), { page, size }] as const,
  detail: (slug: string) => [...ideasQueryKeys.all, "detail", slug] as const,
};
