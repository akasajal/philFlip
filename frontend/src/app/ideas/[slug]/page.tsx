import type { Metadata } from "next";
import { IdeaDetailPage } from "@/features/ideas/components/idea-detail-page";
type PageProps = { params: Promise<{ slug: string }> };
export const metadata: Metadata = { title: "Idea" };
export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <IdeaDetailPage slug={slug} />;
}
