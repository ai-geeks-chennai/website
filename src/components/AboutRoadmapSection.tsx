"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { roadmapMilestones } from "@/data/roadmap";

export function AboutRoadmapSection() {
  const [activeId, setActiveId] = useState(roadmapMilestones[0].id);
  const activeMilestone =
    roadmapMilestones.find((m) => m.id === activeId) ?? roadmapMilestones[0];

  return (
    <section id="about" className="border-b border-border/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* About + 4 Values */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {siteConfig.about.heading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              {siteConfig.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-7">
            {siteConfig.about.coreValues.map((value) => (
              <div
                key={value.title}
                className="border-t border-border pt-4"
              >
                <h3 className="font-display text-lg font-semibold text-ink">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Chronological Journey Ledger */}
        <div className="mt-16 border-t border-border pt-14">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Our journey since December 2024
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Select any chapter to see how the community grew from its first
              gathering at YuniQ to citywide hackathons and Sangamam.
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            <ol className="divide-y divide-border/80 border-y border-border lg:col-span-6">
              {roadmapMilestones.map((item, idx) => {
                const isSelected = item.id === activeMilestone.id;
                const chapterNumber = String(idx + 1).padStart(2, "0");
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-pressed={isSelected}
                      className={`flex w-full items-baseline gap-4 px-3 py-4 text-left transition-colors ${
                        isSelected
                          ? "bg-surface text-ink"
                          : "text-muted hover:bg-surface/60 hover:text-ink"
                      }`}
                    >
                      <span
                        className={`w-7 shrink-0 text-xs font-semibold ${
                          isSelected ? "text-laterite" : "text-muted"
                        }`}
                      >
                        {chapterNumber}
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-base font-semibold text-ink">
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">
                          {item.date}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="overflow-hidden rounded-xl border border-border bg-surface lg:sticky lg:top-24 lg:col-span-6">
              {activeMilestone.image && (
                <div className="relative aspect-[16/10] w-full bg-surface-strong">
                  <Image
                    src={activeMilestone.image}
                    alt={activeMilestone.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <p className="text-xs font-medium text-laterite">
                  {activeMilestone.date}
                </p>
                <h4 className="mt-1.5 font-display text-xl font-semibold text-ink">
                  {activeMilestone.title}
                </h4>
                <p className="mt-1 text-sm font-medium text-ink/80">
                  {activeMilestone.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {activeMilestone.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {activeMilestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-canvas px-2.5 py-1 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {activeMilestone.eventSlug && (
                    <Link
                      href={`/events/${activeMilestone.eventSlug}`}
                      className="text-sm font-medium text-laterite underline-offset-4 hover:underline"
                    >
                      Event details
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
