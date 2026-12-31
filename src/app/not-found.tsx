import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-24 text-center">
        <p className="text-sm font-medium text-laterite">404</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          The page you requested may have moved or does not exist. Head back to
          the homepage or browse our events archive.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-laterite px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-laterite-hover"
          >
            Back to home
          </Link>
          <Link
            href="/events"
            className="rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-strong"
          >
            Browse events
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
