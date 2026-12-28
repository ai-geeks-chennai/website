export interface EventSpeakerRef {
  name: string;
  role: string;
  organization: string;
  topic?: string;
}

export interface AgendaItem {
  time: string;
  title: string;
  description: string;
}

export interface CommunityEvent {
  slug: string;
  title: string;
  category: "Upcoming" | "Past";
  type: "Meetup" | "Hackathon" | "Workshop" | "Conference" | "Online Session";
  dateDisplay: string;
  timeDisplay?: string;
  venue: string;
  organization?: string;
  coverImage: string;
  galleryImages: string[];
  shortSummary: string;
  overview: string;
  registrationStatus: string;
  registrationUrl?: string;
  highlights: string[];
  agenda: AgendaItem[];
  speakers: EventSpeakerRef[];
  sponsorsAndPartners: string[];
  featuredInRoadmap?: boolean;
}

/**
 * CENTRALIZED EVENTS CONFIGURATION
 * --------------------------------
 * Add upcoming events or new past highlights directly here.
 * All homepage cards, the /events directory, and /events/[slug] pages
 * read from this single source of truth.
 */
export const eventsData: CommunityEvent[] = [
  // ========================
  // UPCOMING EVENTS
  // ========================
  {
    slug: "upcoming-community-meetup-chennai",
    title: "AI Geeks Chennai – Upcoming Community Meetup & Demo Day",
    category: "Upcoming",
    type: "Meetup",
    dateDisplay: "Date To Be Announced",
    timeDisplay: "Weekend Morning Session · 3 Hours",
    venue: "Chennai Tech Hub (Venue Partner TBA)",
    organization: "AI Geeks Chennai",
    coverImage: "/images/events/e10.jpg",
    galleryImages: ["/images/events/e10.jpg", "/images/events/e2.jpg"],
    shortSummary:
      "Our next in-person Chennai edition featuring live Agentic AI demos, GenAI engineering talks, and open community networking.",
    overview:
      "Join developers, students, researchers, and AI builders across Chennai for our upcoming edition. Expect practical engineering walkthroughs, open-mic lightning demos, and direct networking with speakers and fellow practitioners. Want to host or speak at this edition? Reach out via our Get Involved channels.",
    registrationStatus: "Registrations Opening Soon",
    registrationUrl: "/#contact?topic=Join+Community",
    highlights: [
      "Technical talks on Agentic AI, LLMs, and real-world deployment",
      "Community lightning demos from Chennai builders",
      "Networking with industry mentors, students, and founders",
    ],
    agenda: [
      {
        time: "Session 01",
        title: "Check-in & Community Icebreaker",
        description: "Meet fellow Chennai AI builders, students, and engineers.",
      },
      {
        time: "Session 02",
        title: "Keynote & Deep-Dive Technical Talk",
        description: "Production AI engineering patterns and architecture walkthrough.",
      },
      {
        time: "Session 03",
        title: "Hands-On Demo & Community Showcase",
        description: "Live prototypes, Q&A, and open community collaboration.",
      },
    ],
    speakers: [
      {
        name: "Call for Speakers Open",
        role: "Submit a Talk or Lightning Demo",
        organization: "AI Geeks Chennai",
        topic: "Agentic AI, RAG, Open Source AI, Applied ML",
      },
    ],
    sponsorsAndPartners: ["Venue & Sponsorship Slots Open"],
  },

  // ========================
  // PAST EVENTS & HIGHLIGHTS
  // ========================
  {
    slug: "open-source-in-the-age-of-ai",
    title: "Open Source in the Age of AI: From Code Generation to Real-World Impact",
    category: "Past",
    type: "Online Session",
    dateDisplay: "November 11, 2026",
    timeDisplay: "7:00 PM – 8:00 PM IST",
    venue: "Online Community Session",
    organization: "AI Geeks Chennai",
    coverImage: "/images/events/e11.jpg",
    galleryImages: ["/images/events/e11.jpg", "/images/events/e6.jpg"],
    shortSummary:
      "An interactive evening session exploring how open-source ecosystems and AI code generation create real-world engineering impact.",
    overview:
      "Hosted on Wednesday, November 11, 2026, this focused session examined the intersection of Open Source software and AI-assisted development—moving beyond boilerplate code generation to meaningful, maintainable real-world contributions.",
    registrationStatus: "Completed",
    highlights: [
      "Deep-dive on open-source contributions in the era of AI coding tools",
      "Real-world engineering practices and community collaboration workflows",
      "Live Q&A with speakers from Quinbay and AI Geeks Chennai",
    ],
    agenda: [
      {
        time: "7:00 PM",
        title: "Community Welcome & Context Setting",
        description: "Opening remarks by Crystal Darling, Lead & Organizer of AI Geeks.",
      },
      {
        time: "7:10 PM",
        title: "Open Source in the Age of AI",
        description:
          "From code generation to real-world impact with Hari Nikesh R., Senior Software Engineer at Quinbay.",
      },
      {
        time: "7:45 PM",
        title: "Interactive Q&A & Takeaways",
        description: "Audience discussion on open-source AI tooling and career growth.",
      },
    ],
    speakers: [
      {
        name: "Hari Nikesh R.",
        role: "Senior Software Engineer",
        organization: "Quinbay",
        topic: "Open Source in the Age of AI",
      },
      {
        name: "Crystal Darling",
        role: "Lead and Organizer",
        organization: "AI Geeks Chennai",
        topic: "Community Host & Speaker",
      },
    ],
    sponsorsAndPartners: ["AI Geeks Chennai"],
    featuredInRoadmap: true,
  },
  {
    slug: "ai-geeks-10th-meetup-agentic-ai",
    title: "AI Geeks 10th Meetup – Agentic AI at Enterprise Level",
    category: "Past",
    type: "Meetup",
    dateDisplay: "2026 Milestone Edition",
    venue: "Chennai Tech Venue",
    organization: "AI Geeks Chennai",
    coverImage: "/images/events/e10.jpg",
    galleryImages: ["/images/events/e10.jpg", "/images/events/e6.jpg", "/images/events/e4.jpg"],
    shortSummary:
      "Celebrating our 10th community meetup with a packed room diving deep into Agentic AI at Enterprise Level.",
    overview:
      "A landmark 10th edition for AI Geeks Chennai! Bringing together dozens of developers, students, and AI practitioners for technical sessions focused on designing and deploying Agentic AI systems at enterprise scale.",
    registrationStatus: "Completed",
    highlights: [
      "10th community meetup milestone celebrated with a full house",
      "Focused theme: Agentic AI at Enterprise Level",
      "Cross-community networking and interactive speaker Q&A",
    ],
    agenda: [
      {
        time: "Part 1",
        title: "Welcome & 10th Meetup Milestone Note",
        description: "Reflecting on AI Geeks Chennai's journey since December 2024.",
      },
      {
        time: "Part 2",
        title: "Agentic AI at Enterprise Level",
        description: "Architecting multi-agent workflows, reliability, and enterprise guardrails.",
      },
      {
        time: "Part 3",
        title: "Group Photo & Networking",
        description: "Community connections, discussions, and project sharing.",
      },
    ],
    speakers: [
      {
        name: "AI Geeks Community Speakers & Mentors",
        role: "Enterprise AI & Agentic Systems",
        organization: "AI Geeks Chennai",
      },
    ],
    sponsorsAndPartners: ["AI Geeks Chennai"],
    featuredInRoadmap: true,
  },
  {
    slug: "chennai-ai-sangamam-2026",
    title: "Chennai AI Sangamam 2026",
    category: "Past",
    type: "Conference",
    dateDisplay: "2026",
    venue: "Chennai",
    organization: "AI Geeks Chennai & Partner Communities",
    coverImage: "/images/events/e13.jpg",
    galleryImages: ["/images/events/e13.jpg", "/images/events/e2.jpg", "/images/events/e9.jpg"],
    shortSummary:
      "A flagship Chennai developer convergence bringing AI Geeks and partner tech communities together under one roof.",
    overview:
      "Chennai AI Sangamam 2026 united AI builders, student innovators, researchers, and partner developer communities across the city for a high-energy day of AI knowledge sharing, ecosystem collaboration, and community bonding.",
    registrationStatus: "Completed",
    highlights: [
      "Large-scale cross-community AI gathering in Chennai",
      "Collaborative sessions uniting multiple Chennai developer communities",
      "Over 100+ builders, students, and tech professionals in attendance",
    ],
    agenda: [
      {
        time: "Morning",
        title: "Community Convergence & Opening",
        description: "Welcoming Chennai's AI & developer ecosystems together.",
      },
      {
        time: "Midday",
        title: "AI Talks, Panels & Showcases",
        description: "Practical perspectives on GenAI, Agents, and ecosystem collaboration.",
      },
      {
        time: "Closing",
        title: "Mega Group Photo & Ecosystem Networking",
        description: "Connecting builders across communities for future collaborations.",
      },
    ],
    speakers: [
      {
        name: "Chennai AI & Developer Community Leaders",
        role: "Ecosystem Speakers & Organizers",
        organization: "AI Geeks Chennai & Collaborators",
      },
    ],
    sponsorsAndPartners: ["AI Geeks Chennai", "Chennai Tech Communities"],
    featuredInRoadmap: true,
  },
  {
    slug: "prompt-war-24-hour-ai-hackathon",
    title: "Prompt War – 24-Hour AI Hackathon & Pre-Session",
    category: "Past",
    type: "Hackathon",
    dateDisplay: "2025 – 2026",
    timeDisplay: "Pre-Session: 9:00 PM – 10:00 PM · Main Event: 24 Hours",
    venue: "In Collaboration with Hack2Skill (H2S)",
    organization: "AI Geeks Chennai x Hack2Skill",
    coverImage: "/images/events/e12.jpg",
    galleryImages: ["/images/events/e12.jpg", "/images/events/e5.jpg"],
    shortSummary:
      "High-intensity prompt engineering and AI building competition with a dedicated pre-session in collaboration with Hack2Skill (H2S).",
    overview:
      "Prompt War challenged participants to push the boundaries of prompt engineering, rapid AI prototyping, and creative problem-solving under a 24-hour sprint format. Ahead of the hackathon, AI Geeks hosted the Prompt Wars Pre-Session (9 PM – 10 PM) in collaboration with Hack2Skill (H2S), featuring practical insights from industry engineers.",
    registrationStatus: "Completed",
    highlights: [
      "Hosted in collaboration with Hack2Skill (H2S)",
      "Pre-Session led by Hari Nikesh R. (Tiket.com) & Kishore Kumar (Senior AI Engineer, Ingram Micro)",
      "24-hour practical AI problem solving and rapid prototyping",
    ],
    agenda: [
      {
        time: "Pre-Session · 9:00 PM",
        title: "Prompt Wars Pre-Session Kickoff",
        description: "Strategy, prompt patterns, and evaluation tips with Hari Nikesh R. & Kishore Kumar.",
      },
      {
        time: "Hackathon · 24 Hours",
        title: "Build, Iterate & Demo",
        description: "Teams compete to craft high-impact AI workflows and solutions.",
      },
    ],
    speakers: [
      {
        name: "Hari Nikesh R.",
        role: "Software Engineer",
        organization: "Tiket.com",
        topic: "Prompt Wars Pre-Session",
      },
      {
        name: "Kishore Kumar",
        role: "Senior AI Engineer",
        organization: "Ingram Micro",
        topic: "Prompt Wars Pre-Session",
      },
    ],
    sponsorsAndPartners: ["Hack2Skill (H2S)", "AI Geeks Chennai"],
    featuredInRoadmap: true,
  },
  {
    slug: "ai-geeks-buildathon-ideathon",
    title: "AI Geeks Buildathon / Ideathon",
    category: "Past",
    type: "Hackathon",
    dateDisplay: "2025",
    venue: "Chennai Tech Workspace",
    organization: "AI Geeks Chennai",
    coverImage: "/images/events/e5.jpg",
    galleryImages: ["/images/events/e5.jpg", "/images/events/e4.jpg", "/images/events/e8.jpg"],
    shortSummary:
      "Hands-on ideation and build sprint empowering teams to go from raw AI concept to working prototype.",
    overview:
      "Designed for builders who learn best by shipping, the AI Geeks Buildathon / Ideathon brought student teams and developers together at collaborative workspaces to brainstorm real-world problem statements, validate architectures with mentors, and pitch working AI prototypes.",
    registrationStatus: "Completed",
    highlights: [
      "Team-based ideation and live prototyping on laptops",
      "Active mentorship and interactive Q&A on the floor",
      "Real-world problem solving across Education, Healthcare, and Productivity",
    ],
    agenda: [
      {
        time: "Round 1",
        title: "Problem Framing & Ideathon Pitch",
        description: "Teams define real-world AI use cases and validate feasibility.",
      },
      {
        time: "Round 2",
        title: "Hands-On Build Sprint",
        description: "Prototyping with LLMs, APIs, and agentic pipelines with mentor check-ins.",
      },
      {
        time: "Round 3",
        title: "Demo & Feedback",
        description: "Live walkthroughs and community recognition.",
      },
    ],
    speakers: [
      {
        name: "AI Geeks Technical Mentors",
        role: "Buildathon Judges & Mentors",
        organization: "AI Geeks Chennai",
      },
    ],
    sponsorsAndPartners: ["AI Geeks Chennai"],
    featuredInRoadmap: true,
  },
  {
    slug: "genai-workshops-series",
    title: "GenAI Workshops & Applied AI Sessions",
    category: "Past",
    type: "Workshop",
    dateDisplay: "2025 – 2026",
    venue: "Partner Venues across Chennai (SQ1, Pearson & Tech Hubs)",
    organization: "AI Geeks Chennai",
    coverImage: "/images/events/e7.jpg",
    galleryImages: ["/images/events/e7.jpg", "/images/events/e9.jpg", "/images/events/e6.jpg"],
    shortSummary:
      "Practical Generative AI workshops covering LLMs, RAG pipelines, prompt engineering, and hands-on AI workflows.",
    overview:
      "Through focused workshops hosted across Chennai partner venues including SQ1 and Pearson, AI Geeks guided attendees step-by-step through Generative AI fundamentals, Retrieval-Augmented Generation (RAG), and building applied AI tools.",
    registrationStatus: "Completed",
    highlights: [
      "Hosted across premier Chennai corporate & coworking venues",
      "Step-by-step implementation rather than slide-only lectures",
      "Accessible to both students and working software engineers",
    ],
    agenda: [
      {
        time: "Module 1",
        title: "GenAI & LLM Foundations",
        description: "Understanding model capabilities, context windows, and structured outputs.",
      },
      {
        time: "Module 2",
        title: "RAG & Applied Pipelines",
        description: "Connecting external knowledge bases and building reliable AI apps.",
      },
    ],
    speakers: [
      {
        name: "AI Geeks Workshop Instructors",
        role: "AI Engineers & Practitioners",
        organization: "AI Geeks Chennai",
      },
    ],
    sponsorsAndPartners: ["SQ1", "Pearson"],
    featuredInRoadmap: true,
  },
  {
    slug: "ai-geeks-community-meetups",
    title: "AI Geeks Community Meetups (YuniQ & Chennai Tech Hubs)",
    category: "Past",
    type: "Meetup",
    dateDisplay: "Dec 2024 – Present",
    venue: "YuniQ & Chennai Community Spaces",
    organization: "AI Geeks Chennai",
    coverImage: "/images/events/e2.jpg",
    galleryImages: [
      "/images/events/e2.jpg",
      "/images/events/e1.jpg",
      "/images/events/e3.jpg",
      "/images/events/e4.jpg",
    ],
    shortSummary:
      "Recurring in-person meetups at YuniQ and Chennai tech spaces uniting hundreds of enthusiasts since December 2024.",
    overview:
      "Our foundational monthly meetups—from our earliest gatherings at YuniQ to packed rooms across Chennai—are the heartbeat of AI Geeks Chennai. Every meetup combines technical talks, peer discussions, and welcoming networking for newcomers and seasoned engineers alike.",
    registrationStatus: "Ongoing Series",
    highlights: [
      "Multiple packed editions hosted at YuniQ and partner venues",
      "Welcoming mix of students, developers, researchers, and founders",
      "Consistent community growth since founding on December 14, 2024",
    ],
    agenda: [
      {
        time: "Opening",
        title: "Community Introductions",
        description: "Welcoming first-time attendees and sharing community updates.",
      },
      {
        time: "Tech Talks",
        title: "Curated AI & Engineering Sessions",
        description: "Two to three practical sessions by practitioners from Chennai's tech scene.",
      },
      {
        time: "Closing",
        title: "Networking & Group Highlight Photo",
        description: "Building lasting connections across the AI Geeks community.",
      },
    ],
    speakers: [
      {
        name: "AI Geeks Organizing & Speaker Collective",
        role: "Community Hosts & Speakers",
        organization: "AI Geeks Chennai",
      },
    ],
    sponsorsAndPartners: ["YuniQ", "Chennai Tech Spaces"],
    featuredInRoadmap: true,
  },
  {
    slug: "ai-powered-learning-developer-workshops",
    title: "AI-Powered Learning & Developer Workshops",
    category: "Past",
    type: "Workshop",
    dateDisplay: "2025 – 2026",
    venue: "Chennai Tech Parks & Academic Spaces",
    organization: "AI Geeks Chennai",
    coverImage: "/images/events/e8.jpg",
    galleryImages: ["/images/events/e8.jpg", "/images/events/e3.jpg", "/images/events/e5.jpg"],
    shortSummary:
      "Empowering students and early-career developers with practical AI tooling, developer workflows, and project mentorship.",
    overview:
      "Focused on bridging the gap between academic theory and modern AI engineering, these developer workshops introduced participants to AI-assisted coding, open-source tooling, and collaborative software craftsmanship.",
    registrationStatus: "Completed",
    highlights: [
      "Hands-on developer enablement for students and engineers",
      "Collaborative desk pods and dual-screen interactive sessions",
      "Focus on responsible, practical AI adoption in software workflows",
    ],
    agenda: [
      {
        time: "Session 1",
        title: "Modern AI Developer Tooling",
        description: "Leveraging AI assistants, evaluations, and open frameworks effectively.",
      },
      {
        time: "Session 2",
        title: "Guided Lab & Q&A",
        description: "Interactive troubleshooting and project guidance with mentors.",
      },
    ],
    speakers: [
      {
        name: "AI Geeks Mentors & Technical Team",
        role: "Workshop Facilitators",
        organization: "AI Geeks Chennai",
      },
    ],
    sponsorsAndPartners: ["AI Geeks Chennai"],
    featuredInRoadmap: true,
  },
];

export function getEventBySlug(slug: string): CommunityEvent | undefined {
  return eventsData.find((event) => event.slug === slug);
}
