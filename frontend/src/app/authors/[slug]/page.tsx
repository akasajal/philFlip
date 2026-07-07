import type { Metadata } from "next";

import { AuthorDetailPage } from "@/features/authors/components/author-detail-page";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const metadata: Metadata = {
  title: "Author",
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  return <AuthorDetailPage slug={slug} />;
}
