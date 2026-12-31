"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryItem,
} from "@/data/gallery";

export function CommunityGallerySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof galleryCategories)[number]>("All");
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activePhoto) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activePhoto]);

  // Fallback light-dismiss for browsers without native closedby="any" support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const handleClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isInside) {
        dialog.close();
      }
    };

    dialog.addEventListener("click", handleClick);
    return () => dialog.removeEventListener("click", handleClick);
  }, []);

  return (
    <section id="gallery" className="border-b border-border/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Community in frames
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Moments from our meetups, workshops, venue host rooms, and event
              posters across Chennai.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex flex-wrap gap-1.5"
          >
            {galleryCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-laterite text-canvas"
                      : "bg-surface text-muted hover:bg-surface-strong hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePhoto(item)}
              className={`group overflow-hidden rounded-xl border border-border bg-surface text-left transition-colors hover:border-laterite/50 ${
                idx === 0 && selectedCategory === "All" ? "sm:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-surface-strong ${
                  idx === 0 && selectedCategory === "All"
                    ? "aspect-[16/9]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes={
                    idx === 0 && selectedCategory === "All"
                      ? "(max-width: 1024px) 100vw, 720px"
                      : "(max-width: 640px) 100vw, 360px"
                  }
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-laterite">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Native top-layer modal dialog with light-dismiss */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        onClose={() => setActivePhoto(null)}
        className="lightbox-dialog"
      >
        {activePhoto && (
          <div className="overflow-hidden rounded-xl border border-border bg-canvas text-ink shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5">
              <div>
                <p className="text-xs font-medium text-laterite">
                  {activePhoto.category}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-display text-base font-semibold text-ink"
                >
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close photo preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors hover:bg-surface-strong"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-[min(88vw,56rem)] bg-surface-strong">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="(max-width: 1024px) 90vw, 896px"
                className="object-contain"
              />
            </div>
            <p className="px-5 py-4 text-sm leading-relaxed text-muted">
              {activePhoto.caption}
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}
