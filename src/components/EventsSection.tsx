"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import anniversaryPhoto from "../../assets/e14.jpg";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ExternalLink,
  MapPin,
  Users,
} from "lucide-react";

interface JourneyEvent {
  number: number;
  title: string;
  date: string;
  venue?: string;
  mode?: string;
  collaboration?: string;
  speakers?: string;
  description: string;
  attendees?: string;
  image: string | StaticImageData;
  imageAlt: string;
  linkedinUrl?: string;
}

const journeyEvents: JourneyEvent[] = [
  {
    number: 1,
    title: "AI Geeks December Meetup: AI for Everyone",
    date: "December 14, 2024",
    venue: "YUNIQ",
    description:
      "Explored AI for everyone, the biological blueprint of AI, and document retrieval using computer vision.",
    image: "/images/events/e1.jpg",
    imageAlt: "AI Geeks December 2024 meetup",
  },
  {
    number: 2,
    title: "AI Workshop & Innovation Meetup",
    date: "December 2024",
    venue: "YUNIQ",
    collaboration: "Geek Coders",
    description:
      "An engaging AI workshop featuring expert speakers, innovation discussions, and knowledge sharing.",
    attendees: "80+",
    image: "/images/events/e2.jpg",
    imageAlt: "AI Workshop and Innovation Meetup",
  },
  {
    number: 3,
    title: "AI Geeks April Meetup: Exploring LLMs & AGI",
    date: "April 26, 2025",
    venue: "Synergech, Chennai",
    collaboration: "Geek Coders",
    description:
      "Explored LLMs, AGI, RAG, and CAG and their applications in modern AI.",
    attendees: "70+",
    image: "/images/events/e3.jpg",
    imageAlt: "AI Geeks April 2025 meetup",
  },
  {
    number: 4,
    title: "AI Geeks June Meetup: Beyond Prompt Engineering",
    date: "June 21, 2025",
    venue: "YUNIQ",
    description:
      "Technical sessions covering Prompt Engineering, Vision-Language Models (VLM), and Model Context Protocol (MCP).",
    attendees: "80+",
    image: "/images/events/e4.jpg",
    imageAlt: "AI Geeks June 2025 meetup",
  },
  {
    number: 5,
    title: "Generative AI Workshop: Building with GenAI",
    date: "August 30, 2025",
    venue: "Thoughtworks, Chennai",
    description:
      "An immersive workshop exploring Generative AI concepts, applications, and building AI-powered solutions.",
    attendees: "70+",
    image: "/images/events/e5.jpg",
    imageAlt: "Generative AI workshop at Thoughtworks",
  },
  {
    number: 6,
    title: "AI Geeks October Meetup: LangChain & LangGraph",
    date: "October 11, 2025",
    venue: "IBM, Chennai",
    description:
      "Explored LangChain, LangGraph, LLM-powered applications, and intelligent agent workflows.",
    image: "/images/events/e6.jpg",
    imageAlt: "AI Geeks October 2025 meetup",
  },
  {
    number: 7,
    title: "AI Geeks Buildathon: Build, Innovate & Create",
    date: "January 24, 2026",
    venue: "SQ1 Security Technology Private Limited",
    description:
      "A collaborative buildathon bringing innovators together to solve real-world challenges and build impactful technology solutions.",
    image: "/images/events/e7.jpg",
    imageAlt: "AI Geeks Buildathon",
  },
  {
    number: 8,
    title: "AI Geeks February Meetup: Multi-Agent AI Systems",
    date: "February 28, 2026",
    venue: "Talentship",
    description:
      "Explored Multi-Agent AI Systems, LangGraph, and intelligent agent orchestration.",
    image: "/images/events/e8.jpg",
    imageAlt: "AI Geeks February 2026 meetup",
  },
  {
    number: 9,
    title: "Verticals and Horizons of AI: AI Meetup",
    date: "May 2, 2026",
    venue: "Pearson",
    description:
      "Explored AI trends, emerging technology verticals, product innovation, and the future of Artificial Intelligence.",
    attendees: "120 expected",
    image: "/images/events/e9.jpg",
    imageAlt: "Verticals and Horizons of AI meetup",
  },
  {
    number: 10,
    title: "AI Geeks Meetup: Agentic AI at Enterprise Level",
    date: "2026 · Exact date to be confirmed",
    venue: "IBM Office, Chennai",
    description:
      "Explored enterprise Agentic AI, Kubernetes incident investigation, AI guardrails, CrewAI, LangChain, and AutoGen.",
    image: "/images/events/e10.jpg",
    imageAlt: "AI Geeks enterprise Agentic AI meetup",
  },
  {
    number: 12,
    title: "Prompt Wars 2026: Pre-Hackathon Session",
    date: "November 4, 2026",
    mode: "Online",
    collaboration: "Hack2skill",
    speakers: "Hari Nikesh R and Kishore Kumar",
    description:
      "An introductory session covering AI-powered development, prompt engineering, hackathon preparation, and innovative problem-solving.",
    image: "/images/events/e12.jpg",
    imageAlt: "Prompt Wars 2026 pre-hackathon session",
  },
  {
    number: 11,
    title:
      "Open Source in the Age of AI: From Code Generation to Real-World Impact",
    date: "November 11, 2026",
    mode: "Online",
    speakers: "Hari Nikesh R and Crystal Darling",
    description:
      "Explored AI-powered coding, open-source development, developer tools, and real-world AI applications.",
    image: "/images/events/e11.jpg",
    imageAlt: "Open Source in the Age of AI online session",
  },
  {
    number: 13,
    title: "Chennai AI Sangamam 2026: Dev Carnival",
    date: "December 5, 2026",
    venue: "Comcast India Engineering Center, Chennai",
    collaboration: "Dev Carnival and Chennai Tech Communities",
    description:
      "A full-day technology gathering featuring AI, open-source innovation, React engineering, technical sessions, and community networking.",
    image: "/images/events/e13.jpg",
    imageAlt: "Chennai AI Sangamam 2026",
  },
  {
    number: 14,
    title: "AI Geeks Chennai: 2nd Anniversary Tech Meetup",
    date: "December 12, 2026",
    venue: "YUNIQ, TICEL Bio Park, Thiruvanmiyur, Chennai",
    description:
      "Celebrating two years of AI Geeks Chennai with Codex hands-on workshops, Salesforce sessions, Dot Agent demonstrations, networking, and anniversary celebrations.",
    image: anniversaryPhoto,
    imageAlt: "AI Geeks Chennai second anniversary meetup",
  },
];

interface EventsSectionProps {
  showAllOnPage?: boolean;
}

export function EventsSection({ showAllOnPage = false }: EventsSectionProps) {
  const timelineRef = useRef<HTMLOListElement>(null);

  function scrollTimeline(direction: -1 | 1) {
    const timeline = timelineRef.current;
    const scroller = timeline?.parentElement;
    if (!scroller) return;

    scroller.scrollBy({
      left: direction * scroller.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="events"
      className="overflow-hidden border-b border-border/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-laterite">
              December 2024 — December 2026
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Our Journey Through Events
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              From our first meetup to building a thriving AI community —
              explore the milestones, collaborations and experiences that
              shaped AI Geeks Chennai.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {!showAllOnPage && (
              <Link
                href="/events"
                className="mr-1 text-sm font-medium text-laterite underline-offset-4 hover:underline"
              >
                Explore all milestones
              </Link>
            )}
            <button
              type="button"
              aria-label="Scroll events left"
              onClick={() => scrollTimeline(-1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-ink transition hover:border-laterite/60 hover:text-laterite"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Scroll events right"
              onClick={() => scrollTimeline(1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-ink transition hover:border-laterite/60 hover:text-laterite"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          role="region"
          aria-label="AI Geeks Chennai event timeline"
          className="mt-10 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth pb-6 pt-1 [scrollbar-color:#194154_transparent] [scrollbar-width:thin]"
        >
          <ol
            ref={timelineRef}
            className="relative flex w-max gap-5 px-1 pt-11"
          >
            <li
              aria-hidden="true"
              className="absolute left-0 right-0 top-[18px] h-px bg-gradient-to-r from-cyan-400/20 via-cyan-300/70 to-purple-400/60 shadow-[0_0_12px_rgba(84,217,255,0.45)]"
            />
            {journeyEvents.map((event) => (
              <li
                key={event.number}
                className="group relative w-[min(82vw,330px)] snap-start pt-2 sm:w-[320px] lg:w-[340px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-[-32px] z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-canvas bg-cyan-300 shadow-[0_0_0_4px_rgba(84,217,255,0.12),0_0_18px_5px_rgba(84,217,255,0.5)] transition duration-300 group-hover:scale-125 group-hover:bg-purple-300 group-hover:shadow-[0_0_0_5px_rgba(199,133,255,0.15),0_0_22px_6px_rgba(199,133,255,0.55)]"
                />
                <article
                  className={`h-full overflow-hidden rounded-2xl border bg-[linear-gradient(145deg,rgba(16,52,73,0.76),rgba(7,29,44,0.94))] shadow-[0_16px_42px_rgba(0,0,0,0.2)] transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_20px_48px_rgba(0,0,0,0.34),0_0_24px_rgba(84,217,255,0.1)] ${
                    event.number === 14
                      ? "border-purple-300/45 shadow-[0_0_30px_rgba(199,133,255,0.13)]"
                      : "border-white/10 hover:border-cyan-300/35"
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-strong">
                    <Image
                      src={event.image}
                      alt={event.imageAlt}
                      fill
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 320px, 340px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-canvas/80 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan-100 backdrop-blur">
                      EVENT {String(event.number).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex min-h-[290px] flex-col p-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-cyan-100/85">
                      <CalendarDays
                        className="h-3.5 w-3.5 shrink-0 text-laterite"
                        aria-hidden="true"
                      />
                      <span>{event.date}</span>
                    </div>

                    <h3 className="mt-3 line-clamp-2 min-h-[3.5rem] font-display text-lg font-semibold leading-snug text-ink">
                      {event.title}
                    </h3>

                    <div className="mt-3 flex min-h-5 items-start gap-2 text-xs leading-relaxed text-muted">
                      {event.mode ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-300"
                            aria-hidden="true"
                          />
                          {event.mode}
                        </span>
                      ) : event.venue ? (
                        <>
                          <MapPin
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-laterite"
                            aria-hidden="true"
                          />
                          <span className="line-clamp-1">{event.venue}</span>
                        </>
                      ) : (
                        <span>Venue not specified</span>
                      )}
                    </div>

                    <p className="mt-3 line-clamp-3 min-h-[3.75rem] text-sm leading-[1.3rem] text-muted">
                      {event.description}
                    </p>

                    {(event.collaboration ||
                      event.speakers ||
                      event.attendees) && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {event.collaboration && (
                          <span className="rounded-full border border-purple-300/20 bg-purple-300/[0.08] px-2.5 py-1 text-[10px] font-medium text-purple-100">
                            With {event.collaboration}
                          </span>
                        )}
                        {event.speakers && (
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-muted">
                            {event.speakers}
                          </span>
                        )}
                        {event.attendees && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-2.5 py-1 text-[10px] font-medium text-cyan-100">
                            <Users className="h-3 w-3" aria-hidden="true" />
                            {event.attendees}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-auto border-t border-white/[0.08] pt-4">
                      {event.linkedinUrl ? (
                        <a
                          href={event.linkedinUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-laterite transition hover:text-cyan-200"
                        >
                          View Event
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span className="text-xs text-muted/70">
                          Event post link unavailable
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-1 text-center text-xs text-muted/75 sm:hidden">
          Swipe to explore the timeline
        </p>
      </div>
    </section>
  );
}
