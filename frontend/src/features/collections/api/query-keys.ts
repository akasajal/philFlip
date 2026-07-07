export const collectionQueryKeys = {
  all: ["collections"] as const,
  bookmarks: () => [...collectionQueryKeys.all, "bookmarks"] as const,
};
