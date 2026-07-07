import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchPage } from "@/features/search/components/search-page";
import { SearchSkeleton } from "@/features/search/components/search-skeleton";

type PageProps = {
  searchParams: Promise<{
    q?: string | string[];
  }>;
};

export const metadata: Metadata = {
  title: "Search",
};

export default async function Page({ searchParams }: PageProps) {
  const { q = "" } = await searchParams;
  const initialQuery = Array.isArray(q) ? q[0] ?? "" : q;

  return (
    <Suspense fallback={<SearchSkeleton />}>
      <SearchPage key={initialQuery} initialQuery={initialQuery} />
    </Suspense>
  );
}
