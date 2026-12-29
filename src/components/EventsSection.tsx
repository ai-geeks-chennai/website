"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { eventsData, type CommunityEvent } from "@/data/events";

interface EventsSectionProps {
  showAllOnPage?: boolean;
}

type EventTypeFilter = "All" | CommunityEvent["type"];

const typeFilters: EventTypeFilter[] = [
  "All",
  "Meetup",
  "Hackathon",
  "Workshop",
  "Conference",
  "Online Session",
];

export function EventsSection({ showAllOnPage = false }: EventsSectionProps) {
  const [selectedType, setSelectedType] = useState<EventTypeFilter>("All");

  const upcomingEvents = eventsData.filter((e) => e.category === "Upcoming");
  const pastEvents = eventsData.filter((e) => e.category === "Past");

  const filteredPast =
    selectedType === "All"
      ? pastEvents
      : pastEvents.filter((e) => e.type === selectedType);

  const visiblePast = showAllOnPage ? filteredPast : filteredPast.slice(0, 6);

  return (
    <section id="events" className="border-b border-border/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {showAllOnPage ? "All events & highlights" : "Events"}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Monthly meetups, 24-hour prompt hackathons, hands-on GenAI
              workshops, and citywide developer gatherings across Chennai.
            </p>
          </div>
          {!showAllOnPage && (
            <Link
              href="/events"
              className="text-sm font-medium text-laterite underline-offset-4 hover:underline"
            >
              View full archive ({eventsData.length})
            </Link>
          )}
        </div>

        {/* Upcoming Spotlight */}
        {upcomingEvents.length > 0 && (
          <div className="mt-10 space-y-6">
            {upcomingEvents.map((event) => (
              <article
                key={event.slug}
                className="grid overflow-hidden rounded-xl border border-border bg-surface lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] bg-surface-strong lg:col-span-5 lg:aspect-auto">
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
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-2.5 py-1 text-amber-ink">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-amber"
                          aria-hidden="true"
                        />
                        Upcoming {event.type}
                      </span>
                      <span className="text-muted">
                        {event.registrationStatus}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">
                      <Link
                        href={`/events/${event.slug}`}
                        className="transition-colors hover:text-laterite"
                      >
                        {event.title}
                      </Link>
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                      {event.shortSummary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-laterite" />
                        {event.dateDisplay}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-laterite" />
                        {event.venue}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border/80 pt-5">
                    <Link
                      href={
                        event.registrationUrl ||
                        "/#contact?topic=Join+Community"
                      }
                      className="rounded-lg bg-laterite px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-laterite-hover"
                    >
                      Notify me when seats open
                    </Link>
                    <Link
                      href={`/events/${event.slug}`}
                      className="text-sm font-medium text-ink underline-offset-4 hover:text-laterite hover:underline"
                    >
                      Read session details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Past Archive Filter + List */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
            <h3 className="font-display text-xl font-semibold text-ink">
              Past editions
            </h3>

            <div
              role="tablist"
              aria-label="Filter past events by format"
              className="flex flex-wrap gap-1.5"
            >
              {typeFilters.map((filter) => {
                const active = selectedType === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedType(filter)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-laterite text-canvas"
                        : "bg-surface text-muted hover:bg-surface-strong hover:text-ink"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {visiblePast.length === 0 ? (
            <p className="py-10 text-sm text-muted">
              No past events match this format yet.
            </p>
          ) : (
            <div className="divide-y divide-border/80">
              {visiblePast.map((event) => (
                <article
                  key={event.slug}
                  className="grid items-center gap-5 py-6 sm:grid-cols-12"
                >
                  <Link
                    href={`/events/${event.slug}`}
                    className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-surface sm:col-span-4 md:col-span-3"
                  >
                    <Image
                      src={event.coverImage}
                      alt={event.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 260px"
                      className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="sm:col-span-8 md:col-span-9">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                      <span className="font-medium text-laterite">
                        {event.type}
                      </span>
                      <span>{event.dateDisplay}</span>
                      <span>{event.venue}</span>
                    </div>

                    <h4 className="mt-2 font-display text-lg font-semibold text-ink sm:text-xl">
                      <Link
                        href={`/events/${event.slug}`}
                        className="transition-colors hover:text-laterite"
                      >
                        {event.title}
                      </Link>
                    </h4>

                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                      {event.shortSummary}
                    </p>

                    <div className="mt-3">
                      <Link
                        href={`/events/${event.slug}`}
                        className="text-sm font-medium text-laterite underline-offset-4 hover:underline"
                      >
                        View recap & photos
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
