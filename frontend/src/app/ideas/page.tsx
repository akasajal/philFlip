import type { Metadata } from "next";
import { IdeasPage } from "@/features/ideas/components/ideas-page";
export const metadata: Metadata = { title: "Ideas" };
export default function Page() { return <IdeasPage />; }
