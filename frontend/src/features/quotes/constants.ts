export const QUOTE_SORT_OPTIONS = [
  {
    label: "Newest",
    value: "-created_at",
  },
  {
    label: "Oldest",
    value: "created_at",
  },
  {
    label: "Recently updated",
    value: "-updated_at",
  },
  {
    label: "Author A-Z",
    value: "author",
  },
  {
    label: "Author Z-A",
    value: "-author",
  },
  {
    label: "Random",
    value: "random",
  },
] as const;
