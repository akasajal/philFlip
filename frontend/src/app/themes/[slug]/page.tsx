import type { Metadata } from "next";

import { ThemeDetailPage } from "@/features/themes/components/theme-detail-page";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const metadata: Metadata = {
  title: "Theme",
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  return <ThemeDetailPage slug={slug} />;
}
