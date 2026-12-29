"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section id="home" className="border-b border-border/80 pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-muted">
              <span
                className="h-2 w-2 rounded-full bg-amber"
                aria-hidden="true"
              />
              <span>Chennai, Tamil Nadu</span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <span>Active since Dec 2024</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Building Chennai&apos;s AI community, together.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#events"
                className="rounded-lg bg-laterite px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-laterite-hover"
              >
                Explore events
              </Link>
              <Link
                href="/#contact?topic=Join+Community"
                className="rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-strong"
              >
                Join the community
              </Link>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
              <div>
                <dt className="text-xs text-muted">Meetups held</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink">
                  10+
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Flagship gathering</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink">
                  100+
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Venue hosts</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink">
                  YuniQ, SQ1, Pearson
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-xl border border-border bg-surface">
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
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 text-xs text-muted">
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
