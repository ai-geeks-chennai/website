import Image from "next/image";
import { Linkedin } from "lucide-react";
import type { CommunityMember } from "@/data/people";

interface TeamMemberCardProps {
  member: CommunityMember;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <article className="group flex flex-col items-center px-2 py-4 text-center transition duration-300 hover:-translate-y-1">
      <div className="relative h-32 w-32 rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-purple-400 p-[2px] shadow-[0_0_22px_rgba(84,217,255,0.12)] transition duration-300 group-hover:scale-[1.04] group-hover:shadow-[0_0_30px_rgba(84,217,255,0.34)] sm:h-36 sm:w-36">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-surface-strong">
          {member.photo ? (
            <Image
              src={member.photo}
              alt={member.name}
              fill
              sizes="(max-width: 640px) 128px, 144px"
              className="object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={`${member.name} initials`}
              className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_25%,rgba(84,217,255,0.24),transparent_58%),linear-gradient(145deg,#123c56,#101c43_75%)] font-display text-3xl font-semibold tracking-wide text-cyan-100"
            >
              {getInitials(member.name)}
            </div>
          )}
        </div>
        {member.linkedinUrl && (
          <a
            href={member.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
            className="absolute bottom-1 right-1 grid h-8 w-8 translate-y-1 place-items-center rounded-full border border-white/15 bg-[#0a66c2] text-white opacity-0 shadow-lg transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>

      <h3 className="mt-4 font-display text-base font-semibold text-ink transition-colors group-hover:text-cyan-100 sm:text-lg">
        {member.name}
      </h3>
      {member.role && (
        <p className="mt-1 text-sm leading-snug text-muted">{member.role}</p>
      )}
      <p className="mt-2 text-xs font-medium text-laterite">{member.team}</p>
    </article>
  );
}
