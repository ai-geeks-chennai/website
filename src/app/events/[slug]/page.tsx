import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { eventsData, getEventBySlug } from "@/data/events";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return eventsData.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) {
    return { title: "Event Not Found" };
  }
  return {
    title: event.title,
    description: event.shortSummary,
    openGraph: {
      title: event.title,
      description: event.shortSummary,
      images: [event.coverImage],
    },
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#050b14]">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/events"
            className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Events
          </Link>

          {/* Clean Event Header */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#081220]">
            <div className="relative aspect-[16/9] max-h-[420px] w-full bg-[#050b14]">
              <Image
                src={event.coverImage}
                alt={event.title}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
                priority
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-cyan-400">
                  {event.category} · {event.type}
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-400">{event.registrationStatus}</span>
              </div>

              <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-4xl">
                {event.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-5 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-cyan-400" />
                    {event.dateDisplay}
                    {event.timeDisplay ? ` · ${event.timeDisplay}` : ""}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    {event.venue}
                  </span>
                </div>

                <Link
                  href={event.registrationUrl || "/#contact?topic=Join+Community"}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  {event.category === "Upcoming"
                    ? "Register Now"
                    : "Join Future Editions"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Content & Sidebar */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <section className="minimal-card rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-white">
                  Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {event.overview}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {event.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="minimal-card rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-white">
                  Agenda & Schedule
                </h2>
                <div className="mt-5 divide-y divide-white/10">
                  {event.agenda.map((slot) => (
                    <div key={slot.title} className="py-4 first:pt-0 last:pb-0">
                      <p className="font-mono text-xs text-cyan-400">
                        {slot.time}
                      </p>
                      <h3 className="mt-1 font-display text-base font-semibold text-white">
                        {slot.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {slot.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {event.galleryImages.length > 0 && (
                <section className="minimal-card rounded-2xl p-6 sm:p-8">
                  <h2 className="font-display text-xl font-bold text-white">
                    Event Photographs & Posters
                  </h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {event.galleryImages.map((imgSrc, i) => (
                      <div
                        key={imgSrc}
                        className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#050b14]"
                      >
                        <Image
                          src={imgSrc}
                          alt={`${event.title} photo ${i + 1}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 360px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="minimal-card rounded-2xl p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Speakers & Mentors
                </h2>
                <div className="mt-4 space-y-4">
                  {event.speakers.map((speaker) => (
                    <div
                      key={speaker.name}
                      className="border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <p className="font-display text-sm font-semibold text-white">
                        {speaker.name}
                      </p>
                      <p className="text-xs text-cyan-400">{speaker.role}</p>
                      <p className="text-xs text-slate-400">
                        {speaker.organization}
                      </p>
                      {speaker.topic && (
                        <p className="mt-1.5 text-xs text-slate-300">
                          {speaker.topic}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="minimal-card rounded-2xl p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Sponsors & Partners
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {event.sponsorsAndPartners.map((partner) => (
                    <span
                      key={partner}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-200"
                    >
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
