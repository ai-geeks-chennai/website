"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { CommunityEvent, eventsData } from "@/data/events";
import { SectionHeader } from "./SectionHeader";

interface EventsSectionProps {
  showAllOnPage?: boolean;
}

export function EventsSection({ showAllOnPage = false }: EventsSectionProps) {
  const [selectedType, setSelectedType] = useState<string>("All");

  const upcomingEvents = eventsData.filter((e) => e.category === "Upcoming");
  const pastEvents = eventsData.filter((e) => e.category === "Past");

  const eventTypes = [
    "All",
    "Meetup",
    "Hackathon",
    "Workshop",
    "Conference",
    "Online Session",
  ];

  const filteredPast =
    selectedType === "All"
      ? pastEvents
      : pastEvents.filter((e) => e.type === selectedType);

  return (
    <section
      id="events"
      className="border-t border-white/10 bg-[#050b14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Events"
          title="Where Ideas Meet Innovation."
          description="Upcoming community sessions and highlights from our past meetups, workshops, hackathons, and Chennai AI Sangamam."
          action={
            !showAllOnPage ? (
              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
              >
                All Events
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : undefined
          }
        />

        {/* A. UPCOMING EVENTS */}
        <div className="mb-16">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-white">
              Upcoming Events
            </h3>
            <span className="font-mono text-xs text-cyan-400">
              {upcomingEvents.length} Upcoming
            </span>
          </div>

          {upcomingEvents.length > 0 ? (
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <UpcomingEventRow key={event.slug} event={event} />
              ))}
            </div>
          ) : (
            <div className="minimal-card rounded-2xl p-8 text-center">
              <p className="font-display text-lg font-semibold text-white">
                Next Meetup Announcement Coming Soon
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                Subscribe or join our community channels to get notified when registrations open.
              </p>
              <Link
                href="/#contact?topic=Join+Community"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950"
              >
                Get Notified
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>

        {/* B. PAST EVENTS */}
        <div>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-lg font-semibold text-white">
              Past Events & Highlights
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {eventTypes.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "bg-cyan-400 text-slate-950"
                        : "border border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredPast.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPast.map((event, idx) => (
                <PastEventCard key={event.slug} event={event} index={idx} />
              ))}
            </div>
          ) : (
            <div className="minimal-card rounded-2xl p-8 text-center text-sm text-slate-400">
              No past events matched &ldquo;{selectedType}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function UpcomingEventRow({ event }: { event: CommunityEvent }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="minimal-card minimal-card-hover grid overflow-hidden rounded-2xl lg:grid-cols-12"
    >
      <div className="relative aspect-[16/10] bg-[#050b14] lg:col-span-5 lg:aspect-auto">
        <Image
          src={event.coverImage}
          alt={event.title}
          fill
          sizes="(max-width: 1024px) 100vw, 440px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
        <div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
            <span className="text-cyan-400">{event.registrationStatus}</span>
            <span>·</span>
            <span>{event.type}</span>
          </div>

          <h4 className="mt-2.5 font-display text-2xl font-bold text-white">
            {event.title}
          </h4>

          <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-cyan-400" />
              {event.dateDisplay}
              {event.timeDisplay ? ` · ${event.timeDisplay}` : ""}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {event.venue}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {event.shortSummary}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          <Link
            href={event.registrationUrl || `/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Register Now
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:text-white"
          >
            Event Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function PastEventCard({
  event,
  index,
}: {
  event: CommunityEvent;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.04 }}
      className="minimal-card minimal-card-hover group flex flex-col overflow-hidden rounded-2xl"
    >
      <Link
        href={`/events/${event.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#050b14]"
      >
        <Image
          src={event.coverImage}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, 380px"
          className="object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
            <span className="text-cyan-400">{event.dateDisplay}</span>
            <span>·</span>
            <span>{event.type}</span>
          </div>

          <h4 className="mt-2 font-display text-lg font-semibold text-white transition group-hover:text-cyan-300">
            <Link href={`/events/${event.slug}`}>{event.title}</Link>
          </h4>

          <p className="mt-1.5 text-xs text-slate-400">{event.venue}</p>

          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-300/90">
            {event.shortSummary}
          </p>
        </div>

        <div className="mt-5 border-t border-white/10 pt-3.5">
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 transition hover:text-cyan-300"
          >
            View Highlights
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
