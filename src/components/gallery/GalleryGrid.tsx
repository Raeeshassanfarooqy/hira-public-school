"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Instagram, Plus, X } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { GALLERY_CATEGORIES, GALLERY_PHOTOS, GalleryCategory } from "@/data/gallery";
import { SCHOOL_INFO } from "@/data/school";

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos = useMemo(() => {
    if (activeCategory === "All") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, photos.length]);

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <div>
      {/* KEWOL Board 7 Pill Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D6E4F5] pb-5">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Gallery categories"
        >
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              aria-pressed={activeCategory === cat}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                activeCategory === cat
                  ? "bg-[#0011C4] text-white shadow-xs"
                  : "border border-[#D6E4F5] bg-white text-[#5B6073] hover:border-[#0011C4] hover:text-[#0011C4]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-xs font-bold text-[#0011C4]">
          Showing {photos.length} {photos.length === 1 ? "photo" : "photos"}
        </p>
      </div>

      {/* KEWOL Board 7 3x3 Visual Showcase Cards with Bottom-Right Circular + Button */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            data-kewol-card
            onClick={() => setLightboxIndex(index)}
            className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#D6E4F5] bg-white p-4 text-left shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#0011C4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0011C4]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="text-[#0011C4]">{photo.category}</span>
                <span className="text-[#5B6073]">{photo.sourceLabel}</span>
              </div>

              <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-lg bg-[#EAF3FF]">
                <SmoothImage
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <h2 className="mt-3 font-display text-base font-bold text-[#333542] group-hover:text-[#0011C4]">
                {photo.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5B6073]">
                {photo.caption}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#E5EEF9] pt-3">
              <span className="text-[11px] font-semibold text-[#5B6073]">
                Click to Enlarge
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0011C4] text-white transition-colors group-hover:bg-[#FDD635] group-hover:text-[#333542]">
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}

        {/* Instagram Feed CTA Card */}
        <a
          href={SCHOOL_INFO.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          data-kewol-card
          className={`flex flex-col justify-between rounded-xl bg-[#0011C4] p-6 text-left text-white shadow-md transition-transform hover:-translate-y-0.5 ${
            photos.length % 2 === 0 ? "sm:col-span-2 lg:col-span-1" : ""
          }`}
        >
          <div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FDD635] text-[#333542]">
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-extrabold text-white">
              More Campus Reels on Instagram
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#E2ECFF] sm:text-sm">
              Explore {SCHOOL_INFO.instagram.posts} posts &amp; reels including Hira Olympics
              &rsquo;26, morning assemblies, and classroom highlights at{" "}
              <strong className="text-[#FDD635]">{SCHOOL_INFO.instagram.handle}</strong>.
            </p>
          </div>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0011C4] self-start">
            Visit Instagram Profile &rarr;
          </span>
        </a>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="photo-viewer-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#061539]/90 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="photo-viewer-panel relative w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close photo viewer"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-[#0011C4] p-2 text-white hover:bg-[#000E9E]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <SmoothImage
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold text-[#0011C4] uppercase">
                  {activePhoto.category} · {activePhoto.sourceLabel}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#333542]">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-[#5B6073]">{activePhoto.caption}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)
                  }
                  className="rounded-full border border-[#D6E4F5] p-2 text-[#0011C4] hover:bg-[#F0F6FF]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
                  className="rounded-full border border-[#D6E4F5] p-2 text-[#0011C4] hover:bg-[#F0F6FF]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
