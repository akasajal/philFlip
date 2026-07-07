export function SearchFilters() {
  return (
    <div className="mx-auto flex max-w-3xl flex-wrap gap-2">
      {["Quotes", "Authors", "Themes"].map((label) => (
        <span
          key={label}
          className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-muted-foreground"
        >
          {label}
        </span>
      ))}
    </div>
  );
}
