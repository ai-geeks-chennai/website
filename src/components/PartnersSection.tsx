import Link from "next/link";
import { partnersData } from "@/data/partners";

export function PartnersSection() {
  const activePartners = partnersData.filter(
    (p) => p.highlightBadge !== "Open Slot"
  );
  const openSlots = partnersData.filter(
    (p) => p.highlightBadge === "Open Slot"
  );

  return (
    <section id="partners" className="border-b border-border/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Venue hosts & partners
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Workspaces, hackathon collaborators, and Chennai developer
            communities that make our free, open sessions possible.
          </p>
        </div>

        <div className="mt-10 divide-y divide-border/80 border-y border-border">
          {activePartners.map((partner) => (
            <div
              key={partner.id}
              className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
            >
              <div className="sm:col-span-4">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {partner.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-laterite">
                  {partner.highlightBadge || partner.category}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-muted sm:col-span-6">
                {partner.roleDescription}
              </p>
              <div className="text-xs text-muted sm:col-span-2 sm:text-right">
                {partner.featuredEvent}
              </div>
            </div>
          ))}
        </div>

        {openSlots.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {openSlots.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col justify-between rounded-xl border border-dashed border-border bg-surface/70 p-6"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-2.5 py-0.5 text-xs font-medium text-amber-ink">
                    Open partnership
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                    {slot.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {slot.roleDescription}
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/#contact?topic=Partnership+%2F+Sponsorship"
                    className="text-sm font-medium text-laterite underline-offset-4 hover:underline"
                  >
                    Start a conversation
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
