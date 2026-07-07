import type { Metadata } from "next";
import { BooksPage } from "@/features/books/components/books-page";
export const metadata: Metadata = { title: "Books" };
export default function Page() { return <BooksPage />; }
