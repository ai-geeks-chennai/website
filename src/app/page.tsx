import { Navbar } from "@/components/Navbar";
import { HomeContent } from "@/components/HomeContent";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar />
      <main className="flex-1">
        <HomeContent />
      </main>
      <Footer />
    </div>
  );
}
