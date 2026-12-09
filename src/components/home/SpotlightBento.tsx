"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CLASS_PAGES, ONE_TIME_ADMISSION_FEE } from "@/data/admissions";
import { KEY_COUNTERS } from "@/data/school";

const READINESS_METRICS = [
  {
    label: "Islamic Smart Classes",
    tag: "Active",
    pct: "100%",
    color: "bg-[#FDD635]",
    detail: "Interactive digital smart-board phonics, numeracy & daily Sunnah manners.",
  },
  {
    label: "Hira Olympics & Athletics",
    tag: "Annual Meet",
    pct: "92%",
    color: "bg-[#AAD2FF]",
    detail: "Cricket, sprints, and Little Olympians pre-school races every November.",
  },
  {
    label: "Martial Arts & Assembly",
    tag: "Weekly",
    pct: "90%",
    color: "bg-[#FDD635]",
    detail: "Morning courtyard assembly paired with disciplined beginner karate training.",
  },
  {
    label: "Fruits & Healthy Snacks",
    tag: "On Campus",
    pct: "95%",
    color: "bg-[#AAD2FF]",
    detail: "Seasonal fruits and nutritious snacks provided for growing primary learners.",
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
      aria-label="Admissions Spotlight & Key Metrics"
      className="bg-[#F0F6FF] py-6 sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-[#AAD2FF]/40 bg-[#333542] p-4 text-white shadow-xl sm:rounded-3xl sm:p-6 lg:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-white/10"
          />
          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
            {/* Left Interactive Admission Spotlight */}
            <div className="min-w-0 flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#0011C4] px-3 py-1 text-[11px] font-bold tracking-wider text-[#AAD2FF] uppercase">
                    <span className="h-2 w-2 rounded-full bg-[#FDD635]" />
                    <span>Admissions Spotlight · 2027</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#FDD635]">
                    Tap a class below
                  </span>
                </div>

                <h2 className="mt-3 font-wordmark text-3xl font-extrabold leading-none tracking-tight text-white uppercase sm:text-4xl">
                  2027 ADMISSIONS{" "}
                  <span className="font-script block text-[1.1em] font-normal normal-case text-[#FDD635]">
                    Transparent Fees
                  </span>
                </h2>

                {/* Interactive Grade Selector Pills */}
                <div
                  role="tablist"
                  aria-label="Select grade to preview admission details"
                  className="mt-3.5 flex flex-wrap gap-1.5"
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
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
                          active
                            ? "bg-[#FDD635] text-[#333542] shadow-xs"
                            : "bg-white/10 text-slate-200 hover:bg-[#0011C4] hover:text-white"
                        }`}
                      >
                        {cls.grade}
                      </button>
                    );
                  })}
                </div>

                <dl className="mt-4 divide-y divide-white/10 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-3 py-2">
                    <dt className="text-slate-300">Selected Class</dt>
                    <dd className="text-right font-bold text-[#AAD2FF]">
                      {selectedClass.grade} ({selectedClass.stage})
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2">
                    <dt className="text-slate-300">Age Guideline</dt>
                    <dd className="text-right font-semibold text-white">
                      {selectedClass.ageRange}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2">
                    <dt className="text-slate-300">One-Time Admission</dt>
                    <dd className="text-right font-bold text-[#FDD635]">
                      ₹{ONE_TIME_ADMISSION_FEE.toLocaleString("en-IN")}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2">
                    <dt className="text-slate-300">2027 Fee Preview</dt>
                    <dd className="text-right font-semibold text-[#AAD2FF]">
                      {feeSummary}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href={`/admissions/${selectedClass.slug}#enquiry-form`}
                  className="btn-sweep btn-sweep-gold inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FDD635] px-4 py-2.5 text-xs font-bold text-[#333542] sm:text-sm"
                >
                  <span>Apply for {selectedClass.grade}</span>
                  <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/admissions/${selectedClass.slug}`}
                  className="inline-flex items-center justify-center rounded-full border border-[#AAD2FF]/40 bg-white/5 px-4 py-2.5 text-xs font-bold text-[#AAD2FF] hover:bg-white/10"
                >
                  <span>Class Criteria</span>
                </Link>
              </div>
            </div>

            {/* Right 4-Tile Counters + Interactive Campus Pillars */}
            <div className="min-w-0 flex flex-col justify-between gap-4 lg:col-span-7">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {KEY_COUNTERS.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-xl border border-white/10 bg-[#0011C4]/25 p-3 text-center sm:p-3.5"
                  >
                    <p className="font-wordmark text-2xl font-bold text-[#FDD635] sm:text-3xl">
                      {stat.displayText
                        ? stat.displayText
                        : `${(counts[stat.id] ?? stat.value).toLocaleString("en-IN")}${stat.suffix}`}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-white sm:text-xs">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 hidden text-[10px] text-slate-300 sm:block">
                      {stat.sublabel}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-white/10 bg-[#272934] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-[#AAD2FF] uppercase">
                      Interactive Campus Pillars
                    </p>
                    <h3 className="mt-0.5 font-display text-base font-bold text-white sm:text-lg">
                      Whole-Child Programs Across Grades
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#FDD635]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#FDD635]">
                    Limited Seats Open
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {READINESS_METRICS.map((m, idx) => {
                    const active = idx === selectedPillar;
                    return (
                      <button
                        key={m.label}
                        type="button"
                        onClick={() => setSelectedPillar(idx)}
                        aria-pressed={active}
                        className={`rounded-lg border p-3 text-left transition-all ${
                          active
                            ? "border-[#FDD635] bg-[#333542]"
                            : "border-white/5 bg-[#333542]/70 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="truncate font-semibold text-slate-100">
                            {m.label}
                          </span>
                          <span className="shrink-0 font-bold text-[#AAD2FF]">{m.tag}</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className={`h-full rounded-full ${m.color}`} style={{ width: m.pct }} />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 rounded-lg bg-[#333542] px-3 py-2 text-xs text-slate-200">
                  <strong className="text-[#FDD635]">
                    {READINESS_METRICS[selectedPillar].label}:
                  </strong>{" "}
                  {READINESS_METRICS[selectedPillar].detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
