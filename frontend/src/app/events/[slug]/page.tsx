import type { Metadata } from "next";
import { EventDetailPage } from "@/features/events/components/event-detail-page";
type PageProps = { params: Promise<{ slug: string }> };
export const metadata: Metadata = { title: "Historical event" };
export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <EventDetailPage slug={slug} />;
}
