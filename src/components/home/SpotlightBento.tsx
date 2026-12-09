"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { CLASS_PAGES, ONE_TIME_ADMISSION_FEE } from "@/data/admissions";
import { KEY_COUNTERS } from "@/data/school";

const CAMPUS_PILLAR_CARDS = [
  {
    id: "smart-classes",
    title: "Islamic Smart Classes",
    subtitle: "Active · Pre-KG to Class 4",
    image: "/images/facilities/facility-smart-class.jpg",
    alt: "Interactive smart classroom lesson at Hira Public School",
    detail:
      "Interactive digital smart-board phonics, numeracy, and daily Sunnah etiquette taught by trained educators.",
    href: "/academics",
  },
  {
    id: "hira-olympics",
    title: "Hira Olympics & Sports",
    subtitle: "Annual Meet · All Grades",
    image: "/images/facilities/facility-sports-olympics.jpg",
    alt: "Students competing in cricket and sprints at Hira Olympics",
    detail:
      "Cricket matches, track sprints, and Little Olympians pre-school races building teamwork and vitality.",
    href: "/facilities",
  },
  {
    id: "martial-arts",
    title: "Martial Arts & Assembly",
    subtitle: "Weekly · Disciplined Care",
    image: "/images/facilities/facility-martial-arts.jpg",
    alt: "Students practicing martial arts stances in rows",
    detail:
      "Morning courtyard assemblies paired with structured beginner karate training for focus and confidence.",
    href: "/facilities",
  },
  {
    id: "arts-nutrition",
    title: "Arts, Crafts & Nutrition",
    subtitle: "On Campus · Whole-Child",
    image: "/images/campus/students-art-activity.jpg",
    alt: "Smiling Hira Public School students holding craft drawings",
    detail:
      "Creative model-making, Children's Day stage skits, and seasonal fruits with healthy campus snacks.",
    href: "/gallery",
  },
];

export function SpotlightBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string>("nursery");
  const [selectedPillar, setSelectedPillar] = useState<number>(0);
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(KEY_COUNTERS.map((s) => [s.id, s.value]))
  );

  const selectedClass =
    CLASS_PAGES.find((c) => c.slug === selectedSlug) ?? CLASS_PAGES[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setHasAnimated(true);
        const duration = 800;
        const start = performance.now();

        function tick(now: number) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const next: Record<string, number> = {};
          for (const item of KEY_COUNTERS) {
            next[item.id] = Math.round(item.value * eased);
          }
          setCounts(next);
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  const feeSummary = selectedClass.monthlyFee
    ? `₹${selectedClass.monthlyFee.tuition}/mo tuition · ₹${selectedClass.monthlyFee.totalMonthly}/mo w/ vehicle`
    : selectedClass.sessionCharge
      ? `Session & Kit Subtotal ₹${selectedClass.sessionCharge.subtotal.toLocaleString("en-IN")}`
      : "Confirm with office";

  return (
    <section
      ref={sectionRef}
      aria-label="2027 Admissions & Interactive Campus Pillars"
      className="bg-[#F8FAFF] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Editorial Heading + Sparkle Accent (Inspired by Attached Image) */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#0011C4] uppercase">
              Admissions Spotlight · 2027
            </p>
            <h2
              style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
              className="mt-1.5 inline-flex flex-wrap items-center gap-2 text-3xl font-semibold text-[#333542] sm:text-4xl"
            >
              <span>2027 Admissions &amp;</span>
              <span className="relative inline-block italic text-[#0011C4]">
                Transparent Fees
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1 h-1.5 rounded-full bg-[#FDD635]/80"
                />
              </span>
              <Sparkles className="h-5 w-5 text-[#0011C4]" aria-hidden="true" />
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {KEY_COUNTERS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-xl border border-[#D6E4F5] bg-white px-3 py-2 text-center shadow-2xs"
              >
                <p className="font-wordmark text-xl font-bold text-[#0011C4] sm:text-2xl">
                  {stat.displayText
                    ? stat.displayText
                    : `${(counts[stat.id] ?? stat.value).toLocaleString("en-IN")}${stat.suffix}`}
                </p>
                <p className="text-[10px] font-semibold text-[#5B6073]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Horizontal Filter Tab Bar (Questia Riga Style) */}
        <div
          role="tablist"
          aria-label="Select grade to preview 2027 admission details"
          className="mt-6 flex flex-wrap gap-1.5 border-b border-[#D6E4F5] pb-4"
        >
          {CLASS_PAGES.map((cls) => {
            const active = cls.slug === selectedClass.slug;
            return (
              <button
                key={cls.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSlug(cls.slug)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "border-[#0011C4] bg-[#0011C4] text-white shadow-xs"
                    : "border-[#D6E4F5] bg-white text-[#5B6073] hover:border-[#0011C4]/40 hover:text-[#333542]"
                }`}
              >
                {cls.grade}
              </button>
            );
          })}
        </div>

        {/* Selected Class Compact Detail Strip */}
        <div className="mt-5 rounded-xl border border-[#D6E4F5] bg-white p-4 shadow-sm sm:p-5">
          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8">
              <div className="rounded-lg bg-[#F0F6FF] p-3">
                <p className="text-[11px] font-semibold text-[#5B6073]">Selected Class</p>
                <p className="mt-0.5 text-sm font-bold text-[#0011C4]">
                  {selectedClass.grade} ({selectedClass.stage})
                </p>
              </div>
              <div className="rounded-lg bg-[#F0F6FF] p-3">
                <p className="text-[11px] font-semibold text-[#5B6073]">Age Guideline</p>
                <p className="mt-0.5 text-sm font-bold text-[#333542]">
                  {selectedClass.ageRange}
                </p>
              </div>
              <div className="rounded-lg bg-[#FFF8D6] p-3">
                <p className="text-[11px] font-semibold text-[#5B6073]">One-Time Admission</p>
                <p className="mt-0.5 text-sm font-bold text-[#333542]">
                  ₹{ONE_TIME_ADMISSION_FEE.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="rounded-lg bg-[#F0F6FF] p-3">
                <p className="text-[11px] font-semibold text-[#5B6073]">2027 Fee Preview</p>
                <p className="mt-0.5 text-xs font-bold text-[#0011C4] sm:text-sm">{feeSummary}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row lg:col-span-4 lg:justify-end">
              <Link
                href={`/admissions/${selectedClass.slug}#enquiry-form`}
                className="btn-sweep btn-sweep-navy inline-flex items-center justify-center gap-2 rounded-md bg-[#0011C4] px-5 py-2.5 text-xs font-bold text-white sm:text-sm"
              >
                <span>Apply for {selectedClass.grade}</span>
                <ArrowRight className="icon-glide h-4 w-4 text-[#FDD635]" aria-hidden="true" />
              </Link>
              <Link
                href={`/admissions/${selectedClass.slug}`}
                className="inline-flex items-center justify-center rounded-md border border-[#D6E4F5] bg-white px-4 py-2.5 text-xs font-bold text-[#333542] hover:border-[#0011C4] hover:text-[#0011C4]"
              >
                <span>Class Criteria</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive Campus Pillars — Photo Card Grid (Matched to Destination Cards in Image) */}
        <div className="mt-8">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold tracking-widest text-[#0011C4] uppercase">
              Interactive Campus Pillars · Tap Any Card
            </h3>
            <span className="rounded-full bg-[#FDD635] px-2.5 py-0.5 text-[11px] font-bold text-[#333542]">
              Active Across Grades
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_PILLAR_CARDS.map((card, idx) => {
              const active = idx === selectedPillar;
              return (
                <div
                  key={card.id}
                  onClick={() => setSelectedPillar(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedPillar(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  className={`group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border bg-white p-3 transition-all duration-300 ${
                    active
                      ? "-translate-y-1 border-[#0011C4] shadow-xl ring-1 ring-[#0011C4]/20"
                      : "border-[#D6E4F5] shadow-xs hover:-translate-y-0.5 hover:border-[#AAD2FF] hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#F0F6FF]">
                      <SmoothImage
                        src={card.image}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-1 pt-3">
                      <h4 className="font-display text-base font-bold text-[#333542]">
                        {card.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#5B6073]">{card.subtitle}</p>
                      {active && (
                        <p className="mt-2.5 text-xs leading-relaxed text-[#5B6073]">
                          {card.detail}
                        </p>
                      )}
                    </div>
                  </div>

                  {active && (
                    <Link
                      href={card.href}
                      onClick={(e) => e.stopPropagation()}
                      className="btn-sweep btn-sweep-navy mt-3.5 flex w-full items-center justify-between rounded-md bg-[#0011C4] px-3.5 py-2.5 text-xs font-bold text-white"
                    >
                      <span>Explore Program</span>
                      <ArrowRight className="icon-glide h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
