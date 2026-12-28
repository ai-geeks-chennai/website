"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Linkedin } from "lucide-react";
import { speakersData } from "@/data/speakers";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "./SectionHeader";

export function SpeakersSection() {
  return (
    <section
      id="speakers"
      className="border-t border-white/10 bg-[#050b14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Speakers & Mentors"
          title="Voices Shaping Our Sessions."
          description="Engineers, AI practitioners, and community mentors who have shared insights at AI Geeks Chennai."
          action={
            <Link
              href={siteConfig.communityLinks.speakerUrl}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
            >
              Become a Speaker
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {speakersData.map((speaker, idx) => {
            const initials = speaker.name
              .split(" ")
              .map((w) => w[0])
              .slice(0, 2)
              .join("")
              .toUpperCase();

            return (
              <motion.article
                key={speaker.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="minimal-card minimal-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    {speaker.photo ? (
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/15">
                        <Image
                          src={speaker.photo}
                          alt={speaker.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0b192c] font-display text-sm font-semibold text-white">
                        {initials}
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {speaker.name}
                      </h3>
                      <p className="text-xs text-cyan-400">
                        {speaker.designation}
                      </p>
                      <p className="text-xs text-slate-400">
                        {speaker.organization}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-medium text-slate-200">
                    {speaker.topic}
                  </p>

                  <ul className="mt-3 space-y-1">
                    {speaker.events.map((ev) => (
                      <li key={ev} className="text-xs text-slate-400">
                        · {ev}
                      </li>
                    ))}
                  </ul>
                </div>

                {speaker.linkedinUrl && (
                  <div className="mt-5 border-t border-white/10 pt-3.5">
                    <a
                      href={speaker.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
