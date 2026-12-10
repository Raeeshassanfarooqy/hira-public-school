import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronUp } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { PageBanner } from "@/components/ui/PageBanner";
import { INAUGURATION_PATRONS, SCHOOL_INFO } from "@/data/school";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Hira Public School is an English-medium Pre-KG to Class 5 (5th Standard) school in Dhantola, Islampur, Uttar Dinajpur. Opened in 2019 with the Hira Education Centre wing added in March 2023.",
  path: "/about",
});

const ABOUT_RING_METRICS = [
  { value: "11", unit: "Levels", label: "Pre-KG to Class 5", percent: 94 },
  { value: "2019", unit: "Founded", label: "Dhantola Campus", percent: 85 },
  { value: "2023", unit: "New Wing", label: "Hira Education Centre", percent: 90 },
  { value: "1,493+", unit: "Families", label: "Community Followers", percent: 96 },
  { value: "6+", unit: "Tracks", label: "Smart & Sports Wings", percent: 88 },
];

const MILESTONES = [
  {
    year: "2027",
    title: "2027–28 Session Admissions & Digital Smart Classrooms",
    desc: "Expanded interactive audio-visual boards across Pre-KG to Class 5 (5th Standard) with transparent 2027 fee charts and Hira Olympics athletic tracks.",
  },
  {
    year: "2023",
    title: "March 2023 · Hira Education Centre Wing Inaugurated",
    desc: "New dedicated campus wing inaugurated by Alhajj Shuhabuddeen Saqafi in the presence of community scholars and building patron Mrs. Naeema Abdulla (U.A.E).",
  },
  {
    year: "2019",
    title: "2019 · Founding of Hira Public School in Dhantola",
    desc: "Established near Iwa Chowk, Haji Nagar, Mir Basti to bring quality English-medium primary schooling and daily Sunnah manners to Islampur families.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our School · Est. 2019"
        title="Building a Modern, Character-First English Foundation"
        subtitle="Hira Public School partners with families across Dhantola and Islampur to nurture confident young learners from Pre-KG through Class 5 (5th Standard)."
        breadcrumb="About Us"
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* KEWOL Board 2 Section 1: Wide Angled/Chamfered Campus Banner with Wordmark Overlay */}
          <div className="kewol-chamfer-tr relative aspect-[21/9] min-h-[240px] w-full overflow-hidden rounded-tl-2xl rounded-bl-2xl bg-[#061539] shadow-xl sm:min-h-[340px]">
            <SmoothImage
              src="/images/campus/campus-hero.jpg"
              alt="Hira Public School campus building and sunlit courtyard in Dhantola"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#061539]/85 via-[#061539]/35 to-transparent" />
            <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-6 sm:p-12">
              <span className="font-wordmark text-3xl font-extrabold tracking-widest text-white uppercase sm:text-5xl">
                HIRA PUBLIC
              </span>
              <span className="mt-1 text-xs font-bold tracking-wider text-[#FDD635] uppercase sm:text-sm">
                Haji Nagar · Mir Basti · Dhantola, Islampur
              </span>
            </div>
          </div>

          {/* KEWOL Board 2 Section 2: 2-Column Editorial Story + Framed Photo */}
          <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
                Institutional Story · {SCHOOL_INFO.tagline}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#333542] sm:text-3xl">
                Dedicated to English-Medium Excellence &amp; Moral Upbringing
              </h2>
              <div className="mt-2.5 flex items-center gap-2 text-[#0011C4]">
                <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span className="h-0.5 w-8 bg-[#0011C4]" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#5B6073] sm:text-base">
                Opened in 2019 in Dhantola, Hira Public School nurtures young learners
                from Pre-KG to Class 5 (5th Standard) with strong English literacy,
                mathematics, environmental studies, and daily Sunnah etiquette.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5B6073] sm:text-base">
                Our <strong>Hira Education Centre</strong> wing was inaugurated in{" "}
                <strong>March 2023</strong>, expanding interactive smart classrooms,
                creative craft spaces, and safe courtyard athletics.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/admissions#enquiry-form"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#0011C4] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-sm hover:bg-[#000E9E]"
                >
                  <span>Take Admission</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
                </Link>
                <Link
                  href="/leadership"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D6E4F5] bg-[#F8FAFF] px-5 py-2.5 text-xs font-bold text-[#0011C4] hover:border-[#0011C4]"
                >
                  <span>Meet Our Leadership</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                data-kewol-card
                className="kewol-chamfer-br relative aspect-[4/3] overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl border border-[#D6E4F5] bg-[#F0F6FF] shadow-md"
              >
                <SmoothImage
                  src="/images/campus/campus-craft-courtyard.jpg"
                  alt="Students holding craft models beside the March 2023 inauguration plaque"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* KEWOL Board 2 Section 3: 5-Column Circular SVG Ring Data Counters */}
          <div className="mt-16 grid grid-cols-2 gap-5 border-t border-b border-[#D6E4F5] py-12 sm:grid-cols-3 lg:grid-cols-5">
            {ABOUT_RING_METRICS.map((item) => {
              const radius = 42;
              const circumference = 2 * Math.PI * radius;
              const offset = circumference - (item.percent / 100) * circumference;
              return (
                <div
                  key={item.label}
                  data-kewol-card
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative flex h-24 w-24 items-center justify-center">
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="#D6E4F5"
                        strokeWidth="5.5"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="#0011C4"
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-wordmark text-xl font-extrabold text-[#333542]">
                        {item.value}
                      </span>
                      <span className="text-[10px] font-bold text-[#0011C4] uppercase">
                        {item.unit}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs font-bold text-[#333542]">{item.label}</p>
                </div>
              );
            })}
          </div>

          {/* KEWOL Board 2 Section 4: Development History Timeline Banner (2027 / 2023 / 2019) with Circular Inset Photo */}
          <div className="relative mt-16 overflow-hidden rounded-2xl bg-[#061539] p-6 text-white shadow-xl sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute inset-0 opacity-25">
              <SmoothImage
                src="/images/facilities/facility-sports-olympics.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold tracking-wider text-[#FDD635] uppercase">
                  Campus Journey · Development Milestones
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold sm:text-3xl">
                  Our Growth Since 2019
                </h2>

                <div className="mt-7 space-y-6 border-l-2 border-[#FDD635]/50 pl-6">
                  {MILESTONES.map((m) => (
                    <div key={m.year} className="relative">
                      <span className="font-wordmark text-3xl font-extrabold text-[#FDD635] sm:text-4xl">
                        {m.year}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold text-white">
                        {m.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#E2ECFF] sm:text-sm">
                        {m.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* KEWOL Circular Inset Photo */}
              <div className="flex justify-center lg:col-span-4">
                <div className="relative h-56 w-56 overflow-hidden rounded-full border-4 border-[#FDD635] bg-[#0011C4] shadow-2xl sm:h-64 sm:w-64">
                  <SmoothImage
                    src="/images/campus/students-art-activity.jpg"
                    alt="Smiling Hira Public School students showcasing classroom craft houses"
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* KEWOL Board 2 Section 5: Bracketed [ ] March 2023 Inauguration & Patronage Cards */}
          <div className="mt-16">
            <div className="text-center">
              <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
                {INAUGURATION_PATRONS.eventTitle} · {INAUGURATION_PATRONS.date}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#333542] sm:text-3xl">
                Campus Inauguration &amp; Patronage Honors
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div
                data-kewol-card
                className="rounded-2xl border border-[#D6E4F5] bg-[#F8FAFF] p-6 text-center shadow-xs"
              >
                <div className="text-xs font-extrabold tracking-wider text-[#0011C4] uppercase">
                  [ Inaugurated By ]
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#333542]">
                  {INAUGURATION_PATRONS.inauguratedBy}
                </h3>
                <p className="mt-2 text-xs text-[#5B6073]">
                  Commemorated on the March 2023 Hira Education Centre stone plaque.
                </p>
              </div>

              <div
                data-kewol-card
                className="rounded-2xl bg-[#0011C4] p-6 text-center text-white shadow-md"
              >
                <div className="text-xs font-extrabold tracking-wider text-[#FDD635] uppercase">
                  [ In Presence Of ]
                </div>
                <p className="mt-3 font-display text-sm font-bold leading-relaxed text-white">
                  {INAUGURATION_PATRONS.inPresenceOf.join(" · ")}
                </p>
              </div>

              <div
                data-kewol-card
                className="rounded-2xl border border-[#D6E4F5] bg-[#F8FAFF] p-6 text-center shadow-xs"
              >
                <div className="text-xs font-extrabold tracking-wider text-[#0011C4] uppercase">
                  [ Building Patron ]
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#333542]">
                  {INAUGURATION_PATRONS.donatedBy}
                </h3>
                <p className="mt-2 text-xs text-[#5B6073]">
                  Dedicated to primary education and community upliftment in Dhantola.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
