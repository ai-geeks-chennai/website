"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "./SectionHeader";

export function NewsletterContactSection() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Join Community");
  const [message, setMessage] = useState("");
  const [contactStatus, setContactStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const syncTopicFromUrl = () => {
      const hashQuery = window.location.hash.split("?")[1] || "";
      const params = new URLSearchParams(hashQuery || window.location.search);
      const topic = params.get("topic");
      const validTopics = [
        "Join Community",
        "Become a Speaker",
        "Volunteer",
        "Partnership / Sponsorship",
        "General Inquiry",
      ];
      if (topic && validTopics.includes(topic)) {
        setSubject(topic);
      }
    };

    syncTopicFromUrl();
    window.addEventListener("hashchange", syncTopicFromUrl);
    window.addEventListener("popstate", syncTopicFromUrl);
    return () => {
      window.removeEventListener("hashchange", syncTopicFromUrl);
      window.removeEventListener("popstate", syncTopicFromUrl);
    };
  }, []);

  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterMsg({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }
    setNewsletterMsg({
      type: "success",
      text: `Subscribed ${newsletterEmail.trim()} for AI Geeks Chennai updates.`,
    });
    setNewsletterEmail("");
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email) || message.trim().length < 10) {
      setContactStatus({
        type: "error",
        text: "Please enter your name, a valid email, and a message (10+ characters).",
      });
      return;
    }
    setContactStatus({
      type: "success",
      text: `Thanks, ${name.trim()}! Your "${subject}" note has been captured. You can also email ${siteConfig.contactEmail}.`,
    });
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#050b14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Simple Updates Bar */}
        <div className="minimal-card mb-16 flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs text-cyan-400 uppercase">
              Newsletter
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
              Stay updated on upcoming meetups.
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Event announcements, speaker drops, and hackathon registrations.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="flex flex-col gap-2.5 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 rounded-xl border border-white/15 bg-[#050b14] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Subscribe
              </button>
            </form>
            {newsletterMsg && (
              <p
                role="status"
                className={`mt-2 flex items-center gap-1.5 text-xs ${
                  newsletterMsg.type === "success"
                    ? "text-emerald-300"
                    : "text-rose-300"
                }`}
              >
                {newsletterMsg.type === "success" && (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                )}
                {newsletterMsg.text}
              </p>
            )}
          </div>
        </div>

        <SectionHeader
          eyebrow="Contact"
          title="Connect With AI Geeks Chennai."
          description="Reach out for speaker proposals, venue hosting, sponsorships, or community collaboration."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Official Links List */}
          <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#081220]/60 lg:col-span-5">
            {siteConfig.socialLinks.map((social) => {
              const isExternal = social.href.startsWith("http");
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="flex items-center justify-between gap-4 p-4 transition hover:bg-white/[0.03]"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {social.label}
                    </p>
                    <p className="text-xs text-cyan-400">{social.handle}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500" />
                </a>
              );
            })}
          </div>

          {/* Minimal Contact Form */}
          <div className="minimal-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/15 bg-[#050b14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-white/15 bg-[#050b14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#050b14] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="Join Community">Join Community</option>
                  <option value="Become a Speaker">Become a Speaker</option>
                  <option value="Volunteer">Become a Volunteer</option>
                  <option value="Partnership / Sponsorship">
                    Partnership / Sponsorship / Venue Host
                  </option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your message..."
                  className="w-full rounded-xl border border-white/15 bg-[#050b14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {contactStatus && (
                <div
                  role="status"
                  className={`rounded-xl border px-4 py-2.5 text-xs ${
                    contactStatus.type === "success"
                      ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-400/30 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  {contactStatus.text}
                </div>
              )}

              <button
                type="submit"
                className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
