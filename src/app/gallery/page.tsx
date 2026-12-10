import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Photo Gallery",
  description:
    "Browse campus photos, creative craft showcases, smart classrooms, martial arts, and Hira Olympics highlights from Hira Public School, Dhantola, Islampur.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Campus Life in Pictures"
        title="Photo Gallery"
        subtitle="Moments of curiosity, creativity, morning assemblies, and Hira Olympics athletics from our Dhantola campus and @hira__public_school."
        breadcrumb="Gallery"
      />
      <section className="bg-surface-muted py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
