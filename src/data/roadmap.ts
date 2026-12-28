export interface RoadmapNode {
  id: string;
  phase: string;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  eventSlug?: string;
  tags: string[];
  accent: "cyan" | "coral" | "violet";
}

/**
 * Community & Events Roadmap (inspired by Chennai React's storytelling timeline)
 * Chronologically highlights AI Geeks Chennai from its founding to flagship milestones.
 */
export const roadmapMilestones: RoadmapNode[] = [
  {
    id: "founding",
    phase: "CHAPTER 01 · ORIGIN",
    date: "December 14, 2024",
    title: "AI Geeks Chennai Founded",
    subtitle: "Sparking an open, builder-first AI movement in Chennai",
    description:
      "Launched on December 14, 2024 with a clear mission: bring students, developers, researchers, and founders together to learn, build, innovate, and grow in Artificial Intelligence.",
    image: "/images/events/e1.jpg",
    eventSlug: "ai-geeks-community-meetups",
    tags: ["Founded", "YuniQ", "First Gathering"],
    accent: "cyan",
  },
  {
    id: "early-meetups",
    phase: "CHAPTER 02 · MOMENTUM",
    date: "Early 2025",
    title: "AI Geeks Community Meetups",
    subtitle: "Packed rooms at YuniQ & Chennai tech hubs",
    description:
      "Recurring in-person meetups grew rapidly from intimate circle discussions into packed halls—featuring practical ML/LLM talks, live demos, and inclusive networking.",
    image: "/images/events/e2.jpg",
    eventSlug: "ai-geeks-community-meetups",
    tags: ["YuniQ", "Monthly Meetups", "Networking"],
    accent: "violet",
  },
  {
    id: "workshops-buildathon",
    phase: "CHAPTER 03 · BUILD & LEARN",
    date: "2025",
    title: "GenAI Workshops & AI Geeks Buildathon / Ideathon",
    subtitle: "Hands-on prototyping at SQ1, Pearson & collaborative workspaces",
    description:
      "Moved from talks to shipping code through GenAI workshops, AI-powered developer enablement sessions, and our Buildathon / Ideathon sprints.",
    image: "/images/events/e5.jpg",
    eventSlug: "ai-geeks-buildathon-ideathon",
    tags: ["Buildathon", "SQ1", "Pearson", "GenAI"],
    accent: "coral",
  },
  {
    id: "prompt-war",
    phase: "CHAPTER 04 · HACKATHON",
    date: "2025 – 2026",
    title: "Prompt War – 24-Hour AI Hackathon",
    subtitle: "In collaboration with Hack2Skill (H2S)",
    description:
      "Challenged builders across a 24-hour prompt engineering & AI sprint, kicked off by the Prompt Wars Pre-Session with Hari Nikesh R. (Tiket.com) & Kishore Kumar (Ingram Micro).",
    image: "/images/events/e12.jpg",
    eventSlug: "prompt-war-24-hour-ai-hackathon",
    tags: ["Hack2Skill", "24-Hour Hackathon", "Prompt Wars"],
    accent: "cyan",
  },
  {
    id: "sangamam-2026",
    phase: "CHAPTER 05 · ECOSYSTEM",
    date: "2026",
    title: "Chennai AI Sangamam 2026 & 10th Meetup",
    subtitle: "Agentic AI at Enterprise Level + Citywide Community Convergence",
    description:
      "Celebrated our 10th Meetup diving into Enterprise Agentic AI and united Chennai's tech ecosystems under Chennai AI Sangamam 2026 with 100+ attendees.",
    image: "/images/events/e10.jpg",
    eventSlug: "ai-geeks-10th-meetup-agentic-ai",
    tags: ["10th Meetup", "Chennai AI Sangamam", "Agentic AI"],
    accent: "coral",
  },
  {
    id: "open-source-ai",
    phase: "CHAPTER 06 · OPEN SOURCE",
    date: "November 11, 2026",
    title: "Open Source in the Age of AI",
    subtitle: "From Code Generation to Real-World Impact",
    description:
      "Hosted Hari Nikesh R. (Quinbay) and Crystal Darling (AI Geeks) exploring how open-source engineering and AI tools converge for real-world software impact.",
    image: "/images/events/e11.jpg",
    eventSlug: "open-source-in-the-age-of-ai",
    tags: ["Open Source AI", "Quinbay", "Community Talk"],
    accent: "violet",
  },
  {
    id: "next-chapter",
    phase: "NEXT · ONWARDS",
    date: "2026 & Beyond",
    title: "Upcoming Meetups, Hackathons & Partnerships",
    subtitle: "Building Chennai's premier AI ecosystem together",
    description:
      "Join us as a builder, volunteer, speaker, or venue/technology partner as we scale into larger buildathons, specialized AI tracks, and collaborative conferences.",
    image: "/images/events/e13.jpg",
    eventSlug: "upcoming-community-meetup-chennai",
    tags: ["Open for Speakers", "Partner With Us", "Join Now"],
    accent: "cyan",
  },
];
