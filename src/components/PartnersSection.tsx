"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { partnersData } from "@/data/partners";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "./SectionHeader";

export function PartnersSection() {
  return (
    <section
      id="partners"
      className="border-t border-white/10 bg-[#050b14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Sponsors & Partners"
          title="Growing Together Through Collaboration."
          description="Supported by venue hosts, hackathon collaborators, and Chennai's technology ecosystem."
        />

        <div className="grid divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#081220]/60 sm:grid-cols-2 sm:divide-x lg:grid-cols-3">
          {partnersData.map((partner, idx) => {
            const isOpenSlot = partner.highlightBadge === "Open Slot";
            return (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.04 }}
                className="flex flex-col justify-between p-6 transition hover:bg-white/[0.02]"
              >
                <div>
                  <p className="font-mono text-[10px] text-cyan-400 uppercase">
                    {partner.category}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {partner.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {partner.roleDescription}
                  </p>
                </div>

                <div className="mt-4 pt-2">
                  {partner.featuredEvent ? (
                    <span className="font-mono text-[11px] text-slate-500">
                      {partner.featuredEvent}
                    </span>
                  ) : isOpenSlot ? (
                    <Link
                      href={siteConfig.communityLinks.partnerUrl}
                      className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300"
                    >
                      Collaborate
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Partner CTA */}
        <div className="minimal-card mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Partner With AI Geeks Chennai.
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Host a meetup, sponsor a hackathon, or co-create hands-on workshops with our community.
            </p>
          </div>
          <Link
            href={siteConfig.communityLinks.partnerUrl}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Become a Partner
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
