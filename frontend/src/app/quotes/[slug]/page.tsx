import type { Metadata } from "next";

import { QuoteDetailPage } from "@/features/quotes/components/quote-detail-page";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const metadata: Metadata = {
  title: "Quote",
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  return <QuoteDetailPage slug={slug} />;
}
