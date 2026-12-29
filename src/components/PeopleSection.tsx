"use client";

import { useState } from "react";
import Link from "next/link";
import { speakersData } from "@/data/speakers";
import { teamMembers } from "@/data/team";

type PeopleTab = "speakers" | "team";

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function PeopleSection() {
  const [activeTab, setActiveTab] = useState<PeopleTab>("speakers");

  return (
    <section id="people" className="border-b border-border/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              People behind the sessions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Engineers, mentors, and volunteer organizers who keep Chennai&apos;s
              AI community practical, welcoming, and open.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="People directory tabs"
            className="inline-flex rounded-lg border border-border bg-surface p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "speakers"}
              onClick={() => setActiveTab("speakers")}
              className={`rounded-md px-4 py-2 text-xs font-medium transition-colors ${
                activeTab === "speakers"
                  ? "bg-laterite text-canvas"
                  : "text-muted hover:text-ink"
              }`}
            >
              Speakers & Mentors ({speakersData.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "team"}
              onClick={() => setActiveTab("team")}
              className={`rounded-md px-4 py-2 text-xs font-medium transition-colors ${
                activeTab === "team"
                  ? "bg-laterite text-canvas"
                  : "text-muted hover:text-ink"
              }`}
            >
              Core & Volunteer Teams ({teamMembers.length})
            </button>
          </div>
        </div>

        {activeTab === "speakers" ? (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {speakersData.map((speaker) => (
              <article
                key={speaker.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-laterite/12 font-display text-sm font-semibold text-laterite"
                    >
                      {getInitials(speaker.name)}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {speaker.name}
                      </h3>
                      <p className="text-xs text-muted">
                        {speaker.designation}, {speaker.organization}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink/90">
                    {speaker.topic}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-border/80 pt-4 text-xs text-muted">
                    {speaker.events.map((eventName) => (
                      <li key={eventName}>{eventName}</li>
                    ))}
                  </ul>
                </div>

                {speaker.linkedinUrl && (
                  <div className="mt-5 pt-2">
                    <a
                      href={speaker.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-laterite underline-offset-4 hover:underline"
                    >
                      LinkedIn profile
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-laterite">
                      {member.team}
                    </span>
                    {member.isHiringSlot && (
                      <span className="rounded-full bg-amber/15 px-2.5 py-0.5 text-xs font-medium text-amber-ink">
                        Open to volunteers
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {member.bio}
                  </p>
                </div>

                {member.linkedinUrl && (
                  <div className="mt-5 border-t border-border/80 pt-4">
                    {member.linkedinUrl.startsWith("http") ? (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-laterite underline-offset-4 hover:underline"
                      >
                        Connect on LinkedIn
                      </a>
                    ) : (
                      <Link
                        href={member.linkedinUrl}
                        className="text-xs font-medium text-laterite underline-offset-4 hover:underline"
                      >
                        Volunteer with this team
                      </Link>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface px-6 py-5">
          <p className="text-sm text-ink">
            Have a technical talk, hands-on workshop, or want to help run the
            next Chennai meetup?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#contact?topic=Become+a+Speaker"
              className="rounded-lg bg-laterite px-4 py-2 text-xs font-medium text-canvas transition-colors hover:bg-laterite-hover"
            >
              Propose a talk
            </Link>
            <Link
              href="/#contact?topic=Volunteer"
              className="rounded-lg border border-border bg-canvas px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-surface-strong"
            >
              Join as volunteer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
