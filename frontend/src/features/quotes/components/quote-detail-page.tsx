"use client";

import { isAxiosError } from "axios";
import { useEffect } from "react";

import { useBreadcrumbLabel } from "@/components/layout/breadcrumb-context";
import { PageShell } from "@/components/ui/page-shell";
import { QuoteDetail } from "@/features/quotes/components/quote-detail";
import { QuoteDetailErrorState } from "@/features/quotes/components/quote-detail-error-state";
import { QuoteDetailSkeleton } from "@/features/quotes/components/quote-detail-skeleton";
import { QuoteNotFoundState } from "@/features/quotes/components/quote-not-found-state";
import { RelatedQuotes } from "@/features/quotes/components/related-quotes";
import { useQuote } from "@/features/quotes/hooks/use-quote";
import { useRelatedQuotes } from "@/features/quotes/hooks/use-related-quotes";

type QuoteDetailPageProps = {
  slug: string;
};

export function QuoteDetailPage({ slug }: QuoteDetailPageProps) {
  const quoteQuery = useQuote(slug);
  const relatedQuery = useRelatedQuotes(slug, quoteQuery.isSuccess);
  const { setCurrentLabel } = useBreadcrumbLabel();

  useEffect(() => {
    if (!quoteQuery.data) {
      setCurrentLabel(undefined);
      return;
    }

    setCurrentLabel(formatQuoteCrumb(quoteQuery.data.text));

    return () => setCurrentLabel(undefined);
  }, [quoteQuery.data, setCurrentLabel]);

  if (quoteQuery.isLoading) {
    return (
      <PageShell>
        <QuoteDetailSkeleton />
      </PageShell>
    );
  }

  if (quoteQuery.isError) {
    if (isAxiosError(quoteQuery.error) && quoteQuery.error.response?.status === 404) {
      return (
        <PageShell>
          <QuoteNotFoundState />
        </PageShell>
      );
    }

    return (
      <PageShell>
        <QuoteDetailErrorState onRetry={() => quoteQuery.refetch()} />
      </PageShell>
    );
  }

  if (!quoteQuery.data) {
    return (
      <PageShell>
        <QuoteDetailSkeleton />
      </PageShell>
    );
  }

  return (
    <PageShell className="space-y-12">
      <QuoteDetail quote={quoteQuery.data} />
      <RelatedQuotes
        quotes={relatedQuery.data ?? []}
        isLoading={relatedQuery.isLoading}
        isError={relatedQuery.isError}
        onRetry={() => relatedQuery.refetch()}
      />
    </PageShell>
  );
}

function formatQuoteCrumb(text: string) {
  const normalizedText = text.trim();

  if (normalizedText.length <= 44) {
    return normalizedText;
  }

  return `${normalizedText.slice(0, 44)}...`;
}
