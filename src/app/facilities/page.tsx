import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { PageBanner } from "@/components/ui/PageBanner";
import { FACILITIES } from "@/data/school";

export const metadata: Metadata = {
  title: "Campus Facilities",
  description:
    "Hira Public School facilities in Dhantola include Islamic Smart Classrooms, a library, sports ground, martial arts courtyard, arts spaces, and campus transport.",
};

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Campus Infrastructure"
        title="Campus Facilities & Learning Spaces"
        subtitle="Explore our smart classrooms, discovery library, Hira Olympics ground, martial arts courtyard, and transport facilities in Dhantola."
        breadcrumb="Facilities"
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* 2-Column Image-First Bento Facility Cards */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {FACILITIES.map((facility) => (
              <article
                key={facility.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
                    <SmoothImage
                      src={facility.image}
                      alt={facility.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/75 via-transparent to-transparent" />
                    <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-white">
                      <span className="font-wordmark text-2xl font-bold text-[#FDD635]">
                        0{Number(facility.number)}
                      </span>
                      <span className="text-xs font-semibold text-white/90">
                        Pre-KG – Class 4
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
                      {facility.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {facility.shortDesc}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-border pt-4">
                      {facility.highlights.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-xs font-semibold text-ink">
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-emerald"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-navy p-8 text-center text-white sm:flex-row sm:p-10 sm:text-left">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Tour the Dhantola Campus in Person
              </h2>
              <p className="mt-1.5 max-w-xl text-xs text-[#AAD2FF] sm:text-sm">
                Visit our Islamic Smart Classrooms near Iwa Chowk and meet our educators before enrolling.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/admissions#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#FDD635] px-6 py-3 text-xs font-bold text-[#333542]"
              >
                <span>Take Admission / Book Visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-xs font-bold text-white hover:bg-white/10"
              >
                <span>Photo Gallery</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
