import type { Metadata } from "next";
import Link from "next/link";
import {
  Apple,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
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

export const metadata: Metadata = {
  title: "Academics & Curriculum",
  description:
    "Explore Hira Public School's English-medium curriculum aligned with CBSE, ICSE, and WBBSE frameworks, Islamic Smart Classes, co-curriculars, and annual schedule.",
};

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
        eyebrow="Teaching & Learning"
        title="Academics & Curriculum"
        subtitle="English-medium classes, smart-board lessons, and Islamic Studies from Pre-KG through Class 4."
        breadcrumb="Academics"
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Visual Academic Stages with Campus Photos */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {ACADEMIC_STAGES.map((stage, idx) => (
              <div
                key={stage.stage}
                className="overflow-hidden rounded-2xl border border-[#D6E4F5] bg-white shadow-xs"
              >
                <div className="relative aspect-[16/9] bg-[#F0F6FF]">
                  <SmoothImage
                    src={STAGE_IMAGES[idx] || "/images/facilities/facility-smart-class.jpg"}
                    alt={`${stage.stage} classroom and student activities at Hira Public School`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-xs font-bold text-white">
                    <span className="text-[#FDD635]">{stage.grades}</span>
                    <span>Age {stage.ageRange}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="font-display text-2xl font-bold text-[#0011C4]">
                    {stage.stage}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5B6073]">
                    {stage.summary}
                  </p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {stage.subjects.map((subj) => (
                      <li
                        key={subj}
                        className="flex items-center gap-2 rounded-lg bg-[#F0F6FF] px-3 py-2 text-xs font-semibold text-[#333542]"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-[#0011C4]"
                          aria-hidden="true"
                        />
                        <span>{subj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* 4-Card Icon Pedagogy Grid */}
          <div className="mt-14">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-[#0011C4]">
                  CBSE · ICSE · WBBSE Aligned
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#333542] sm:text-3xl">
                  Teaching Approach &amp; Smart Learning
                </h2>
              </div>
              <Link
                href="/admissions#enquiry-form"
                className="inline-flex items-center gap-2 self-start rounded-full bg-[#FDD635] px-5 py-2.5 text-xs font-bold text-[#333542]"
              >
                <span>Apply for 2027 Admission</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PEDAGOGY.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#D6E4F5] bg-white p-5 shadow-2xs"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F6FF] text-[#0011C4]">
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

          {/* Co-Curricular Icon Grid & Annual Campus Calendar */}
          <div id="co-curricular" className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#D6E4F5] bg-[#EFF7FE] p-6 sm:p-7 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#0011C4]">
                Co-Curricular Tracks &amp; Student Clubs
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CLUBS.map((club) => {
                  const Icon = club.icon;
                  return (
                    <div
                      key={club.label}
                      className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#333542] shadow-2xs"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0F6FF] text-[#0011C4]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{club.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#333542] p-6 text-white sm:p-7 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-[#FDD635]">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase">Annual Highlights</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  Campus Events Calendar
                </h2>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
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
                className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-[#FDD635] px-5 py-2.5 text-xs font-bold text-[#333542]"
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
