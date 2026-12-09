import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, CheckCircle2, FileDown, Sparkles } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { ACADEMIC_STAGES, SCHOOL_INFO } from "@/data/school";

export const metadata: Metadata = {
  title: "Academics & Curriculum",
  description:
    "Explore Hira Public School's English-medium curriculum aligned with CBSE, ICSE, and WBBSE frameworks, Islamic Smart Classes, co-curriculars, and 2027 academic calendar.",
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
          {/* Curriculum Alignment Banner */}
          <div className="rounded-2xl border border-border bg-surface-warm p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-soft px-3 py-1 text-xs font-bold text-emerald-dark">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>English Medium · Pre-KG to Class 4</span>
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Curriculum Framework Aligned with CBSE, ICSE &amp; WBBSE
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Our foundational syllabus prepares primary learners with strong English
                  communication, mathematical reasoning, environmental awareness, and
                  language skills—enriched by Islamic Smart Classes and moral education.
                  Formal board affiliation/registration details are maintained under{" "}
                  <Link href="/mandatory-disclosure" className="font-semibold text-navy underline">
                    Mandatory Disclosure
                  </Link>
                  .
                </p>
              </div>
              <a
                href={SCHOOL_INFO.documents.academicCalendar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-navy-light"
              >
                <FileDown className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>2027 Academic Calendar PDF</span>
              </a>
            </div>
          </div>

          {/* Academic Stages */}
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {ACADEMIC_STAGES.map((stage) => (
              <div
                key={stage.stage}
                className="rounded-2xl border border-border bg-white p-7 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-gold">
                    {stage.grades}
                  </span>
                  <span className="text-xs font-semibold text-emerald">{stage.ageRange}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-navy">
                  {stage.stage}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{stage.summary}</p>
                <h4 className="mt-5 text-xs font-bold tracking-wider text-navy uppercase">
                  Core Learning Areas
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {stage.subjects.map((subj) => (
                    <li
                      key={subj}
                      className="flex items-center gap-2 rounded-md bg-surface-muted px-3 py-2 text-xs font-semibold text-ink"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald" aria-hidden="true" />
                      <span>{subj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Pedagogy & Assessment */}
          <div className="mt-16">
            <h2 className="font-display text-3xl font-bold text-navy">
              Teaching Pedagogy &amp; Assessment Approach
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PEDAGOGY.map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-white p-6">
                  <h3 className="font-display text-xl font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Co-Curricular Clubs & Calendar Preview */}
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-border bg-emerald-soft p-7 lg:col-span-7">
              <div className="flex items-center gap-2 text-emerald-dark">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-navy">
                  Co-Curricular Activities &amp; Student Clubs
                </h2>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CLUBS.map((club) => (
                  <li
                    key={club}
                    className="flex items-center gap-2.5 rounded-lg bg-white px-4 py-3 text-sm font-medium text-navy shadow-2xs"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
                    <span>{club}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-navy p-7 text-white lg:col-span-5">
              <div>
                <Calendar className="h-8 w-8 text-gold" aria-hidden="true" />
                <h2 className="mt-4 font-display text-2xl font-bold">
                  Key Annual Campus Events
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                  <li>
                    <strong className="text-gold">November:</strong> Little Olympians &amp; Hira
                    Olympics Annual Sports Meet
                  </li>
                  <li>
                    <strong className="text-gold">November 13/14:</strong> Children&rsquo;s Day
                    Celebration
                  </li>
                  <li>
                    <strong className="text-gold">Nov – Jan:</strong> New Academic Session
                    Admissions &amp; Orientation
                  </li>
                  <li>
                    <strong className="text-gold">Year-Round:</strong> Creative Craft Showcases
                    &amp; Surprise Activity Days
                  </li>
                </ul>
              </div>
              <Link
                href="/admissions"
                className="btn-sweep btn-sweep-gold mt-6 inline-flex items-center gap-2 self-start rounded-full bg-[#FFAA00] px-5 py-2.5 text-sm font-bold text-[#041B26]"
              >
                <span>Explore Admissions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
