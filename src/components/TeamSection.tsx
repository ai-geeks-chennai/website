"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Linkedin, Users } from "lucide-react";
import {
  teamCategories,
  TeamCategory,
  teamMembers,
} from "@/data/team";
import { SectionHeader } from "./SectionHeader";

export function TeamSection() {
  const [selectedTeam, setSelectedTeam] = useState<"All" | TeamCategory>("All");

  const visibleMembers =
    selectedTeam === "All"
      ? teamMembers
      : teamMembers.filter((member) => member.team === selectedTeam);

  return (
    <section
      id="team"
      className="border-t border-white/10 bg-[#050b14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Team"
          title="The People Behind AI Geeks."
          description="Organizers, engineers, designers, operations leads, and outreach champions driving AI Geeks Chennai."
        />

        {/* Minimal Category Tabs */}
        <div className="mb-8 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedTeam("All")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
              selectedTeam === "All"
                ? "bg-cyan-400 text-slate-950"
                : "border border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
            }`}
          >
            All Teams
          </button>
          {teamCategories.map((cat) => {
            const active = selectedTeam === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedTeam(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-cyan-400 text-slate-950"
                    : "border border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Clean Team Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMembers.map((member, idx) => {
            const initials = member.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")
              .toUpperCase();

            return (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.04 }}
                className="minimal-card minimal-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    {member.photo ? (
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/15">
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0b192c] font-display text-sm font-semibold text-cyan-300">
                        {member.isHiringSlot ? (
                          <Users className="h-5 w-5 text-cyan-400" />
                        ) : (
                          initials
                        )}
                      </div>
                    )}
                    <div>
                      <p className="font-mono text-[10px] text-cyan-400 uppercase">
                        {member.team}
                      </p>
                      <h3 className="font-display text-base font-semibold text-white">
                        {member.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-xs font-medium text-slate-300">
                    {member.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-3.5">
                  {member.isHiringSlot ? (
                    <Link
                      href={member.linkedinUrl || "/#contact?topic=Volunteer"}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300"
                    >
                      Join this team
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <a
                      href={member.linkedinUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
