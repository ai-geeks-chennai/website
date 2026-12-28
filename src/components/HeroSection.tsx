"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { NeuralBackground } from "./NeuralBackground";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 bg-[#050b14] pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      <div className="subtle-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <NeuralBackground />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Centered Minimal Hero */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Announcement Pill */}
          <Link
            href={siteConfig.hero.announcementHref}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#091424]/90 px-3.5 py-1 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <span>{siteConfig.hero.announcementText}</span>
            <ArrowRight className="h-3 w-3 text-cyan-400" />
          </Link>

          {/* Subtle Glowing Official Logo Emblem */}
          <div className="mx-auto mb-6 flex justify-center">
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 0 1px rgba(56,189,248,0.22), 0 0 24px rgba(56,189,248,0.12)",
                  "0 0 0 1px rgba(56,189,248,0.4), 0 0 36px rgba(56,189,248,0.24)",
                  "0 0 0 1px rgba(56,189,248,0.22), 0 0 24px rgba(56,189,248,0.12)",
                ],
              }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-20 w-20 overflow-hidden rounded-2xl bg-[#05192B]"
            >
              <Image
                src={siteConfig.logoPath}
                alt="AI Geeks Chennai Logo"
                fill
                sizes="80px"
                className="object-contain p-1"
                priority
              />
            </motion.div>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Building the Future of{" "}
            <span className="text-cyan-400">AI</span>, Together.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {siteConfig.hero.description}
          </p>

          {/* Crisp CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#events"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Explore Upcoming Events
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={siteConfig.communityLinks.joinUrl}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#091424]/70 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
            >
              Join the Community
            </Link>
          </div>
        </motion.div>

        {/* Clean Single Showcase Frame + Understated Meta Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mx-auto mt-14 max-w-5xl"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#081220]">
            <div className="relative aspect-[16/8] w-full sm:aspect-[21/9]">
              <Image
                src="/images/events/e10.jpg"
                alt="AI Geeks Chennai 10th Meetup – Agentic AI at Enterprise Level"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050b14]/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-5 font-mono text-xs text-slate-200">
                AI Geeks 10th Meetup · Agentic AI at Enterprise Level · Chennai
              </p>
            </div>

            {/* Minimalist Hairline Stat Strip */}
            <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border-t border-white/10 text-center sm:grid-cols-4 sm:divide-y-0">
              <div className="px-4 py-4">
                <p className="font-display text-lg font-bold text-white">Dec 14, 2024</p>
                <p className="mt-0.5 text-xs text-slate-400">Founded in Chennai</p>
              </div>
              <div className="px-4 py-4">
                <p className="font-display text-lg font-bold text-white">10+ Meetups</p>
                <p className="mt-0.5 text-xs text-slate-400">In-Person & Online</p>
              </div>
              <div className="px-4 py-4">
                <p className="font-display text-lg font-bold text-white">Hackathons</p>
                <p className="mt-0.5 text-xs text-slate-400">Prompt War & Buildathons</p>
              </div>
              <div className="px-4 py-4">
                <p className="font-display text-lg font-bold text-white">Open Ecosystem</p>
                <p className="mt-0.5 text-xs text-slate-400">YuniQ · SQ1 · Pearson · H2S</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
