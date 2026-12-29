import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-ink">
            {siteConfig.name}
          </p>
          <p className="mt-1 text-xs text-muted">
            {siteConfig.city} — Founded {siteConfig.foundedDate}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-xs text-muted">
          <Link href="/events" className="transition-colors hover:text-ink">
            Events
          </Link>
          <Link href="/#about" className="transition-colors hover:text-ink">
            Journey
          </Link>
          <Link href="/#topics" className="transition-colors hover:text-ink">
            Topics
          </Link>
          <Link href="/#gallery" className="transition-colors hover:text-ink">
            Gallery
          </Link>
          <Link href="/#people" className="transition-colors hover:text-ink">
            People
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-ink">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
