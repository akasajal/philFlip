import type { Metadata } from "next";
import { StoryDetailPage } from "@/features/stories/components/story-detail-page";
type PageProps = { params: Promise<{ slug: string }> };
export const metadata: Metadata = { title: "Story" };
export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <StoryDetailPage slug={slug} />;
}
