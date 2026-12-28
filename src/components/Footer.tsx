import Image from "next/image";
import Link from "next/link";
import { eventsData } from "@/data/events";
import { siteConfig } from "@/data/site";

export function Footer() {
  const featuredEvents = eventsData.slice(0, 4);

  return (
    <footer className="border-t border-white/10 bg-[#040911] pt-14 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/#home" className="inline-flex items-center gap-2.5">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#05192B]">
                <Image
                  src={siteConfig.logoPath}
                  alt="AI Geeks Chennai Logo"
                  fill
                  sizes="40px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-display text-base font-bold text-white">
                AI Geeks <span className="text-cyan-400">Chennai</span>
              </span>
            </Link>

            <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-slate-400">
              Connecting AI enthusiasts, developers, students, researchers, and founders in Chennai since {siteConfig.foundedDate}.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              {siteConfig.contactEmail} · {siteConfig.city}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs text-slate-400 uppercase">
              Navigate
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-slate-400">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Events */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs text-slate-400 uppercase">
              Events
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-slate-400">
              {featuredEvents.map((ev) => (
                <li key={ev.slug}>
                  <Link
                    href={`/events/${ev.slug}`}
                    className="line-clamp-1 hover:text-white"
                  >
                    {ev.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/events" className="text-cyan-400 hover:text-cyan-300">
                  All events →
                </Link>
              </li>
            </ul>
          </div>

          {/* Channels */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs text-slate-400 uppercase">
              Channels
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-slate-400">
              {siteConfig.socialLinks.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="hover:text-white"
                    >
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-medium text-slate-300">
            {siteConfig.tagline}
          </p>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} AI Geeks Chennai
          </p>
        </div>
      </div>
    </footer>
  );
}
