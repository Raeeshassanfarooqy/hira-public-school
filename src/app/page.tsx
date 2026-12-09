import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpen,
  FileDown,
  HeartHandshake,
  MonitorPlay,
  Quote,
  ShieldCheck,
  Users,
} from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { AnimatedCounters } from "@/components/home/AnimatedCounters";
import { NoticesBuzzTabs } from "@/components/home/NoticesBuzzTabs";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import {
  ACADEMIC_STAGES,
  FACILITIES,
  LEADERSHIP_PROFILES,
  SCHOOL_INFO,
  WHY_CHOOSE_ITEMS,
} from "@/data/school";

const ICON_MAP = {
  BookOpen,
  MonitorPlay,
  Users,
  Award,
  HeartHandshake,
  ShieldCheck,
} as const;

export default function HomePage() {
  const founder = LEADERSHIP_PROFILES.find((l) => l.id === "founder")!;
  const md = LEADERSHIP_PROFILES.find((l) => l.id === "managing-director")!;

  return (
    <>
      <HeroSection />
      <AnimatedCounters />

      {/* Welcome & About Preview */}
      <section className="bg-surface py-16 sm:py-20">
        <RevealOnScroll>
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-border shadow-md">
                <Image
                  src="/images/campus/campus-craft-courtyard.jpg"
                  alt="Hira Public School students displaying creative house models outside the Hira Education Centre wing"
                  width={900}
                  height={675}
                  className="h-auto w-full object-cover"
                />
                <div className="border-t border-border bg-surface-muted px-4 py-3 text-xs text-ink-muted">
                  Students showcasing handmade crafts outside the Hira Education Centre wing (Inaugurated March 2023), Dhantola.
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-widest text-emerald uppercase">
                Welcome to Hira Public School
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
                An English-Medium Foundation Built on Knowledge &amp; Character
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Located near Iwa Chowk in Haji Nagar, Mir Basti, Dhantola (Islampur, Uttar
                Dinajpur), Hira Public School provides a warm, structured learning
                environment from <strong>Pre-KG and Nursery through Class 4</strong>.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Our approach blends foundational academic standards aligned with{" "}
                <strong>CBSE, ICSE, and WBBSE</strong> with{" "}
                <strong>Islamic Smart Classes</strong>, martial arts, creative surprise
                activities, and nutritious seasonal snacks—ensuring every child thrives
                intellectually, morally, and physically.
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="btn-sweep btn-sweep-navy inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-bold text-white"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/vision-mission"
                  className="btn-sweep btn-sweep-outline inline-flex items-center gap-2 rounded-md border border-navy px-5 py-3 text-sm font-bold text-navy"
                >
                  <span>Vision &amp; Mission</span>
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Why Choose Hira Public School */}
      <section className="bg-surface-warm py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealOnScroll>
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-emerald uppercase">
                The Hira Advantage
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
                Why Families Choose Hira Public School
              </h2>
            </div>
          </RevealOnScroll>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP];
              return (
                <RevealOnScroll key={item.title} delayMs={idx * 60}>
                  <div className="h-full rounded-xl border border-border bg-white p-6 shadow-xs transition-shadow duration-300 hover:shadow-[var(--shadow-raised)]">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-soft text-emerald">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academics Overview */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-widest text-emerald uppercase">
                  Academics Overview
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
                  Structured Learning from Pre-KG to Class 4
                </h2>
              </div>
              <Link
                href="/academics"
                className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-emerald"
              >
                <span>Explore Full Curriculum</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {ACADEMIC_STAGES.map((stage, idx) => (
              <RevealOnScroll key={stage.stage} delayMs={idx * 100}>
                <div className="h-full rounded-2xl border border-border bg-surface-muted p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-gold">
                      {stage.grades}
                    </span>
                    <span className="text-xs font-semibold text-emerald">{stage.ageRange}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-navy">
                    {stage.stage}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {stage.summary}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {stage.subjects.map((subj) => (
                      <li
                        key={subj}
                        className="rounded-md border border-border bg-white px-3 py-2 text-xs font-semibold text-navy"
                      >
                        {subj}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Facilities Showcase */}
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-widest text-gold uppercase">
                  Campus Infrastructure &amp; Life
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                  Designed for Curious, Active Learners
                </h2>
              </div>
              <Link
                href="/facilities"
                className="inline-flex items-center gap-2 text-sm font-bold text-gold hover:underline"
              >
                <span>View All Facilities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((facility, idx) => (
              <RevealOnScroll key={facility.id} delayMs={idx * 60}>
                <div className="group h-full overflow-hidden rounded-xl border border-white/10 bg-navy-light/50">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={facility.image}
                      alt={facility.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-md bg-navy/90 px-2.5 py-1 text-xs font-bold text-gold">
                      {facility.number}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold text-white">
                      {facility.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {facility.shortDesc}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Message Highlight (Founder & MD) */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealOnScroll>
            <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-border bg-surface-warm p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="relative mx-auto aspect-[3/4] max-w-xs overflow-hidden rounded-xl border-2 border-gold/60 bg-navy-dark shadow-sm">
                  <Image
                    src={founder.image}
                    alt={founder.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 320px, 360px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="lg:col-span-8">
                <Quote className="h-9 w-9 text-gold" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold tracking-widest text-emerald uppercase">
                  Founder&rsquo;s Message · {founder.designationBadge}
                </p>
                <blockquote className="mt-2 font-display text-2xl font-bold leading-snug text-navy sm:text-3xl">
                  &ldquo;{founder.quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {founder.message[0]}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                  <div>
                    <p className="font-display text-lg font-bold text-navy">{founder.name}</p>
                    <p className="text-xs text-ink-muted">
                      Founder, Hira Public School · General Secretary, Indian Welfare Association (IWA) · Managing Director: {md.name}
                    </p>
                  </div>
                  <Link
                    href="/leadership"
                    className="btn-sweep btn-sweep-navy inline-flex items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-bold text-white"
                  >
                    <span>Meet Leadership &amp; MD</span>
                    <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <NoticesBuzzTabs />

      {/* Admission Enquiry CTA Banner */}
      <section className="bg-emerald py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-gold uppercase">
              Limited Seats · Pre-KG to Class 4
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Begin Your Child&rsquo;s Journey at Hira Public School
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-emerald-soft sm:text-base">
              Submit an online admission enquiry, schedule a campus visit in Dhantola,
              or review our official 2027 Fee Structure and Prospectus.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admissions#enquiry-form"
              className="btn-sweep btn-sweep-gold inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-sm"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SCHOOL_INFO.documents.feeStructure}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/20"
            >
              <FileDown className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>2027 Fee Structure PDF</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
