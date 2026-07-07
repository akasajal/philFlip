"use client";

import Link from "next/link";
import { BookmarkX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { PageShell } from "@/components/ui/page-shell";
import { Lead, PageTitle } from "@/components/ui/typography";
import { BookmarkList } from "@/features/collections/components/bookmark-list";
import { BookmarkListSkeleton } from "@/features/collections/components/bookmark-list-skeleton";
import { useBookmarkedQuotes } from "@/features/collections/hooks/use-bookmarked-quotes";
import { useAuth } from "@/features/auth/hooks/use-auth";

export function CollectionPage() {
  const { state } = useAuth();
  const isAuthenticated = state.status === "authenticated";

  const query = useBookmarkedQuotes(isAuthenticated);

  const quotes = query.data ?? [];

  return (
    <PageShell className="space-y-8">
      <section className="space-y-3 border-b border-border pb-6">
        <PageTitle>Your collection</PageTitle>
        <Lead>Quotes you have saved for later.</Lead>
      </section>

      {/* Loading auth state */}
      {state.status === "loading" ? <BookmarkListSkeleton /> : null}

      {/* Not signed in */}
      {state.status === "unauthenticated" ? (
        <EmptyState
          title="Sign in to save quotes"
          description="Create a free account to bookmark quotes and build your personal reading collection."
          icon={
            <BookmarkX
              className="mx-auto size-8 text-muted-foreground"
              aria-hidden="true"
            />
          }
        >
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/register">Create account</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/login">Sign in</Link>
            </Button>
          </div>
        </EmptyState>
      ) : null}

      {/* Authenticated — loading quotes */}
      {isAuthenticated && query.isLoading ? <BookmarkListSkeleton /> : null}

      {/* Authenticated — error */}
      {isAuthenticated && query.isError ? (
        <ErrorState
          title="Bookmarks could not be loaded"
          onRetry={() => query.refetch()}
        />
      ) : null}

      {/* Authenticated — no bookmarks yet */}
      {isAuthenticated && query.isSuccess && quotes.length === 0 ? (
        <EmptyState
          title="No bookmarks yet"
          description="While reading a quote, press Save to add it here."
          icon={
            <BookmarkX
              className="mx-auto size-8 text-muted-foreground"
              aria-hidden="true"
            />
          }
        >
          <Button asChild variant="secondary">
            <Link href="/quotes">Browse quotes</Link>
          </Button>
        </EmptyState>
      ) : null}

      {/* Authenticated — bookmarks */}
      {isAuthenticated && query.isSuccess && quotes.length > 0 ? (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {quotes.length} saved {quotes.length === 1 ? "quote" : "quotes"}
          </p>
          <BookmarkList quotes={quotes} />
        </div>
      ) : null}
    </PageShell>
  );
}
