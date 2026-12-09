import type { Metadata } from "next";
import { Compass, Eye, Target } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { CORE_VALUES } from "@/data/school";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description:
    "Explore Hira Public School's Vision, Mission pillars, and 5 Core Values guiding English-medium and moral education in Islampur, West Bengal.",
};

const MISSION_PILLARS = [
  {
    title: "Strong Academic Foundation",
    text: "Deliver structured Pre-KG to Class 4 English-medium instruction aligned with CBSE, ICSE, and WBBSE standards.",
  },
  {
    title: "Islamic Smart Learning",
    text: "Combine interactive digital smart classrooms with daily Sunnah etiquette, empathy, and ethical awareness.",
  },
  {
    title: "Sports & Daily Care",
    text: "Pupils take part in martial arts, Hira Olympics, and daily outdoor play. Seasonal fruit and snacks are provided.",
  },
  {
    title: "Admissions & Fees",
    text: "Families can review the current fee structure and contact the school office about admissions.",
  },
];

export default function VisionMissionPage() {
  return (
    <>
      <PageBanner
        eyebrow="Purpose & Principles"
        title="Vision, Mission & Core Values"
        subtitle="Hira Public School teaches English-medium classes from Pre-KG through Class 4, alongside Islamic Studies and daily Sunnah manners."
        breadcrumb="Vision & Mission"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-navy p-8 text-white">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-gold">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold">Our Vision</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                Hira Public School provides English-medium education from Pre-KG through
                Class 4 in Dhantola, with Islamic Studies and daily Sunnah manners alongside
                academic lessons.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-emerald-soft p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-emerald text-white">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-navy">Our Mission</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {MISSION_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="rounded-lg border border-emerald/20 bg-white p-4">
                    <h3 className="font-display text-base font-bold text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-16">
            <div className="flex items-center gap-2 text-emerald">
              <Compass className="h-5 w-5" aria-hidden="true" />
              <p className="text-xs font-bold tracking-widest uppercase">Five Institutional Values</p>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy">
              The School's Values
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {CORE_VALUES.map((val, idx) => (
                <div
                  key={val.number}
                  className={`rounded-xl border border-border bg-white p-5 shadow-xs ${
                    idx === CORE_VALUES.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <span className="font-wordmark text-3xl font-bold text-[#0011C4]">
                    {val.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
