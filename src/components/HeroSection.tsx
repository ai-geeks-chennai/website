"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-border/80 pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-laterite/20 bg-laterite/5 px-3 py-1.5 text-xs font-medium text-laterite sm:text-sm">
              <span
                className="h-2 w-2 rounded-full bg-laterite shadow-[0_0_12px_rgba(84,217,255,0.8)]"
                aria-hidden="true"
              />
              <span>Chennai, Tamil Nadu</span>
              <span className="text-laterite/40" aria-hidden="true">
                /
              </span>
              <span className="text-muted">Active since Dec 2024</span>
            </div>

            <h1 className="mt-6 max-w-2xl font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.8rem] lg:leading-[1.05]">
              Building Chennai&apos;s{" "}
              <span className="bg-gradient-to-r from-cyan-200 via-sky-400 to-violet-300 bg-clip-text text-transparent">
                AI community,
              </span>{" "}
              together.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#events"
                className="rounded-lg bg-gradient-to-r from-sky-400 to-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition-all hover:from-sky-300 hover:to-cyan-200"
              >
                Explore events
              </Link>
              <Link
                href="/#contact?topic=Join+Community"
                className="rounded-lg border border-laterite/25 bg-white/[0.035] px-5 py-3 text-sm font-medium text-ink backdrop-blur transition-colors hover:border-laterite/50 hover:bg-laterite/10"
              >
                Join the community
              </Link>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6 sm:gap-6">
              <div>
                <dt className="text-xs text-muted">Meetups held</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-laterite">
                  10+
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Flagship gathering</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-laterite">
                  100+
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Venue hosts</dt>
                <dd className="mt-1 font-display text-base font-semibold leading-snug text-ink sm:text-lg">
                  YuniQ, SQ1, Pearson
                </dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual mx-2 mt-4 lg:col-span-6 lg:mx-0">
            <svg
              aria-hidden="true"
              viewBox="0 0 600 450"
              fill="none"
              className="hero-network pointer-events-none absolute -inset-[8%] z-0 h-[116%] w-[116%]"
            >
              <defs>
                <linearGradient id="network-line" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#54D9FF" stopOpacity=".05" />
                  <stop offset=".52" stopColor="#54D9FF" stopOpacity=".68" />
                  <stop offset="1" stopColor="#C785FF" stopOpacity=".22" />
                </linearGradient>
              </defs>
              <path d="M66 110 152 77 218 143 300 88 372 155 472 97M66 110l75 115 77-82 56 119 98-112 100 113M141 225l101 72 56-103 91 92 84-51M218 143l24 154m130-142 7 131M300 88l-2 104m174-95-2 166" stroke="url(#network-line)" strokeWidth="1.2" strokeDasharray="5 9" />
              <circle cx="66" cy="110" r="3" fill="#54D9FF" />
              <circle cx="152" cy="77" r="2.5" fill="#C785FF" />
              <circle cx="218" cy="143" r="3" fill="#54D9FF" />
              <circle cx="300" cy="88" r="2.5" fill="#C785FF" />
              <circle cx="372" cy="155" r="3" fill="#54D9FF" />
              <circle cx="472" cy="97" r="2.5" fill="#C785FF" />
              <circle cx="141" cy="225" r="2.5" fill="#54D9FF" />
              <circle cx="242" cy="297" r="3" fill="#C785FF" />
              <circle cx="333" cy="194" r="2.5" fill="#54D9FF" />
              <circle cx="424" cy="286" r="3" fill="#C785FF" />
              <circle cx="508" cy="235" r="2.5" fill="#54D9FF" />
            </svg>
            <span aria-hidden="true" className="hero-node left-[12%] top-[17%]" />
            <span aria-hidden="true" className="hero-node hero-node-purple right-[16%] top-[11%] [animation-delay:900ms]" />
            <span aria-hidden="true" className="hero-node bottom-[17%] right-[8%] [animation-delay:1.6s]" />
            <div className="hero-orbit">
              <Image
                src={siteConfig.logoPath}
                alt={`${siteConfig.name} logo`}
                width={84}
                height={84}
                priority
              />
            </div>
            <figure className="relative z-10 overflow-hidden rounded-2xl border border-laterite/25 bg-surface/90 shadow-[0_24px_90px_rgba(0,0,0,0.38),0_0_50px_rgba(16,166,208,0.1)] backdrop-blur">
              <div className="relative aspect-[4/3] w-full bg-surface-strong">
                <Image
                  src="/images/events/e10.jpg"
                  alt="AI Geeks Chennai 10th Meetup — packed room of developers, students, and AI builders"
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover"
                  priority
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 bg-slate-950/30 px-4 py-3.5 text-xs text-muted sm:px-5">
                <span>
                  10th Meetup: Agentic AI at Enterprise Level, Chennai
                </span>
                <Link
                  href="/events/ai-geeks-10th-meetup-agentic-ai"
                  className="font-medium text-laterite underline-offset-4 hover:underline"
                >
                  Read recap
                </Link>
              </figcaption>
            </figure>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
