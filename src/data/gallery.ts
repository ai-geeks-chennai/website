export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: "Meetups" | "Workshops" | "Venue Hosts" | "Posters";
  caption: string;
}

export const galleryCategories: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Meetups",
  "Workshops",
  "Venue Hosts",
  "Posters",
];

/**
 * REAL AI GEEKS CHENNAI EVENT PHOTOGRAPHY & POSTERS
 * Maps directly to the uploaded assets in /public/images/events/e1.jpg - e13.jpg.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "e10",
    src: "/images/events/e10.jpg",
    title: "AI Geeks 10th Meetup – Agentic AI at Enterprise Level",
    category: "Meetups",
    caption: "Packed community hall celebrating our 10th milestone meetup on Enterprise Agentic AI.",
  },
  {
    id: "e13",
    src: "/images/events/e13.jpg",
    title: "Flagship Community Gathering",
    category: "Meetups",
    caption: "100+ AI builders, students, and developers gathered together at a flagship Chennai edition.",
  },
  {
    id: "e2",
    src: "/images/events/e2.jpg",
    title: "AI Geeks Meetup at YuniQ",
    category: "Venue Hosts",
    caption: "Full-house community meetup hosted at YuniQ with developers and students from across Chennai.",
  },
  {
    id: "e5",
    src: "/images/events/e5.jpg",
    title: "Hands-On Buildathon & Workshop Floor",
    category: "Workshops",
    caption: "Interactive Q&A and live hands-on building session with laptops on the workspace floor.",
  },
  {
    id: "e7",
    src: "/images/events/e7.jpg",
    title: "AI Geeks Session at SQ1",
    category: "Venue Hosts",
    caption: "Community group highlight hosted at our venue partner SQ1.",
  },
  {
    id: "e9",
    src: "/images/events/e9.jpg",
    title: "AI Geeks Meetup at Pearson",
    category: "Venue Hosts",
    caption: "Developers and professionals gathering at Pearson for AI technical talks and networking.",
  },
  {
    id: "e11",
    src: "/images/events/e11.jpg",
    title: "Open Source in the Age of AI",
    category: "Posters",
    caption: "Nov 11, 2026 · Speakers: Hari Nikesh R. (Quinbay) & Crystal Darling (AI Geeks).",
  },
  {
    id: "e12",
    src: "/images/events/e12.jpg",
    title: "Prompt Wars Pre-Session x Hack2Skill",
    category: "Posters",
    caption: "Online Pre-Session with Hari Nikesh R. (Tiket.com) & Kishore Kumar (Ingram Micro) x H2S.",
  },
  {
    id: "e4",
    src: "/images/events/e4.jpg",
    title: "Community Tech Meetup Group Highlight",
    category: "Meetups",
    caption: "Students and developers coming together for technical sessions and peer learning.",
  },
  {
    id: "e6",
    src: "/images/events/e6.jpg",
    title: "Technical Talk & Audience Q&A",
    category: "Workshops",
    caption: "Engaged audience during an in-person technical talk on applied AI engineering.",
  },
  {
    id: "e8",
    src: "/images/events/e8.jpg",
    title: "Developer Learning Workshop",
    category: "Workshops",
    caption: "Collaborative pod setup during an AI-powered developer workshop.",
  },
  {
    id: "e3",
    src: "/images/events/e3.jpg",
    title: "Coworking Space Meetup Edition",
    category: "Meetups",
    caption: "Engineers, mentors, and students connecting after an energetic weekend session.",
  },
  {
    id: "e1",
    src: "/images/events/e1.jpg",
    title: "Early Community Edition at YuniQ",
    category: "Venue Hosts",
    caption: "One of our foundational meetups at YuniQ that sparked the AI Geeks Chennai momentum.",
  },
];
