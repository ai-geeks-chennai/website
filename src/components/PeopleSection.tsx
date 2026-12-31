"use client";

import { useState } from "react";
import Link from "next/link";
import { communityMembers } from "@/data/people";
import { TeamMemberCard } from "./TeamMemberCard";

const filters = [
  "All Members",
  "Leadership",
  "Technical",
  "Design",
  "Community Engagement",
  "Outreach",
  "Content & Media",
  "Operations",
] as const;

type PeopleFilter = (typeof filters)[number];

const filterTeams: Record<Exclude<PeopleFilter, "All Members">, string[]> = {
  Leadership: ["Leadership Team"],
  Technical: ["Technical Team"],
  Design: ["Design Team"],
  "Community Engagement": ["Community Engagement Team"],
  Outreach: ["Outreach & Partnerships Team"],
  "Content & Media": [
    "Content & Social Media Team",
    "Photography & Videography Team",
    "Video Editors",
  ],
  Operations: ["Event Operations Team"],
};

export function PeopleSection() {
  const [activeFilter, setActiveFilter] = useState<PeopleFilter>("All Members");
  const matchingMembers =
    activeFilter === "All Members"
      ? communityMembers
      : communityMembers.filter((member) =>
          filterTeams[activeFilter].includes(member.team),
        );
  const groupedMembers = matchingMembers.reduce<
    { team: string; members: typeof communityMembers }[]
  >((groups, member) => {
    const group = groups.find((item) => item.team === member.team);
    if (group) {
      group.members.push(member);
    } else {
      groups.push({ team: member.team, members: [member] });
    }
    return groups;
  }, []);

  return (
    <section id="people" className="border-b border-border/80 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-laterite">
            Our People
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Meet the People Behind AI Geeks Chennai
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted">
            A passionate community of builders, innovators, creators, and tech
            enthusiasts working together to shape the future of AI.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter community members by team"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                activeFilter === filter
                  ? "border-cyan-200/30 bg-laterite text-canvas shadow-[0_0_18px_rgba(84,217,255,0.2)]"
                  : "border-border bg-surface/70 text-muted hover:border-laterite/50 hover:text-ink"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {groupedMembers.length > 0 ? (
          <div
            key={activeFilter}
            role="tabpanel"
            className="mt-10 space-y-12 animate-[people-fade-in_280ms_ease-out_both]"
          >
            {groupedMembers.map((group) => (
              <section key={group.team} aria-label={group.team}>
                <h3 className="mb-5 text-center font-display text-xl font-bold uppercase tracking-wide text-ink sm:text-2xl">
                  {group.team}
                </h3>
                <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5 xl:grid-cols-6">
                  {group.members.map((member) => (
                    <TeamMemberCard key={member.id} member={member} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <p
            role="tabpanel"
            className="mt-10 rounded-xl border border-border/70 bg-surface/50 px-5 py-8 text-center text-sm text-muted"
          >
            No verified member profiles are listed for this team yet.
          </p>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface px-6 py-5">
          <p className="text-sm text-ink">
            Want to contribute to the AI Geeks Chennai community?
          </p>
          <Link
            href="/#contact?topic=Volunteer"
            className="rounded-lg border border-border bg-canvas px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-surface-strong"
          >
            Join as volunteer
          </Link>
        </div>
      </div>
    </section>
  );
}
