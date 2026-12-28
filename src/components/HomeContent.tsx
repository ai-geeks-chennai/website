"use client";

import { HeroSection } from "./HeroSection";
import { AboutRoadmapSection } from "./AboutRoadmapSection";
import { EventsSection } from "./EventsSection";
import { TechVerticalsSection } from "./TechVerticalsSection";
import { CommunityGallerySection } from "./CommunityGallerySection";
import { TeamSection } from "./TeamSection";
import { SpeakersSection } from "./SpeakersSection";
import { PartnersSection } from "./PartnersSection";
import { GetInvolvedSection } from "./GetInvolvedSection";
import { NewsletterContactSection } from "./NewsletterContactSection";

export function HomeContent() {
  return (
    <>
      <HeroSection />
      <AboutRoadmapSection />
      <EventsSection />
      <TechVerticalsSection />
      <CommunityGallerySection />
      <TeamSection />
      <SpeakersSection />
      <PartnersSection />
      <GetInvolvedSection />
      <NewsletterContactSection />
    </>
  );
}
