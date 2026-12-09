"use client";

import { useEffect, useMemo, useState } from "react";

import { ChevronLeft, ChevronRight, Instagram, Maximize2, X } from "lucide-react";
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
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Gallery categories">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              aria-pressed={activeCategory === cat}
              className={`rounded-md px-4 py-2 text-xs font-bold transition-colors ${
                activeCategory === cat
                  ? "bg-navy text-white"
                  : "border border-border bg-white text-ink-muted hover:text-navy"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-xs font-medium text-ink-muted">
          Showing {photos.length} {photos.length === 1 ? "photo" : "photos"}
        </p>
      </div>

      {/* Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="group overflow-hidden rounded-xl border border-border bg-white text-left shadow-xs transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
              <SmoothImage
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 rounded-full bg-navy/80 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-bold text-emerald">{photo.category}</span>
                <span className="text-ink-muted">{photo.sourceLabel}</span>
              </div>
              <h2 className="mt-1.5 font-display text-base font-bold text-navy">
                {photo.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{photo.caption}</p>
            </div>
          </button>
        ))}

        {/* Instagram Feed CTA Card (spans cleanly on sm when photo count is even to prevent free cells) */}
        <a
          href={SCHOOL_INFO.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex flex-col justify-between rounded-xl border-2 border-dashed border-[#0011C4]/35 bg-[#F0F6FF] p-6 text-left transition-colors hover:border-[#0011C4] hover:bg-[#AAD2FF]/25 ${
            photos.length % 2 === 0 ? "sm:col-span-2 lg:col-span-1" : ""
          }`}
        >
          <div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-emerald text-white">
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-navy">
              More Campus Reels on Instagram
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Explore {SCHOOL_INFO.instagram.posts} posts &amp; reels including Hira Olympics
              &rsquo;26, morning assemblies, and classroom highlights at{" "}
              <strong className="text-emerald-dark">{SCHOOL_INFO.instagram.handle}</strong>.
            </p>
          </div>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-dark">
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
          className="photo-viewer-backdrop fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/90 p-4 backdrop-blur-xs"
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
              className="absolute top-3 right-3 z-10 rounded-full bg-navy/85 p-2 text-white hover:bg-navy"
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
                <p className="text-xs font-bold text-emerald uppercase">
                  {activePhoto.category} · {activePhoto.sourceLabel}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-navy">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{activePhoto.caption}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)
                  }
                  className="rounded-md border border-border p-2 text-navy hover:bg-surface-muted"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
                  className="rounded-md border border-border p-2 text-navy hover:bg-surface-muted"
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
