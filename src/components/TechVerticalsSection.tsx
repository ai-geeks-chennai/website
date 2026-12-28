"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Cpu,
  Database,
  Eye,
  GitBranch,
  GraduationCap,
  HeartPulse,
  Landmark,
  Sparkles,
  Workflow,
} from "lucide-react";
import { aiVerticals } from "@/data/verticals";
import { SectionHeader } from "./SectionHeader";

const iconMap = {
  Sparkles,
  Bot,
  Cpu,
  Database,
  Workflow,
  Eye,
  HeartPulse,
  Landmark,
  GraduationCap,
  GitBranch,
};

export function TechVerticalsSection() {
  return (
    <section
      id="verticals"
      className="border-t border-white/10 bg-[#050b14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technology Verticals"
          title="Explore the World of AI."
          description="Core domains we explore through talks, hands-on workshops, and community builds."
        />

        {/* Minimalist Hairline Bento Grid */}
        <div className="grid divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#081220]/60 sm:grid-cols-2 sm:divide-x lg:grid-cols-5">
          {aiVerticals.map((vertical, idx) => {
            const Icon = iconMap[vertical.iconName];
            return (
              <motion.div
                key={vertical.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: (idx % 5) * 0.03 }}
                className="group p-5 transition hover:bg-white/[0.03]"
              >
                <Icon className="h-5 w-5 text-cyan-400 transition group-hover:scale-110" />
                <h3 className="mt-4 font-display text-sm font-semibold text-white">
                  {vertical.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {vertical.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
