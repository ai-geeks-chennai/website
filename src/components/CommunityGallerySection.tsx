"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import {
  galleryCategories,
  GalleryItem,
  galleryItems,
} from "@/data/gallery";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "./SectionHeader";

export function CommunityGallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="community"
      className="border-t border-white/10 bg-[#050b14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Community Moments"
          title="People. Ideas. Innovation."
          description="Authentic moments from our meetups, hackathons, workshops, networking sessions, technical discussions, and collaborative projects."
        />

        {/* Minimal Category Filters */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {galleryCategories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-cyan-400 text-slate-950"
                      : "border border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-slate-500">
            {visibleItems.length} Photos
          </span>
        </div>

        {/* Clean Masonry Photo Grid (uncovered photography + clean caption below) */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedPhoto(item)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: (idx % 3) * 0.04 }}
              className="minimal-card minimal-card-hover group block w-full break-inside-avoid overflow-hidden rounded-2xl text-left"
            >
              <div className="overflow-hidden bg-[#050b14]">
                <Image
                  src={item.src}
                  alt={item.title}
                  width={900}
                  height={650}
                  className="h-auto w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-4">
                <p className="font-mono text-[10px] text-cyan-400 uppercase">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Minimal CTA Strip */}
        <div className="minimal-card mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Be Part of Our Growing AI Community.
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Connect with builders, students, and AI practitioners across Chennai.
            </p>
          </div>
          <Link
            href={siteConfig.communityLinks.joinUrl}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Join AI Geeks Chennai
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Clean Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#081220] p-3 sm:p-4"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-5 right-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#050b14]/90 text-white hover:border-cyan-400"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative max-h-[72vh] w-full overflow-hidden rounded-xl bg-[#050b14]">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  width={1400}
                  height={950}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>
              <div className="mt-3 px-1">
                <p className="font-mono text-xs text-cyan-400">
                  {selectedPhoto.category}
                </p>
                <h4 className="mt-0.5 font-display text-base font-bold text-white">
                  {selectedPhoto.title}
                </h4>
                <p className="text-sm text-slate-400">{selectedPhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
