"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

const navLinks = [
  { label: "Events", href: "/#events" },
  { label: "Journey", href: "/#about" },
  { label: "Topics", href: "/#topics" },
  { label: "Gallery", href: "/#gallery" },
  { label: "People", href: "/#people" },
  { label: "Partners", href: "/#partners" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-ink transition-opacity hover:opacity-85"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-lg border border-border bg-surface">
            <Image
              src={siteConfig.logoPath}
              alt={siteConfig.name}
              fill
              sizes="32px"
              className="object-cover"
              priority
            />
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-ink">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <Link
            href="/#contact?topic=Join+Community"
            className="rounded-lg bg-laterite px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-laterite-hover"
          >
            Join community
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-ink md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-canvas px-5 py-5 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-medium text-ink transition-colors hover:text-laterite"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact?topic=Join+Community"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center rounded-lg bg-laterite px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-laterite-hover"
            >
              Join community
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
