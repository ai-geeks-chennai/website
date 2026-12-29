import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Check, MapPin } from "lucide-react";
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

  const isUpcoming = event.category === "Upcoming";

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Link
            href="/events"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            All events
          </Link>

          {/* Header */}
          <header className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="relative aspect-[16/9] max-h-[440px] w-full bg-surface-strong">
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
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                {isUpcoming ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-2.5 py-1 text-amber-ink">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-amber"
                      aria-hidden="true"
                    />
                    Upcoming {event.type}
                  </span>
                ) : (
                  <span className="text-laterite">{event.type}</span>
                )}
                <span className="text-muted">{event.registrationStatus}</span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {event.title}
              </h1>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/80 pt-5">
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-laterite" />
                    {event.dateDisplay}
                    {event.timeDisplay ? ` (${event.timeDisplay})` : ""}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-laterite" />
                    {event.venue}
                  </span>
                </div>

                <Link
                  href={
                    event.registrationUrl || "/#contact?topic=Join+Community"
                  }
                  className="rounded-lg bg-laterite px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-laterite-hover"
                >
                  {isUpcoming ? "Notify me when seats open" : "Join future editions"}
                </Link>
              </div>
            </div>
          </header>

          {/* Content & Sidebar */}
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <section>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Overview
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                  {event.overview}
                </p>

                <ul className="mt-6 space-y-3 border-t border-border pt-6">
                  {event.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink/90"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-laterite" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="border-t border-border pt-8">
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Agenda
                </h2>
                <div className="mt-5 divide-y divide-border/80 border-y border-border">
                  {event.agenda.map((slot) => (
                    <div key={slot.title} className="py-4">
                      <p className="text-xs font-medium text-laterite">
                        {slot.time}
                      </p>
                      <h3 className="mt-1 font-display text-base font-semibold text-ink">
                        {slot.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {slot.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {event.galleryImages.length > 0 && (
                <section className="border-t border-border pt-8">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Photos & posters
                  </h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {event.galleryImages.map((imgSrc, i) => (
                      <div
                        key={imgSrc}
                        className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface"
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
              <div className="rounded-xl border border-border bg-surface p-6">
                <h2 className="font-display text-lg font-semibold text-ink">
                  Speakers & mentors
                </h2>
                <div className="mt-4 divide-y divide-border/80">
                  {event.speakers.map((speaker) => (
                    <div
                      key={speaker.name}
                      className="py-3.5 first:pt-0 last:pb-0"
                    >
                      <p className="font-display text-sm font-semibold text-ink">
                        {speaker.name}
                      </p>
                      <p className="text-xs font-medium text-laterite">
                        {speaker.role}
                      </p>
                      <p className="text-xs text-muted">
                        {speaker.organization}
                      </p>
                      {speaker.topic && (
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                          {speaker.topic}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface p-6">
                <h2 className="font-display text-lg font-semibold text-ink">
                  Partners
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {event.sponsorsAndPartners.map((partner) => (
                    <span
                      key={partner}
                      className="rounded-md border border-border bg-canvas px-3 py-1.5 text-xs font-medium text-ink"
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
