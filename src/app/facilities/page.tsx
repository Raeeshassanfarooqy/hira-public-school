import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronUp } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { PageBanner } from "@/components/ui/PageBanner";
import { FACILITIES } from "@/data/school";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Campus Facilities",
  description:
    "Hira Public School facilities in Dhantola, Islampur include Islamic Smart Classrooms, library & computer corner, sports ground, martial arts courtyard, and campus transport.",
  path: "/facilities",
});

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Campus Infrastructure · Dhantola"
        title="Purpose-Built Learning & Athletic Spaces"
        subtitle="Explore our Islamic Smart Classrooms, discovery library, Hira Olympics ground, martial arts courtyard, and transport facilities."
        breadcrumb="Facilities"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* KEWOL Board 6 Layout: Alternating Chamfered Facility Split Cards */}
          <div className="space-y-10">
            {FACILITIES.map((facility, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={facility.id}
                  data-kewol-card
                  className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#D6E4F5] bg-[#F8FAFF] p-6 shadow-xs sm:p-8 lg:grid-cols-12"
                >
                  {/* Chamfered Image Frame */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="kewol-chamfer-tr relative aspect-[16/10] overflow-hidden rounded-tl-xl rounded-bl-xl bg-[#061539] shadow-md">
                      <SmoothImage
                        src={facility.image}
                        alt={facility.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 flex items-center gap-2">
                        <span className="rounded-full bg-[#0011C4] px-3.5 py-1 font-wordmark text-xs font-bold text-white">
                          Facility {facility.number}
                        </span>
                        <span className="rounded-full bg-[#FDD635] px-3 py-1 text-[11px] font-extrabold text-[#333542]">
                          Pre-KG – Class 5
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Facility Content Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
                      Hira Campus Wing · 0{Number(facility.number)}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#333542] sm:text-3xl">
                      {facility.title}
                    </h2>
                    <div className="mt-2 flex items-center gap-2 text-[#0011C4]">
                      <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                      <span className="h-0.5 w-8 bg-[#0011C4]" />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#5B6073]">
                      {facility.fullDesc}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {facility.highlights.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-center gap-2 rounded-lg border border-[#E5EEF9] bg-white px-3 py-2 text-xs font-semibold text-[#333542]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#0011C4]"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Campus Visit Callout */}
          <div
            data-kewol-card
            className="kewol-chamfer-tr mt-14 flex flex-col items-center justify-between gap-6 rounded-tl-2xl rounded-bl-2xl bg-[#0011C4] p-8 text-center text-white sm:flex-row sm:p-10 sm:text-left"
          >
            <div>
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Tour the Dhantola Campus in Person
              </h2>
              <p className="mt-1.5 max-w-xl text-xs text-[#AAD2FF] sm:text-sm">
                Visit our Islamic Smart Classrooms near Iwa Chowk and meet our educators before enrolling.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/admissions#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#FDD635] px-6 py-3 text-xs font-extrabold text-[#333542]"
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
