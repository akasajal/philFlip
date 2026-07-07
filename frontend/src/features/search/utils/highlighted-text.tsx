import { Fragment } from "react";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

type HighlightedTextProps = {
  text: string;
  query: string;
};

/**
 * Renders text with the matching portion of `query` wrapped in <mark>.
 * Falls back to plain text when there is no query or no substring match
 * (e.g. the backend matched on something other than an exact substring).
 */
export function HighlightedText({ text, query }: HighlightedTextProps) {
  const trimmedQuery = query.trim();

  if (trimmedQuery.length === 0) {
    return <>{text}</>;
  }

  const pattern = new RegExp(`(${escapeRegExp(trimmedQuery)})`, "ig");
  const parts = text.split(pattern);

  if (parts.length === 1) {
    return <>{text}</>;
  }

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === trimmedQuery.toLowerCase() ? (
          <mark
            key={index}
            className="rounded-sm bg-primary/20 text-foreground"
          >
            {part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
