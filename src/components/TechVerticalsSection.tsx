import { aiVerticals } from "@/data/verticals";

export function TechVerticalsSection() {
  return (
    <section id="topics" className="border-b border-border/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            What we explore and build
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Ten technical tracks covered across our meetups, buildathons, and
            hands-on engineering labs.
          </p>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-0 border-t border-border md:grid-cols-2">
          {aiVerticals.map((vertical) => (
            <div
              key={vertical.id}
              className="border-b border-border/80 py-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {vertical.title}
                </h3>
                <span className="text-xs font-medium text-laterite">
                  {vertical.tag}
                </span>
              </div>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
                {vertical.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
