import type { StaticImageData } from "next/image";
import comcastLogo from "../../partners/comcast.jpg";
import ibmLogo from "../../partners/ibm.png";
import pearsonLogo from "../../partners/pearson.png";
import sq1Logo from "../../partners/sq1.png";
import synergechLogo from "../../partners/synergech.jpg";
import talentshipLogo from "../../partners/talentship.jpg";
import thoughtworksLogo from "../../partners/thoughtworks.jpg";
import yuniqLogo from "../../partners/yuniq.jpg";

export type PartnerCategory =
  | "Venue Partners"
  | "Technology & Collaboration Partners"
  | "Event Sponsors"
  | "Community Partners"
  | "Knowledge Partners";

export interface PartnerItem {
  id: string;
  name: string;
  category: PartnerCategory;
  roleDescription: string;
  featuredEvent?: string;
  websiteUrl?: string;
  highlightBadge?: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  image: StaticImageData;
}

export const venuePartnerLogos: PartnerLogo[] = [
  { id: "yuniq", name: "YuniQ", image: yuniqLogo },
  { id: "thoughtworks", name: "Thoughtworks", image: thoughtworksLogo },
  { id: "talentship", name: "Talentship", image: talentshipLogo },
  { id: "synergech", name: "Synergech", image: synergechLogo },
  { id: "sq1", name: "SQ1", image: sq1Logo },
  { id: "pearson", name: "Pearson", image: pearsonLogo },
  { id: "ibm", name: "IBM", image: ibmLogo },
  { id: "comcast", name: "Comcast", image: comcastLogo },
];

export const partnerCategories: PartnerCategory[] = [
  "Venue Partners",
  "Technology & Collaboration Partners",
  "Event Sponsors",
  "Community Partners",
  "Knowledge Partners",
];

/**
 * CENTRALIZED SPONSORS & PARTNERS CONFIGURATION
 * ---------------------------------------------
 * Verified venue hosts & collaboration partners from uploaded event records.
 */
export const partnersData: PartnerItem[] = [
  {
    id: "yuniq",
    name: "YuniQ",
    category: "Venue Partners",
    roleDescription: "Hosted multiple foundational AI Geeks Chennai community meetups and packed gatherings.",
    featuredEvent: "AI Geeks Community Meetups",
    highlightBadge: "Venue Host",
  },
  {
    id: "sq1",
    name: "SQ1",
    category: "Venue Partners",
    roleDescription: "Workspace venue partner hosting AI Geeks workshops and community networking sessions.",
    featuredEvent: "GenAI & Developer Meetups",
    highlightBadge: "Venue Host",
  },
  {
    id: "pearson",
    name: "Pearson",
    category: "Venue Partners",
    roleDescription: "Corporate venue host supporting AI Geeks Chennai developer talks and knowledge sessions.",
    featuredEvent: "AI Geeks Community Session",
    highlightBadge: "Venue Host",
  },
  {
    id: "hack2skill",
    name: "Hack2Skill (H2S)",
    category: "Technology & Collaboration Partners",
    roleDescription: "Official collaboration partner for Prompt Wars Pre-Session and AI hackathon initiatives.",
    featuredEvent: "Prompt Wars",
    highlightBadge: "Hackathon Partner",
  },
  {
    id: "chennai-tech-communities",
    name: "Chennai Developer Ecosystem",
    category: "Community Partners",
    roleDescription: "Cross-community collaborations uniting Chennai builders for Chennai AI Sangamam 2026.",
    featuredEvent: "Chennai AI Sangamam 2026",
    highlightBadge: "Ecosystem Ally",
  },
  {
    id: "open-sponsor-slot",
    name: "Become an Event Sponsor",
    category: "Event Sponsors",
    roleDescription: "Support upcoming meetups, 24-hour hackathons, swags, and refreshments for Chennai's AI builders.",
    highlightBadge: "Open Slot",
  },
  {
    id: "open-knowledge-slot",
    name: "Become a Knowledge Partner",
    category: "Knowledge Partners",
    roleDescription: "Partner with AI Geeks Chennai for technical workshops, AI labs, and mentorship tracks.",
    highlightBadge: "Open Slot",
  },
];
