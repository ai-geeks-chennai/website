import Image from "next/image";
import type { PartnerLogo } from "@/data/partners";

interface PartnerLogoMarqueeProps {
  logos: PartnerLogo[];
}

export function PartnerLogoMarquee({ logos }: PartnerLogoMarqueeProps) {
  return (
    <div
      className="partner-marquee mt-12 overflow-hidden"
      aria-label="Venue partner logos"
    >
      <div className="partner-marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20"
          >
            {logos.map((logo) => (
              <div
                key={`${copy}-${logo.id}`}
                title={logo.name}
                  className="partner-logo group grid h-24 w-48 shrink-0 place-items-center rounded-lg bg-white p-2 shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition duration-300 hover:scale-105 sm:h-28 sm:w-52"
              >
                <Image
                  src={logo.image}
                  alt={copy === 0 ? logo.name : ""}
                  aria-hidden={copy === 1}
                  sizes="(max-width: 640px) 192px, 208px"
                  className={`h-full w-full object-contain opacity-100 transition duration-300 group-hover:brightness-110 ${
                    ["yuniq", "synergech", "comcast"].includes(logo.id)
                      ? "-translate-y-1"
                      : ""
                  }`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
