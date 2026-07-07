import type { Metadata } from "next";
import { EventsPage } from "@/features/events/components/events-page";
export const metadata: Metadata = { title: "Historical events" };
export default function Page() { return <EventsPage />; }
