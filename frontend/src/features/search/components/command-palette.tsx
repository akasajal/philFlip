"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Calendar,
  ExternalLink,
  Lightbulb,
  Library,
  Quote,
  Scroll,
  Search,
  User,
  X,
} from "lucide-react";

import { useSearchResults } from "@/features/search/hooks/use-search-results";
import { formatHistoricalYear } from "@/lib/format-year";

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleClose = () => {
    setIsOpen(false);
    setQuery("");
    setDebouncedQuery("");
  };

  const handleOpen = () => {
    setIsOpen(true);
    setSelectedIndex(0);
  };

  // Handle Ctrl+K / Cmd+K and custom event
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) {
          handleClose();
        } else {
          handleOpen();
        }
      } else if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };

    const handleOpenEvent = () => {
      handleOpen();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("philflip_open_search", handleOpenEvent);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("philflip_open_search", handleOpenEvent);
    };
  }, [isOpen]);

  // Debounce query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const searchQuery = useSearchResults({ q: debouncedQuery });
  const results = searchQuery.data;

  // Flatten searchable results for keyboard navigation
  type NavResult = {
    id: string;
    title: string;
    subtitle?: string;
    type: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  };

  const navItems: NavResult[] = [];

  if (!debouncedQuery) {
    // Quick links when query is empty
    navItems.push(
      { id: "q1", title: "Browse Canonical Quotes", subtitle: "2,000+ meditations across history", type: "Explore", href: "/quotes", icon: Quote },
      { id: "q2", title: "Thinkers Gallery", subtitle: "Profiles & lineages of major philosophers", type: "Explore", href: "/authors", icon: User },
      { id: "q3", title: "Treatise Folio", subtitle: "Canonical philosophical texts & books", type: "Explore", href: "/books", icon: BookOpen },
      { id: "q4", title: "Paradox Codex", subtitle: "Thought experiments & philosophical dilemmas", type: "Explore", href: "/ideas", icon: Lightbulb },
      { id: "q5", title: "Philosophical Parables", subtitle: "Short stories, debates, and historical anecdotes", type: "Explore", href: "/stories", icon: Scroll },
      { id: "q6", title: "Chronological Timeline", subtitle: "Key milestones of philosophical history", type: "Explore", href: "/events", icon: Calendar },
      { id: "q7", title: "Personal Anthology", subtitle: "Your saved quotes, books, and codex", type: "Archive", href: "/collection", icon: Library },
    );
  } else if (results) {
    results.authors.slice(0, 4).forEach((a) => {
      navItems.push({
        id: `author-${a.id}`,
        title: a.name,
        subtitle: "Philosopher & Thinker",
        type: "Thinker",
        href: `/authors/${a.slug}`,
        icon: User,
      });
    });

    results.books?.slice(0, 4).forEach((b) => {
      navItems.push({
        id: `book-${b.id}`,
        title: b.title,
        subtitle: b.published_year ? `Published ${formatHistoricalYear(b.published_year)}` : "Canonical Treatise",
        type: "Book",
        href: `/books/${b.slug}`,
        icon: BookOpen,
      });
    });

    results.ideas?.slice(0, 4).forEach((i) => {
      navItems.push({
        id: `idea-${i.id}`,
        title: i.title,
        subtitle: i.description?.slice(0, 60) + "..." || "Concept",
        type: "Concept",
        href: `/ideas/${i.slug}`,
        icon: Lightbulb,
      });
    });

    results.stories?.slice(0, 3).forEach((s) => {
      navItems.push({
        id: `story-${s.id}`,
        title: s.title,
        subtitle: s.summary?.slice(0, 60) + "..." || "Parable",
        type: "Parable",
        href: `/stories/${s.slug}`,
        icon: Scroll,
      });
    });

    results.events?.slice(0, 3).forEach((e) => {
      navItems.push({
        id: `event-${e.id}`,
        title: e.title,
        subtitle: e.year_display || e.era || "Historical Milestone",
        type: "Timeline",
        href: `/events/${e.slug}`,
        icon: Calendar,
      });
    });

    results.quotes.slice(0, 4).forEach((q) => {
      navItems.push({
        id: `quote-${q.id}`,
        title: `"${q.text.slice(0, 65)}..."`,
        subtitle: `— ${q.author.name}`,
        type: "Quote",
        href: `/quotes/${q.slug}`,
        icon: Quote,
      });
    });
  }

  // Handle arrow key navigation & enter
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (navItems.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % navItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + navItems.length) % navItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = navItems[selectedIndex];
      if (target) {
        router.push(target.href);
        setIsOpen(false);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-16 sm:pt-24 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b border-border/80 px-4 py-3">
          <Search className="size-5 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search thinkers, treatises, paradoxes, parables, quotes..."
            className="w-full bg-transparent px-3 text-sm sm:text-base text-foreground placeholder:text-muted-foreground outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              ESC
            </kbd>
          )}
        </div>

        {/* Results / Navigation Body */}
        <div className="max-h-[60vh] overflow-y-auto p-2 [scrollbar-width:thin]">
          {searchQuery.isLoading && debouncedQuery && (
            <div className="py-8 text-center text-xs text-muted-foreground">
              Searching across 7 philosophical dimensions…
            </div>
          )}

          {!searchQuery.isLoading && debouncedQuery && navItems.length === 0 && (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm font-medium text-foreground">
                No matching results found for &ldquo;{debouncedQuery}&rdquo;
              </p>
              <p className="text-xs text-muted-foreground">
                Try searching for thinkers like Socrates, treatises like Republic, or paradoxes like Theseus.
              </p>
            </div>
          )}

          {navItems.length > 0 && (
            <div className="space-y-1">
              {!debouncedQuery && (
                <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Quick Navigation
                </div>
              )}

              {navItems.map((item, index) => {
                const isSelected = index === selectedIndex;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors ${
                      isSelected
                        ? "bg-primary text-primary-foreground font-medium"
                        : "text-foreground hover:bg-surface"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex size-7 items-center justify-center rounded-lg border text-xs shrink-0 ${
                          isSelected
                            ? "border-primary-foreground/30 bg-primary-foreground/15 text-primary-foreground"
                            : "border-border bg-surface text-muted-foreground"
                        }`}
                      >
                        <Icon className="size-3.5" />
                      </div>
                      <div className="truncate">
                        <p className="text-sm font-medium truncate">{item.title}</p>
                        {item.subtitle && (
                          <p
                            className={`text-xs truncate ${
                              isSelected
                                ? "text-primary-foreground/80"
                                : "text-muted-foreground"
                            }`}
                          >
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <span
                      className={`ml-2 shrink-0 rounded-md px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold ${
                        isSelected
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-surface-strong text-muted-foreground"
                      }`}
                    >
                      {item.type}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between border-t border-border/80 bg-surface/50 px-4 py-2 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border px-1 py-0.5 font-mono text-[9px]">
                ↑
              </kbd>
              <kbd className="rounded border border-border px-1 py-0.5 font-mono text-[9px]">
                ↓
              </kbd>{" "}
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border px-1 py-0.5 font-mono text-[9px]">
                ↵
              </kbd>{" "}
              Open
            </span>
          </div>
          <Link
            href={debouncedQuery ? `/search?q=${encodeURIComponent(debouncedQuery)}` : "/search"}
            onClick={() => setIsOpen(false)}
            className="hover:text-primary transition-colors flex items-center gap-1 font-medium"
          >
            <span>Advanced search page</span>
            <ExternalLink className="size-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("philflip_open_search"));
  }
}
