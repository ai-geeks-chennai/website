"use client";

import { HeroSection } from "./HeroSection";
import { EventsSection } from "./EventsSection";
import { AboutRoadmapSection } from "./AboutRoadmapSection";
import { TechVerticalsSection } from "./TechVerticalsSection";
import { CommunityGallerySection } from "./CommunityGallerySection";
import { PeopleSection } from "./PeopleSection";
import { PartnersSection } from "./PartnersSection";
import { NewsletterContactSection } from "./NewsletterContactSection";

export function HomeContent() {
  return (
    <>
      <HeroSection />
      <EventsSection />
      <AboutRoadmapSection />
      <TechVerticalsSection />
      <CommunityGallerySection />
      <PeopleSection />
      <PartnersSection />
      <NewsletterContactSection />
    </>
  );
}
