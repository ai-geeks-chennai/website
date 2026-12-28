export interface SpeakerProfile {
  id: string;
  name: string;
  designation: string;
  organization: string;
  photo?: string;
  linkedinUrl?: string;
  events: string[];
  topic: string;
}

/**
 * CENTRALIZED SPEAKERS & MENTORS CONFIGURATION
 * --------------------------------------------
 * Verified from AI Geeks Chennai event posters & sessions.
 * Add more speaker entries directly to this array.
 */
export const speakersData: SpeakerProfile[] = [
  {
    id: "hari-nikesh-r",
    name: "Hari Nikesh R.",
    designation: "Senior Software Engineer",
    organization: "Quinbay (prev. Tiket.com)",
    linkedinUrl: "https://www.linkedin.com/search/results/all/?keywords=Hari%20Nikesh%20R",
    events: [
      "Open Source in the Age of AI (Nov 2026)",
      "Prompt Wars Pre-Session (with Hack2Skill)",
    ],
    topic: "Open Source in the Age of AI & Prompt Engineering Strategies",
  },
  {
    id: "kishore-kumar",
    name: "Kishore Kumar",
    designation: "Senior AI Engineer",
    organization: "Ingram Micro",
    linkedinUrl: "https://www.linkedin.com/search/results/all/?keywords=Kishore%20Kumar%20Ingram%20Micro",
    events: ["Prompt Wars Pre-Session (with Hack2Skill)"],
    topic: "Applied Prompt Engineering & Production AI Systems",
  },
  {
    id: "crystal-darling-speaker",
    name: "Crystal Darling",
    designation: "Lead & Organizer",
    organization: "AI Geeks Chennai",
    linkedinUrl: "https://www.linkedin.com/search/results/all/?keywords=Crystal%20Darling%20AI%20Geeks",
    events: [
      "Open Source in the Age of AI (Nov 2026)",
      "AI Geeks Community Meetups & Sangamam",
    ],
    topic: "Community Building, Open Source AI & Collaborative Innovation",
  },
];
