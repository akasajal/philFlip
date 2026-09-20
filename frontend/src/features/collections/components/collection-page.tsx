"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  Bookmark,
  Check,
  Copy,
  Download,
  Lightbulb,
  Library,
  Scroll,
  Sparkles,
  UserCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { PageShell } from "@/components/ui/page-shell";
import { BookmarkList } from "@/features/collections/components/bookmark-list";
import { BookmarkListSkeleton } from "@/features/collections/components/bookmark-list-skeleton";
import { SavedItemCard } from "@/features/collections/components/saved-item-card";
import { useBookmarkedQuotes } from "@/features/collections/hooks/use-bookmarked-quotes";
import {
  usePersonalLibrary,
} from "@/features/collections/hooks/use-personal-library";
import {
  downloadAnthology,
  generateAnthologyMarkdown,
} from "@/features/collections/lib/export-anthology";
import { useAuth } from "@/features/auth/hooks/use-auth";

type CollectionTab = "all" | "quotes" | "books" | "ideas" | "stories" | "authors";

export function CollectionPage() {
  const { state } = useAuth();
  const isAuthenticated = state.status === "authenticated";

  const quotesQuery = useBookmarkedQuotes(isAuthenticated);
  const quotes = quotesQuery.data ?? [];

  const { items, removeItem, updateStatus, isLoaded } = usePersonalLibrary();
  const [activeTab, setActiveTab] = useState<CollectionTab>("all");
  const [copied, setCopied] = useState(false);

  const books = items.filter((i) => i.type === "book");
  const ideas = items.filter((i) => i.type === "idea");
  const stories = items.filter((i) => i.type === "story");
  const authors = items.filter((i) => i.type === "author");

  const totalCount = quotes.length + items.length;

  const handleCopy = async () => {
    const md = generateAnthologyMarkdown(quotes, items);
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    downloadAnthology(quotes, items);
  };

  const tabs: {
    id: CollectionTab;
    label: string;
    count: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "all", label: "All Items", count: totalCount, icon: Library },
    { id: "quotes", label: "Meditations", count: quotes.length, icon: Bookmark },
    { id: "books", label: "Reading List", count: books.length, icon: BookOpen },
    { id: "ideas", label: "Paradox Codex", count: ideas.length, icon: Lightbulb },
    { id: "stories", label: "Parables", count: stories.length, icon: Scroll },
    { id: "authors", label: "Thinkers", count: authors.length, icon: UserCheck },
  ];

  return (
    <PageShell className="space-y-8">
      {/* Header & Export Toolbar */}
      <section className="flex flex-col justify-between gap-4 border-b border-border/70 pb-6 md:flex-row md:items-end">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
            <Sparkles className="size-3" />
            Personal Archive
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Your Philosophical Anthology
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Curate your private collection of timeless meditations, canonical treatises,
            dialectic paradoxes, parables, and thinkers.
          </p>
        </div>

        {totalCount > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="gap-2 border-border/80 shadow-xs"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-500" />
                  <span className="text-xs">Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span className="text-xs">Copy Notebook</span>
                </>
              )}
            </Button>
            <Button
              size="sm"
              onClick={handleDownload}
              className="gap-2 shadow-xs"
            >
              <Download className="size-3.5" />
              <span className="text-xs">Export Markdown</span>
            </Button>
          </div>
        )}
      </section>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border/60 pb-3">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all ${
                active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-surface text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <TabIcon className="size-3.5" />
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
                  active
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted-foreground/15 text-muted-foreground"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Unauthenticated notification for quotes if unauthenticated */}
      {!isAuthenticated && (activeTab === "all" || activeTab === "quotes") && (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-primary/20 bg-primary/5 p-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <Bookmark className="size-4 text-primary shrink-0" />
            <p>
              <strong className="text-foreground font-semibold">
                Sign in to sync quote bookmarks
              </strong>{" "}
              across devices. Treatises, ideas, and thinkers are preserved in your browser library.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button asChild variant="default" size="sm" className="h-7 text-xs">
              <Link href="/login">Sign in</Link>
            </Button>
          </div>
        </div>
      )}

      {/* Content Rendering */}
      {/* Loading states */}
      {state.status === "loading" || !isLoaded ? (
        <BookmarkListSkeleton />
      ) : null}

      {/* All Items View */}
      {isLoaded && activeTab === "all" && totalCount === 0 && (
        <EmptyState
          title="Your anthology is empty"
          description="Browse quotes, canonical treatises, paradoxes, and thinkers to curate your personalized philosophical compendium."
          icon={<Library className="mx-auto size-10 text-muted-foreground" />}
        >
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/quotes">Explore Quotes</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/books">Browse Books</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/ideas">Paradox Codex</Link>
            </Button>
          </div>
        </EmptyState>
      )}

      {isLoaded && activeTab === "all" && totalCount > 0 && (
        <div className="space-y-10">
          {/* Quotes Section */}
          {quotes.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                  <Bookmark className="size-4 text-primary" />
                  Meditations & Quotes ({quotes.length})
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTab("quotes")}
                  className="text-xs text-muted-foreground"
                >
                  View All &rarr;
                </Button>
              </div>
              <BookmarkList quotes={quotes.slice(0, 4)} />
            </div>
          )}

          {/* Books Section */}
          {books.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                  <BookOpen className="size-4 text-amber-500" />
                  Reading List ({books.length})
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTab("books")}
                  className="text-xs text-muted-foreground"
                >
                  View All &rarr;
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {books.slice(0, 3).map((item) => (
                  <SavedItemCard
                    key={item.id}
                    item={item}
                    onRemove={removeItem}
                    onUpdateStatus={updateStatus}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Ideas & Stories */}
          {(ideas.length > 0 || stories.length > 0) && (
            <div className="space-y-4">
              <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                <Lightbulb className="size-4 text-sky-500" />
                Concepts, Paradoxes & Parables
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[...ideas, ...stories].slice(0, 3).map((item) => (
                  <SavedItemCard
                    key={item.id}
                    item={item}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Starred Authors */}
          {authors.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                <UserCheck className="size-4 text-purple-500" />
                Starred Thinkers ({authors.length})
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {authors.slice(0, 3).map((item) => (
                  <SavedItemCard
                    key={item.id}
                    item={item}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Quotes Tab */}
      {isLoaded && activeTab === "quotes" && (
        <div>
          {isAuthenticated && quotesQuery.isLoading ? <BookmarkListSkeleton /> : null}
          {isAuthenticated && quotesQuery.isError ? (
            <ErrorState
              title="Bookmarks could not be loaded"
              onRetry={() => quotesQuery.refetch()}
            />
          ) : null}
          {quotes.length === 0 ? (
            <EmptyState
              title="No saved quotes yet"
              description="While reading quotes, click the Save button to collect them into your personal anthology."
              icon={<Bookmark className="mx-auto size-8 text-muted-foreground" />}
            >
              <Button asChild variant="secondary">
                <Link href="/quotes">Browse Quotes</Link>
              </Button>
            </EmptyState>
          ) : (
            <BookmarkList quotes={quotes} />
          )}
        </div>
      )}

      {/* Reading List (Books) Tab */}
      {isLoaded && activeTab === "books" && (
        <div>
          {books.length === 0 ? (
            <EmptyState
              title="Your reading list is empty"
              description="Explore historical treatises and philosophical texts to add them to your reading queue."
              icon={<BookOpen className="mx-auto size-8 text-muted-foreground" />}
            >
              <Button asChild variant="secondary">
                <Link href="/books">Browse Treatises</Link>
              </Button>
            </EmptyState>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {books.map((item) => (
                <SavedItemCard
                  key={item.id}
                  item={item}
                  onRemove={removeItem}
                  onUpdateStatus={updateStatus}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Ideas Tab */}
      {isLoaded && activeTab === "ideas" && (
        <div>
          {ideas.length === 0 ? (
            <EmptyState
              title="No concepts saved to your codex"
              description="Discover thought experiments, paradoxes, and foundational doctrines in the Paradox Codex."
              icon={<Lightbulb className="mx-auto size-8 text-muted-foreground" />}
            >
              <Button asChild variant="secondary">
                <Link href="/ideas">Explore Paradox Codex</Link>
              </Button>
            </EmptyState>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ideas.map((item) => (
                <SavedItemCard
                  key={item.id}
                  item={item}
                  onRemove={removeItem}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Stories Tab */}
      {isLoaded && activeTab === "stories" && (
        <div>
          {stories.length === 0 ? (
            <EmptyState
              title="No parables saved"
              description="Save compelling anecdotes, philosophical parables, and historical debates."
              icon={<Scroll className="mx-auto size-8 text-muted-foreground" />}
            >
              <Button asChild variant="secondary">
                <Link href="/stories">Browse Stories</Link>
              </Button>
            </EmptyState>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {stories.map((item) => (
                <SavedItemCard
                  key={item.id}
                  item={item}
                  onRemove={removeItem}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Authors Tab */}
      {isLoaded && activeTab === "authors" && (
        <div>
          {authors.length === 0 ? (
            <EmptyState
              title="No starred thinkers yet"
              description="Star philosophers to easily revisit their monographs, ideas, and complete bibliography."
              icon={<UserCheck className="mx-auto size-8 text-muted-foreground" />}
            >
              <Button asChild variant="secondary">
                <Link href="/authors">Explore Thinkers</Link>
              </Button>
            </EmptyState>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {authors.map((item) => (
                <SavedItemCard
                  key={item.id}
                  item={item}
                  onRemove={removeItem}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </PageShell>
  );
}
