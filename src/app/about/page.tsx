import type { Metadata } from "next";
import Link from "next/link";
import {
  Apple,
  ArrowRight,
  BookOpen,
  Landmark,
  MonitorPlay,
  ShieldCheck,
  Trophy,
  Wallet,
} from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { PageBanner } from "@/components/ui/PageBanner";
import { INAUGURATION_PATRONS, SCHOOL_INFO } from "@/data/school";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Hira Public School is an English-medium Pre-KG to Class 4 school in Dhantola, Islampur. The Hira Education Centre campus wing opened in March 2023.",
};

const ETHOS_CARDS = [
  {
    title: "English-Medium Track",
    desc: "Structured Pre-KG to Class 4 progression in Dhantola.",
    icon: BookOpen,
  },
  {
    title: "Multi-Board Aligned",
    desc: "Foundational CBSE, ICSE & WBBSE primary benchmarks.",
    icon: ShieldCheck,
  },
  {
    title: "Islamic Smart Classes",
    desc: "Digital smart-board lessons paired with daily Sunnah manners.",
    icon: MonitorPlay,
  },
  {
    title: "Karate & Hira Olympics",
    desc: "Morning assemblies, martial arts & annual athletics.",
    icon: Trophy,
  },
  {
    title: "Healthy Campus Snacks",
    desc: "Seasonal fresh fruits and nutritious snacks daily.",
    icon: Apple,
  },
  {
    title: "Transparent 2027 Fees",
    desc: "Itemized, family-friendly tuition starting at ₹600/mo.",
    icon: Wallet,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our School · Est. 2019"
        title="About Hira Public School"
        subtitle="English-medium primary education from Pre-KG through Class 4 in Dhantola, Islampur."
        breadcrumb="About Us"
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Image-First Two-Photo Story Grid */}
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left: Main Campus Photo + March 2023 Courtyard Photo */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-border shadow-xs sm:col-span-2">
                <SmoothImage
                  src="/images/campus/campus-hero.jpg"
                  alt="Hira Public School campus building and sunlit student courtyard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/80 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-xs font-bold text-white">
                  <span>Haji Nagar, Mir Basti, Dhantola · Near Iwa Chowk</span>
                  <span className="text-[#FDD635]">Est. 2019</span>
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                <SmoothImage
                  src="/images/campus/campus-craft-courtyard.jpg"
                  alt="Students holding craft models beside the March 2023 inauguration plaque"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                <SmoothImage
                  src="/images/campus/students-art-activity.jpg"
                  alt="Smiling Hira Public School students displaying creative house crafts"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right: Concise Visual Story + Inauguration Plaque Card */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-[#F8FAFF] p-6 sm:p-7">
                <p className="text-xs font-semibold text-navy">
                  Our Story &amp; Campus Milestone
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-ink sm:text-3xl">
                  {SCHOOL_INFO.tagline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Opened in 2019 in Dhantola, Hira Public School nurtures young learners
                  from Pre-KG to Class 4 with strong English literacy, numeracy, and daily
                  Sunnah etiquette.
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  Our <strong>Hira Education Centre</strong> wing was inaugurated in{" "}
                  <strong>March 2023</strong>, expanding smart classrooms and courtyard
                  activity spaces.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/admissions#enquiry-form"
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-bold text-white hover:bg-navy-light"
                  >
                    <span>Take Admission</span>
                    <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/leadership"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-xs font-bold text-navy hover:bg-surface-muted"
                  >
                    <span>Meet Leadership</span>
                  </Link>
                </div>
              </div>

              {/* March 2023 Inauguration Plaque Card */}
              <div className="rounded-2xl border border-gold/50 bg-gold-soft p-6">
                <div className="flex items-center gap-2 text-navy">
                  <Landmark className="h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold">
                    {INAUGURATION_PATRONS.eventTitle} ({INAUGURATION_PATRONS.date})
                  </h3>
                </div>
                <dl className="mt-3 space-y-1.5 text-xs">
                  <div>
                    <dt className="inline font-bold text-navy">Inaugurated By: </dt>
                    <dd className="inline text-ink">{INAUGURATION_PATRONS.inauguratedBy}</dd>
                  </div>
                  <div>
                    <dt className="inline font-bold text-navy">In Presence Of: </dt>
                    <dd className="inline text-ink">
                      {INAUGURATION_PATRONS.inPresenceOf.join(" · ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-bold text-navy">Building Patron: </dt>
                    <dd className="inline text-ink">{INAUGURATION_PATRONS.donatedBy}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* 6-Card Icon Ethos Matrix */}
          <div className="mt-14">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              6 Pillars of Hira Public School
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ETHOS_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5 shadow-2xs"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
