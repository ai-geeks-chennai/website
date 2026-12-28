"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { roadmapMilestones } from "@/data/roadmap";
import { SectionHeader } from "./SectionHeader";

export function AboutRoadmapSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Us"
          title={siteConfig.about.heading}
          description={siteConfig.about.paragraphs[0]}
        />

        {/* Mission + 4 Core Values in Clean Hairline Grid */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#081220]/70">
          <div className="border-b border-white/10 p-6 sm:p-8">
            <p className="font-mono text-xs text-cyan-400 uppercase">
              Our Mission · Founded {siteConfig.foundedDate}
            </p>
            <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-300">
              {siteConfig.about.paragraphs[1]}
            </p>
          </div>

          <div className="grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {siteConfig.about.coreValues.map((val, idx) => (
              <div key={val.title} className="p-6">
                <span className="font-mono text-xs text-slate-500">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Minimalist Community & Events Roadmap */}
        <div id="roadmap" className="mt-24">
          <SectionHeader
            eyebrow="Community Roadmap"
            title="Our Journey & Event Milestones."
            description="From our first meetup in December 2024 to hackathons, workshops, and Chennai AI Sangamam 2026."
            action={
              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
              >
                All Events
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="relative space-y-8 border-l border-white/15 pl-6 sm:pl-10">
            {roadmapMilestones.map((node, index) => (
              <motion.article
                key={node.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
                className="relative grid gap-6 rounded-2xl border border-white/10 bg-[#081220]/70 p-5 transition hover:border-cyan-400/35 sm:p-6 md:grid-cols-12 md:items-center"
              >
                {/* Clean Spine Node Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-[#050b14] bg-cyan-400 sm:-left-[45px]"
                />

                <div className="md:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="text-cyan-400">{node.date}</span>
                    <span className="text-slate-600">·</span>
                    <span className="text-slate-400">{node.phase}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {node.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{node.subtitle}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {node.description}
                  </p>

                  {node.eventSlug && (
                    <Link
                      href={`/events/${node.eventSlug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 transition hover:text-cyan-300"
                    >
                      View Event Highlights
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                {node.image && (
                  <div className="md:col-span-5">
                    <Link
                      href={
                        node.eventSlug
                          ? `/events/${node.eventSlug}`
                          : "/#community"
                      }
                      className="group relative block aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#050b14]"
                    >
                      <Image
                        src={node.image}
                        alt={node.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover transition duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
