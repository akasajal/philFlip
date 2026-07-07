"use client";

import { Search, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

type SearchFormProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onSelectSuggestion: (value: string) => void;
  recentSearches: string[];
  suggestions: string[];
  isSuggestionsLoading?: boolean;
  onClearRecentSearches: () => void;
  onRemoveRecentSearch: (value: string) => void;
};

export function SearchForm({
  value,
  onChange,
  onSubmit,
  onSelectSuggestion,
  recentSearches,
  suggestions,
  isSuggestionsLoading = false,
  onClearRecentSearches,
  onRemoveRecentSearch,
}: SearchFormProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const showingRecent = value.trim().length === 0;
  const options = showingRecent ? recentSearches : suggestions;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Site-wide "/" shortcut: focus the search input from anywhere on the
  // search page, as long as the user isn't already typing somewhere else.
  useEffect(() => {
    function handleGlobalKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== "/") {
        return;
      }

      const target = event.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (isEditable) {
        return;
      }

      event.preventDefault();
      inputRef.current?.focus();
    }

    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => document.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  function selectOption(option: string) {
    onChange(option);
    onSelectSuggestion(option);
    setIsOpen(false);
    inputRef.current?.blur();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      if (options.length === 0) {
        return;
      }
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((previous) => (previous + 1) % options.length);
      return;
    }

    if (event.key === "ArrowUp") {
      if (options.length === 0) {
        return;
      }
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((previous) => (previous <= 0 ? options.length - 1 : previous - 1));
      return;
    }

    if (event.key === "Enter" && activeIndex >= 0 && options[activeIndex]) {
      event.preventDefault();
      selectOption(options[activeIndex]);
      return;
    }

    if (event.key === "Escape") {
      if (isOpen) {
        setIsOpen(false);
        return;
      }
      if (value.length > 0) {
        onChange("");
      } else {
        inputRef.current?.blur();
      }
    }
  }

  const activeOptionId =
    activeIndex >= 0 && options[activeIndex]
      ? `${listboxId}-option-${activeIndex}`
      : undefined;

  return (
    <div className="relative mx-auto max-w-3xl">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          setIsOpen(false);
          onSubmit();
        }}
      >
        <label className="sr-only" htmlFor="site-search">
          Search PhilFlip
        </label>
        <div className="flex items-center gap-3 rounded-md border border-border bg-background px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-ring">
          <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            id="site-search"
            type="search"
            role="combobox"
            aria-expanded={isOpen}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeOptionId}
            value={value}
            onChange={(event) => {
              onChange(event.target.value);
              setIsOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => {
              setIsOpen(true);
              setActiveIndex(-1);
            }}
            onBlur={() => {
              // Let a click on an option register before the list closes.
              window.setTimeout(() => setIsOpen(false), 120);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search virtue, Seneca, fear... (press / to focus)"
            className="h-9 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            autoComplete="off"
          />
          {value.length > 0 ? (
            <button
              type="button"
              onClick={() => {
                onChange("");
                inputRef.current?.focus();
              }}
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </form>

      {isOpen && options.length > 0 ? (
        <div
          id={listboxId}
          role="listbox"
          aria-label={showingRecent ? "Recent searches" : "Suggestions"}
          className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-md border border-border bg-background shadow-md"
        >
          <div className="flex items-center justify-between px-4 pb-1 pt-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {showingRecent ? "Recent searches" : "Suggestions"}
            </span>
            {showingRecent ? (
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={onClearRecentSearches}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                Clear
              </button>
            ) : null}
          </div>
          <ul className="pb-2">
            {options.map((option, index) => (
              <li key={option}>
                <div
                  id={`${listboxId}-option-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    selectOption(option);
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex cursor-pointer items-center justify-between px-4 py-2 text-sm ${
                    index === activeIndex
                      ? "bg-surface text-foreground"
                      : "text-muted-foreground hover:bg-surface"
                  }`}
                >
                  <span>{option}</span>
                  {showingRecent ? (
                    <button
                      type="button"
                      aria-label={`Remove "${option}" from recent searches`}
                      onMouseDown={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        onRemoveRecentSearch(option);
                      }}
                      className="text-muted-foreground/70 transition-colors hover:text-foreground"
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          {!showingRecent && isSuggestionsLoading ? (
            <p className="px-4 pb-3 text-xs text-muted-foreground">
              Loading suggestions…
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
