import { teamMembers } from "./team";

export interface CommunityMember {
  id: string;
  name: string;
  team: string;
  role?: string;
  photo?: string;
  linkedinUrl?: string;
}

const crystalProfile = teamMembers.find(
  (member) => member.id === "crystal-darling",
);

export const communityMembers: CommunityMember[] = [
  {
    id: "crystal-darling",
    name: "Crystal Darling",
    team: "Leadership Team",
    role: "Lead and organizer",
    linkedinUrl: crystalProfile?.linkedinUrl,
  },
  {
    id: "sudha-baskar",
    name: "Sudha Baskar",
    team: "Leadership Team",
    role: "Co-organiser",
  },
  {
    id: "hari-nandha-kumar-c",
    name: "Hari Nandha Kumar C",
    team: "Video Editors",
    role: "Video editor",
  },
  {
    id: "madeshwaran-c",
    name: "Madeshwaran C",
    team: "Design Team",
    role: "Poster designer",
  },
  {
    id: "keerthivasan",
    name: "Keerthivasan",
    team: "Community Engagement Team",
  },
  {
    id: "prathiba-kb",
    name: "Prathiba KB",
    team: "Community Engagement Team",
  },
  {
    id: "hariharan-padmanaban",
    name: "Hariharan Padmanaban",
    team: "Community Engagement Team",
  },
  {
    id: "hariharan-kb",
    name: "Hariharan KB",
    team: "Community Engagement Team",
  },
  {
    id: "teja-shri-k",
    name: "Teja Shri K",
    team: "Community Engagement Team",
  },
];
