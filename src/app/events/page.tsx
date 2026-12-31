import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { EventsSection } from "@/components/EventsSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Events & Highlights",
  description:
    "Discover upcoming AI Geeks Chennai meetups and explore past event highlights including Chennai AI Sangamam 2026, Prompt War, Buildathons, and GenAI workshops.",
};

export default function EventsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar />
      <main className="flex-1">
        <EventsSection showAllOnPage />
      </main>
      <Footer />
    </div>
  );
}
