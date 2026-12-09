import type { Metadata } from "next";
import { SmoothImage } from "@/components/ui/SmoothImage";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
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
        subtitle="See the smart classrooms, library, sports ground, martial arts courtyard, arts spaces, and other facilities at Hira in Dhantola."
        breadcrumb="Facilities"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6">
          {FACILITIES.map((facility, idx) => (
            <div
              key={facility.id}
              className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-border bg-white p-6 shadow-xs lg:grid-cols-12 lg:p-8"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface-muted">
                  <SmoothImage
                    src={facility.image}
                    alt={facility.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="inline-block rounded-md bg-gold-soft px-3 py-1 text-xs font-bold text-amber-900">
                  Facility {facility.number}
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-navy sm:text-3xl">
                  {facility.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {facility.fullDesc}
                </p>
                <ul className="mt-5 space-y-2">
                  {facility.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="rounded-2xl bg-navy p-8 text-center text-white sm:p-12">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Want to Tour the Campus in Person?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
              Parents are warmly welcome to visit our Dhantola campus near Iwa Chowk,
              observe our classrooms, and speak with our admissions desk.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                href="/admissions#enquiry-form"
                className="btn-sweep btn-sweep-gold inline-flex items-center gap-2 rounded-full bg-[#FDD635] px-6 py-3 text-sm font-bold text-[#333542]"
              >
                <span>Schedule a Campus Visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                <span>View Photo Gallery</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
