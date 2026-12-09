import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, CheckCircle2, Sparkles } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { ACADEMIC_STAGES } from "@/data/school";

export const metadata: Metadata = {
  title: "Academics & Curriculum",
  description:
    "Explore Hira Public School's English-medium curriculum aligned with CBSE, ICSE, and WBBSE frameworks, Islamic Smart Classes, co-curriculars, and annual schedule.",
};

const PEDAGOGY = [
  {
    title: "Multi-Board Aligned Foundation",
    desc: "Concepts in English, Mathematics, and Environmental Studies are structured to match CBSE, ICSE, and WBBSE primary benchmarks so students transition smoothly into upper grades.",
  },
  {
    title: "Islamic Smart Classes",
    desc: "Interactive smart-board lessons paired with daily moral instruction, Sunnah etiquette, and age-appropriate Quranic and ethical learning.",
  },
  {
    title: "Activity & Surprise Learning",
    desc: "Weekly hands-on crafts, storytelling, stage skits, and surprise activity days keep young learners curious and expressive.",
  },
  {
    title: "Continuous Formative Assessment",
    desc: "Gentle, supportive observation of reading fluency, numeracy, class participation, and project work rather than rote pressure.",
  },
];

const CLUBS = [
  "Martial Arts & Self-Defense Training",
  "Hira Olympics & Little Olympians Athletics",
  "Arts, Crafts & Model-Making Workshops",
  "Morning Assembly & Public Speaking",
  "Moral & Sunnah Character Circles",
  "Healthy Habits & Nutrition Awareness",
];

export default function AcademicsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Teaching & Learning"
        title="Academics & Curriculum"
        subtitle="Building joyful mastery in English-medium academics, digital literacy, and Islamic character from Pre-KG through Class 4."
        breadcrumb="Academics"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-2xl border border-[#D7E6EC] bg-[#F3F9FB] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F6F6] px-3 py-1 text-xs font-bold text-[#035B7B]">
                  <BookOpen className="h-3.5 w-3.5 text-[#167B7B]" aria-hidden="true" />
                  <span>English Medium · Pre-KG to Class 4</span>
                </span>
                <AnimatedText
                  as="h2"
                  text="Curriculum Framework Aligned with CBSE, ICSE & WBBSE"
                  className="mt-3 font-display text-2xl font-bold text-[#035B7B] sm:text-3xl"
                />
                <p className="mt-2 text-sm leading-relaxed text-[#486575] sm:text-base">
                  Our foundational syllabus prepares primary learners with strong English
                  communication, mathematical reasoning, environmental awareness, and
                  language skills—enriched by Islamic Smart Classes and moral education.
                  Institutional details are published under{" "}
                  <Link href="/mandatory-disclosure" className="font-semibold text-[#035B7B] underline">
                    Mandatory Disclosure
                  </Link>
                  .
                </p>
              </div>
              <Link
                href="/admissions"
                className="btn-sweep btn-sweep-gold inline-flex shrink-0 items-center gap-2 rounded-md bg-[#FFAA00] px-5 py-3 text-sm font-bold text-[#041B26]"
              >
                <span>View Admissions</span>
                <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Academic Stages */}
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {ACADEMIC_STAGES.map((stage) => (
              <div
                key={stage.stage}
                className="rounded-2xl border border-[#D7E6EC] bg-white p-7 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#041B26] px-3 py-1 text-xs font-bold text-[#FFDD15]">
                    {stage.grades}
                  </span>
                  <span className="text-xs font-semibold text-[#167B7B]">{stage.ageRange}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#035B7B]">
                  {stage.stage}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#486575]">{stage.summary}</p>
                <h4 className="mt-5 text-xs font-bold tracking-wider text-[#041B26] uppercase">
                  Core Learning Areas
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {stage.subjects.map((subj) => (
                    <li
                      key={subj}
                      className="flex items-center gap-2 rounded-md bg-[#F3F9FB] px-3 py-2 text-xs font-semibold text-[#0C2330]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#167B7B]" aria-hidden="true" />
                      <span>{subj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Pedagogy */}
          <div className="mt-16">
            <h2 className="font-display text-3xl font-bold text-[#035B7B]">
              Teaching Pedagogy &amp; Assessment Approach
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PEDAGOGY.map((item) => (
                <div key={item.title} className="rounded-xl border border-[#D7E6EC] bg-white p-6">
                  <h3 className="font-display text-xl font-bold text-[#041B26]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#486575]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Co-Curricular & Annual Schedule */}
          <div id="co-curricular" className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#D7E6EC] bg-[#ECF7F7] p-7 lg:col-span-7">
              <div className="flex items-center gap-2 text-[#035B7B]">
                <Sparkles className="h-5 w-5 text-[#167B7B]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold">
                  Co-Curricular Activities &amp; Student Clubs
                </h2>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CLUBS.map((club) => (
                  <li
                    key={club}
                    className="flex items-center gap-2.5 rounded-lg bg-white px-4 py-3 text-sm font-medium text-[#041B26] shadow-2xs"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#167B7B]" aria-hidden="true" />
                    <span>{club}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#041B26] p-7 text-white lg:col-span-5">
              <div>
                <Calendar className="h-8 w-8 text-[#FFAA00]" aria-hidden="true" />
                <h2 className="mt-4 font-display text-2xl font-bold">
                  Key Annual Campus Events
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                  <li>
                    <strong className="text-[#FFDD15]">November:</strong> Little Olympians &amp; Hira
                    Olympics Annual Sports Meet
                  </li>
                  <li>
                    <strong className="text-[#FFDD15]">November 13/14:</strong> Children&rsquo;s Day
                    Celebration
                  </li>
                  <li>
                    <strong className="text-[#FFDD15]">Nov – Jan:</strong> New Academic Session
                    Admissions &amp; Orientation
                  </li>
                  <li>
                    <strong className="text-[#FFDD15]">Year-Round:</strong> Creative Craft Showcases
                    &amp; Surprise Activity Days
                  </li>
                </ul>
              </div>
              <Link
                href="/admissions#downloads"
                className="btn-sweep btn-sweep-gold mt-6 inline-flex items-center gap-2 self-start rounded-md bg-[#FFAA00] px-5 py-2.5 text-sm font-bold text-[#041B26]"
              >
                <span>Brochures &amp; Calendar Downloads</span>
                <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
