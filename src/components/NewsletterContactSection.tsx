"use client";

import { useEffect, useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";

const contactTopics = [
  "Join Community",
  "Become a Speaker",
  "Volunteer",
  "Partnership / Sponsorship",
  "Host a Venue",
];

function parseTopicFromLocation(): string | null {
  if (typeof window === "undefined") return null;
  const hash = window.location.hash;
  const queryStart = hash.indexOf("?");
  if (queryStart !== -1) {
    const params = new URLSearchParams(hash.slice(queryStart + 1));
    const topic = params.get("topic");
    if (topic && contactTopics.includes(topic)) return topic;
  }
  const searchParams = new URLSearchParams(window.location.search);
  const queryTopic = searchParams.get("topic");
  if (queryTopic && contactTopics.includes(queryTopic)) return queryTopic;
  return null;
}

export function NewsletterContactSection() {
  const [topic, setTopic] = useState<string>(contactTopics[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const syncTopic = () => {
      const parsed = parseTopicFromLocation();
      if (parsed) setTopic(parsed);
    };
    syncTopic();
    window.addEventListener("hashchange", syncTopic);
    return () => window.removeEventListener("hashchange", syncTopic);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`[AI Geeks Chennai] ${topic} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Get involved
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Whether you want to attend the next meetup, give a talk, host a
              room in Chennai, or volunteer with the core team, write to us
              directly.
            </p>

            <div className="mt-8 border-t border-border pt-6">
              <h3 className="font-display text-base font-semibold text-ink">
                Community channels
              </h3>
              <ul className="mt-4 divide-y divide-border/70">
                {siteConfig.socialLinks.map((channel) => {
                  const isExternal = channel.href.startsWith("http");
                  return (
                    <li
                      key={channel.id}
                      className="flex items-baseline justify-between gap-4 py-3 text-sm"
                    >
                      <div>
                        <span className="font-medium text-ink">
                          {channel.label}
                        </span>
                        <p className="text-xs text-muted">
                          {channel.description}
                        </p>
                      </div>
                      <a
                        href={channel.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="shrink-0 text-xs font-medium text-laterite underline-offset-4 hover:underline"
                      >
                        {channel.handle}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <span className="block text-sm font-medium text-ink">
                  What would you like to do?
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {contactTopics.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setTopic(item);
                          setSubmitted(false);
                        }}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "bg-laterite text-canvas"
                            : "border border-border bg-canvas text-muted hover:text-ink"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-ink"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Sundaram"
                    className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-laterite focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-ink"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-laterite focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-ink"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick note about your talk idea, venue, or how you'd like to participate."
                  className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-laterite focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="rounded-lg bg-laterite px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-laterite-hover"
                >
                  {submitted ? "Email draft opened" : "Send message"}
                </button>
                <p className="text-xs text-muted">
                  Opens your email app addressed to{" "}
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="font-medium text-ink underline-offset-4 hover:underline"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
