export type TeamCategory =
  | "Leadership Team"
  | "Organizing Team"
  | "Technical Team"
  | "Design & Content Team"
  | "Event Operations Team"
  | "Outreach & Partnerships Team";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  team: TeamCategory;
  bio: string;
  photo?: string;
  linkedinUrl?: string;
  isHiringSlot?: boolean;
}

export const teamCategories: TeamCategory[] = [
  "Leadership Team",
  "Organizing Team",
  "Technical Team",
  "Design & Content Team",
  "Event Operations Team",
  "Outreach & Partnerships Team",
];

/**
 * CENTRALIZED TEAM CONFIGURATION
 * ------------------------------
 * Add verified team members and headshots here.
 * Cards without a photo gracefully render an editorial monogram badge
 * rather than synthetic stock faces.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "crystal-darling",
    name: "Crystal Darling",
    role: "Lead & Organizer, AI Geeks Chennai",
    team: "Leadership Team",
    bio: "Driving AI Geeks Chennai's vision, community meetups, collaborative hackathons, and developer ecosystem growth since founding.",
    linkedinUrl: "https://www.linkedin.com/search/results/all/?keywords=Crystal%20Darling%20AI%20Geeks",
  },
  {
    id: "organizing-core",
    name: "Organizing & Program Team",
    role: "Meetup Curation & Community Experience",
    team: "Organizing Team",
    bio: "Coordinating monthly meetup agendas, speaker curation, attendee onboarding, and Luma event operations across Chennai.",
    linkedinUrl: "/#contact?topic=Volunteer",
    isHiringSlot: true,
  },
  {
    id: "technical-core",
    name: "Technical & Workshop Team",
    role: "Hands-On Labs, Buildathons & AI Mentorship",
    team: "Technical Team",
    bio: "Designing GenAI workshops, Agentic AI demos, Prompt War challenges, and mentoring builders during buildathons.",
    linkedinUrl: "/#contact?topic=Volunteer",
    isHiringSlot: true,
  },
  {
    id: "design-content-core",
    name: "Design & Content Team",
    role: "Event Posters, Visual Identity & Storytelling",
    team: "Design & Content Team",
    bio: "Crafting event posters, speaker spotlights, photography curation, and community recaps across social platforms.",
    linkedinUrl: "/#contact?topic=Volunteer",
    isHiringSlot: true,
  },
  {
    id: "operations-core",
    name: "Event Operations Team",
    role: "Venue Logistics, Check-in & Stage Ops",
    team: "Event Operations Team",
    bio: "Managing smooth on-ground registration, AV readiness, and hospitality at partner venues across Chennai.",
    linkedinUrl: "/#contact?topic=Volunteer",
    isHiringSlot: true,
  },
  {
    id: "outreach-core",
    name: "Outreach & Partnerships Team",
    role: "Sponsors, Venue Hosts & Campus Ambassadors",
    team: "Outreach & Partnerships Team",
    bio: "Building collaborations with tech companies, coworking hubs, Hack2Skill, and peer developer communities in Chennai.",
    linkedinUrl: "/#contact?topic=Partnership+%2F+Sponsorship",
    isHiringSlot: true,
  },
];
