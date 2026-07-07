export const authQueryKeys = {
  all: ["auth"] as const,
  me: () => [...authQueryKeys.all, "me"] as const,
  bookmarks: () => [...authQueryKeys.all, "bookmarks"] as const,
};
