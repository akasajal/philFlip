import type { Metadata } from "next";
import { BookDetailPage } from "@/features/books/components/book-detail-page";
type PageProps = { params: Promise<{ slug: string }> };
export const metadata: Metadata = { title: "Book" };
export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <BookDetailPage slug={slug} />;
}
