"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/site";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? "border-white/10 bg-[#050b14]/90 backdrop-blur-md"
          : "border-white/5 bg-[#050b14]/75 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Preserved Official AI Geeks Logo */}
        <Link href="/#home" className="flex items-center gap-2.5">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#05192B]">
            <Image
              src={siteConfig.logoPath}
              alt="AI Geeks Chennai Logo"
              fill
              sizes="36px"
              className="object-contain p-0.5"
              priority
            />
          </div>
          <span className="font-display text-base font-semibold tracking-tight text-white">
            AI Geeks <span className="text-cyan-400">Chennai</span>
          </span>
        </Link>

        {/* Center: Clean Minimal Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Minimal CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={siteConfig.communityLinks.joinUrl}
            className="rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
          >
            Join Our Community
          </Link>
          <Link
            href="/events"
            className="rounded-lg bg-cyan-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Explore Events
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-200 lg:hidden"
        >
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-white/10 bg-[#050b14] lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {siteConfig.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
                <Link
                  href={siteConfig.communityLinks.joinUrl}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-center text-sm font-medium text-slate-200"
                >
                  Join Our Community
                </Link>
                <Link
                  href="/events"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg bg-cyan-400 px-4 py-2 text-center text-sm font-semibold text-slate-950"
                >
                  Explore Events
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
