"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "./SectionHeader";

const involvementCards = [
  {
    title: "Join the Community",
    description:
      "Connect with AI enthusiasts, students, and engineers across Chennai for meetups and discussions.",
    cta: "Join Community",
    href: siteConfig.communityLinks.joinUrl,
  },
  {
    title: "Become a Volunteer",
    description:
      "Help run meetups and hackathons across Organizing, Technical, Design, Operations, or Outreach teams.",
    cta: "Volunteer",
    href: siteConfig.communityLinks.volunteerUrl,
  },
  {
    title: "Become a Speaker",
    description:
      "Share technical talks, AI architectures, or live engineering demos with Chennai's AI builders.",
    cta: "Submit a Talk",
    href: siteConfig.communityLinks.speakerUrl,
  },
  {
    title: "Partner With Us",
    description:
      "Support local builders by hosting a meetup venue, sponsoring events, or partnering on workshops.",
    cta: "Partner With Us",
    href: siteConfig.communityLinks.partnerUrl,
  },
];

export function GetInvolvedSection() {
  return (
    <section
      id="get-involved"
      className="border-t border-white/10 bg-[#050b14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get Involved"
          title="Build This Movement With Us."
          description="Multiple ways to contribute, learn, and collaborate within AI Geeks Chennai."
        />

        <div className="grid divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#081220]/60 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {involvementCards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="flex flex-col justify-between p-6 transition hover:bg-white/[0.02]"
            >
              <div>
                <span className="font-mono text-xs text-slate-500">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {card.description}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  {card.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
