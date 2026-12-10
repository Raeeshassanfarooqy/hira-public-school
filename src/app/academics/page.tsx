import type { Metadata } from "next";
import Link from "next/link";
import {
  Apple,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronUp,
  ClipboardCheck,
  Mic,
  MonitorPlay,
  Palette,
  Shield,
  Sparkles,
} from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { ACADEMIC_STAGES } from "@/data/school";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Academics & Curriculum (Pre-KG to 5th Standard)",
  description:
    "Explore Hira Public School's English-medium curriculum (Pre-KG to Class 5 / 5th Standard) aligned with CBSE, ICSE, and WBBSE frameworks, Islamic Smart Classes, and co-curriculars in Islampur.",
  path: "/academics",
});

const STAGE_IMAGES = [
  "/images/campus/students-art-activity.jpg",
  "/images/facilities/facility-smart-class.jpg",
];

const PEDAGOGY = [
  {
    title: "Multi-Board Foundation",
    desc: "English, Maths & EVS aligned with CBSE, ICSE, and WBBSE primary benchmarks.",
    icon: BookOpen,
  },
  {
    title: "Islamic Smart Classes",
    desc: "Interactive smart-board lessons paired with daily Sunnah etiquette and moral stories.",
    icon: MonitorPlay,
  },
  {
    title: "Creative Arts & Models",
    desc: "Weekly drawing, paper-craft model making, and stage skits across every grade.",
    icon: Palette,
  },
  {
    title: "Continuous Assessment",
    desc: "Regular reading, phonics, numeracy, and project checkpoints each term.",
    icon: ClipboardCheck,
  },
];

const CLUBS = [
  { label: "Martial Arts & Self-Defense", icon: Shield },
  { label: "Hira Olympics & Athletics", icon: Award },
  { label: "Arts, Crafts & Model Workshops", icon: Palette },
  { label: "Morning Assembly & Speaking", icon: Mic },
  { label: "Moral & Sunnah Character Circles", icon: Sparkles },
  { label: "Seasonal Fruit & Wellness Care", icon: Apple },
];

export default function AcademicsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Teaching & Learning · CBSE · ICSE · WBBSE"
        title="Providing Best-in-Class Primary Curriculum Solutions"
        subtitle="Structured English-medium academics, interactive Islamic Smart Boards, and holistic co-curricular clubs from Pre-KG through Class 5 (5th Standard)."
        breadcrumb="Academics"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* KEWOL Board 6 Layout: Alternating Chamfered Photo Cards with Deep Blue Pill Badges */}
          <div className="space-y-12">
            {ACADEMIC_STAGES.map((stage, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={stage.stage}
                  data-kewol-card
                  className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#D6E4F5] bg-[#F8FAFF] p-6 shadow-xs sm:p-8 lg:grid-cols-12"
                >
                  {/* Photo Column with KEWOL Chamfer */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="kewol-chamfer-tr relative aspect-[16/10] overflow-hidden rounded-tl-xl rounded-bl-xl bg-[#061539] shadow-md">
                      <SmoothImage
                        src={STAGE_IMAGES[idx] || "/images/facilities/facility-smart-class.jpg"}
                        alt={`${stage.stage} classroom at Hira Public School`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#0011C4] px-3.5 py-1 text-xs font-bold text-white shadow-xs">
                          {stage.grades}
                        </span>
                        <span className="rounded-full bg-[#FDD635] px-3 py-1 text-xs font-extrabold text-[#333542]">
                          Age {stage.ageRange}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Text & Subjects Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
                      Stage 0{idx + 1} · Academic Progression
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#333542] sm:text-3xl">
                      {stage.stage}
                    </h2>
                    <div className="mt-2 flex items-center gap-2 text-[#0011C4]">
                      <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                      <span className="h-0.5 w-8 bg-[#0011C4]" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#5B6073]">
                      {stage.summary}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {stage.subjects.map((subj) => (
                        <li
                          key={subj}
                          className="flex items-center gap-2 rounded-lg border border-[#E5EEF9] bg-white px-3 py-2 text-xs font-semibold text-[#333542]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#0011C4]"
                            aria-hidden="true"
                          />
                          <span>{subj}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <Link
                        href="/admissions#enquiry-form"
                        className="inline-flex items-center gap-2 rounded-full bg-[#0011C4] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#000E9E]"
                      >
                        <span>Enquire for {stage.stage}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* KEWOL 4-Column Vertical Accent Hairline Pedagogy Grid */}
          <div className="mt-16">
            <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
              Classroom Methodology
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#333542] sm:text-3xl">
              Teaching Approach &amp; Smart Learning
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PEDAGOGY.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    data-kewol-card
                    className="border-l-2 border-[#0011C4] bg-[#F8FAFF] py-5 pr-5 pl-5"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0011C4] text-[#FDD635]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-[#333542]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5B6073]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Co-Curricular & Annual Calendar Split */}
          <div id="co-curricular" className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              data-kewol-card
              className="rounded-2xl border border-[#D6E4F5] bg-[#EAF3FF]/60 p-6 sm:p-8 lg:col-span-7"
            >
              <h2 className="font-display text-2xl font-extrabold text-[#0011C4]">
                Co-Curricular Tracks &amp; Student Clubs
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CLUBS.map((club) => {
                  const Icon = club.icon;
                  return (
                    <div
                      key={club.label}
                      className="flex items-center gap-3 rounded-xl border border-[#D6E4F5] bg-white px-4 py-3 text-xs font-bold text-[#333542]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF3FF] text-[#0011C4]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{club.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              data-kewol-card
              className="kewol-chamfer-tr flex flex-col justify-between rounded-tl-2xl rounded-bl-2xl bg-[#0011C4] p-6 text-white sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex items-center gap-2 text-[#FDD635]">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-bold tracking-wider uppercase">
                    Annual Highlights
                  </span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-extrabold">
                  Campus Events Calendar
                </h2>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#E2ECFF] sm:text-sm">
                  <li>
                    <strong className="text-[#FDD635]">November:</strong> Little Olympians &amp; Hira
                    Olympics Annual Sports Meet
                  </li>
                  <li>
                    <strong className="text-[#FDD635]">Nov 13–14:</strong> Children&rsquo;s Day
                    Stage &amp; Activity Celebration
                  </li>
                  <li>
                    <strong className="text-[#FDD635]">Nov – Jan:</strong> 2027 Admissions &amp;
                    Parent Orientation
                  </li>
                </ul>
              </div>
              <Link
                href="/admissions#downloads"
                className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-[#FDD635] px-5 py-2.5 text-xs font-extrabold text-[#333542]"
              >
                <span>Download 2027 Brochures</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
