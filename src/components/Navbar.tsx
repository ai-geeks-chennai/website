"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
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
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 16);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    if (pathname !== "/") {
      setActiveHref(pathname.startsWith("/events") ? "/#events" : "");
      return () => window.removeEventListener("scroll", updateScrollState);
    }

    const sectionObserver =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              const visibleSections = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
              const activeId = visibleSections[0]?.target.id;
              if (activeId) {
                setActiveHref(
                  navLinks.find((item) => item.href === `/#${activeId}`)?.href ??
                    ""
                );
              }
            },
            { rootMargin: "-25% 0px -65% 0px", threshold: [0, 0.1, 0.5] }
          )
        : null;
    if (sectionObserver) {
      navLinks
        .map((item) => document.querySelector(item.href.slice(1)))
        .filter((section): section is Element => section !== null)
        .forEach((section) => sectionObserver.observe(section));
    }
    const updateFromHash = () => {
      const currentId = window.location.hash.slice(1).split("?")[0];
      if (currentId) {
        setActiveHref(navLinks.find((item) => item.href === `/#${currentId}`)?.href ?? "");
      }
    };
    window.addEventListener("hashchange", updateFromHash);
    updateFromHash();

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("hashchange", updateFromHash);
      sectionObserver?.disconnect();
    };
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "border-laterite/15 bg-canvas/95 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
          : "border-white/[0.07] bg-canvas/75"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-ink transition-opacity hover:opacity-90"
        >
          <span className="relative h-14 w-14 overflow-hidden rounded-xl border border-laterite/30 bg-surface shadow-[0_0_24px_rgba(84,217,255,0.2)] transition-shadow group-hover:shadow-[0_0_32px_rgba(84,217,255,0.36)]">
            <Image
              src={siteConfig.logoPath}
              alt=""
              fill
              sizes="56px"
              className="scale-[1.3] object-cover"
              priority
            />
          </span>
          <span className="font-display text-[0.98rem] font-semibold tracking-tight text-ink sm:text-base">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
              onClick={() => setActiveHref(item.href)}
              className={`nav-link relative rounded-lg px-3 py-2 text-[0.82rem] font-medium tracking-wide transition-colors ${
                activeHref === item.href
                  ? "text-laterite"
                  : "text-ink/75 hover:text-laterite"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <Link
            href="/#contact?topic=Join+Community"
            className="join-button ml-3 rounded-lg bg-gradient-to-r from-sky-400 to-cyan-300 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_22px_rgba(48,198,239,0.18)] transition-all hover:from-sky-300 hover:to-cyan-200"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-laterite/20 bg-white/[0.04] text-ink transition-colors hover:border-laterite/45 hover:text-laterite md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="mobile-nav-panel border-t border-laterite/15 bg-canvas/95 px-5 py-5 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={activeHref === item.href ? "location" : undefined}
                onClick={() => {
                  setActiveHref(item.href);
                  setMobileOpen(false);
                }}
                className={`nav-link relative rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                  activeHref === item.href
                    ? "bg-laterite/10 text-laterite"
                    : "text-ink/80 hover:bg-white/[0.035] hover:text-laterite"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact?topic=Join+Community"
              onClick={() => setMobileOpen(false)}
              className="join-button mt-2 inline-flex justify-center rounded-lg bg-gradient-to-r from-sky-400 to-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_22px_rgba(48,198,239,0.18)] transition-all hover:from-sky-300 hover:to-cyan-200"
            >
              Join community
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
