export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  description: string;
}

export const siteConfig = {
  name: "AI Geeks Chennai",
  shortName: "AI Geeks",
  foundedDate: "December 14, 2024",
  city: "Chennai, Tamil Nadu, India",
  logoPath: "/images/ai-geeks-logo.jpg",
  tagline: "Made with Passion. Powered by Community. Inspired by AI.",
  hero: {
    announcementBadge: "Community Ecosystem · Chennai",
    announcementText:
      "10+ Meetups, Prompt Wars, Buildathons & Chennai AI Sangamam — Join our next AI chapter.",
    announcementCta: "Explore Events",
    announcementHref: "/#events",
    headline: "Building the Future of AI, Together.",
    description:
      "AI Geeks Chennai is a thriving community of AI enthusiasts, developers, students, and innovators coming together to learn, build, collaborate, and shape the future of Artificial Intelligence.",
  },
  about: {
    heading: "More Than a Community. A Movement.",
    paragraphs: [
      "Founded on December 14, 2024, AI Geeks Chennai brings together individuals passionate about Artificial Intelligence, emerging technologies, innovation, and open collaboration.",
      "Our mission is to create an accessible ecosystem where people can learn from industry experts, explore emerging AI technologies, collaborate on real-world projects, and build meaningful connections.",
    ],
    coreValues: [
      {
        title: "Learn Together",
        description:
          "Demystifying LLMs, Agentic AI, and modern ML through peer-led sessions, technical deep-dives, and hands-on workshops.",
      },
      {
        title: "Build Together",
        description:
          "Turning ideas into working prototypes during hackathons, Prompt Wars, Buildathons, and collaborative build sprints.",
      },
      {
        title: "Innovate Together",
        description:
          "Exploring cutting-edge research, open-source AI tooling, and enterprise-grade AI architectures across industries.",
      },
      {
        title: "Grow Together",
        description:
          "Connecting students, builders, mentors, founders, and venue partners across Chennai into one supportive network.",
      },
    ],
  },
  navItems: [
    { label: "Home", href: "/#home" },
    { label: "About Us", href: "/#about" },
    { label: "Events", href: "/#events" },
    { label: "Community", href: "/#community" },
    { label: "Team", href: "/#team" },
    { label: "Partners", href: "/#partners" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
  communityLinks: {
    joinUrl: "/#contact?topic=Join+Community",
    lumaCalendarUrl: "https://lu.ma",
    volunteerUrl: "/#contact?topic=Volunteer",
    speakerUrl: "/#contact?topic=Become+a+Speaker",
    partnerUrl: "/#contact?topic=Partnership+%2F+Sponsorship",
  },
  contactEmail: "aigeekschennai@gmail.com",
  socialLinks: [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "AI Geeks Chennai",
      href: "https://www.linkedin.com/search/results/all/?keywords=AI%20Geeks%20Chennai",
      description: "Event recaps, speaker announcements, and community updates.",
    },
    {
      id: "luma",
      label: "Luma Events",
      handle: "AI Geeks Calendar",
      href: "https://lu.ma",
      description: "RSVP for upcoming meetups, workshops, and collaborative sessions.",
    },
    {
      id: "whatsapp",
      label: "WhatsApp Community",
      handle: "AI Geeks Chennai Group",
      href: "/#contact?topic=Join+Community",
      description: "Daily AI discussions, meetup alerts, and peer collaboration.",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@aigeekschennai",
      href: "https://www.instagram.com/",
      description: "Event reels, community moments, and poster highlights.",
    },
    {
      id: "youtube",
      label: "YouTube",
      handle: "AI Geeks Chennai",
      href: "https://www.youtube.com/",
      description: "Recorded technical talks, panels, and AI walkthroughs.",
    },
    {
      id: "email",
      label: "Email",
      handle: "aigeekschennai@gmail.com",
      href: "mailto:aigeekschennai@gmail.com",
      description: "Direct channel for sponsorships, venue hosting, and speakers.",
    },
  ] satisfies SocialLink[],
};
