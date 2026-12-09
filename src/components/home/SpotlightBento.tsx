"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileDown } from "lucide-react";
import { KEY_COUNTERS, SCHOOL_INFO } from "@/data/school";

const ADMISSION_SPECS = [
  { label: "Grades Offered", value: "Pre-KG / Pre-Nursery – Class 4", accent: false },
  { label: "Curriculum", value: "CBSE, ICSE & WBBSE + Islamic Smart", accent: false },
  { label: "Admission Fee", value: "₹7,000 (One-Time)", accent: true },
  { label: "Monthly Tuition", value: "Starting ₹600 (+ Optional Vehicle)", accent: false },
  { label: "Campus Location", value: "Haji Nagar, Dhantola, Islampur", accent: false },
];

const READINESS_METRICS = [
  { label: "Islamic Smart Classes", tag: "Active", pct: "100%", color: "bg-[#B0D80B]" },
  { label: "Hira Olympics & Athletics", tag: "Annual Meet", pct: "92%", color: "bg-[#62EAF9]" },
  { label: "Martial Arts & Morning Assembly", tag: "Weekly", pct: "90%", color: "bg-[#FFDD15]" },
  { label: "Seasonal Fruits & Healthy Snacks", tag: "On Campus", pct: "95%", color: "bg-[#167B7B]" },
];

export function SpotlightBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(KEY_COUNTERS.map((s) => [s.id, s.value]))
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setHasAnimated(true);
        const duration = 850;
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
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} aria-label="Admissions Spotlight & Key Metrics" className="bg-[#F3F9FB] pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl border border-[#035B7B]/40 bg-[#041B26] p-6 text-white shadow-2xl sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Admission Spotlight Specs */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#035B7B] px-3 py-1 text-[11px] font-bold tracking-wider text-[#62EAF9] uppercase">
                  <span className="h-2 w-2 rounded-full bg-[#B0D80B]" />
                  <span>Admissions Spotlight · 2027</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Hira Public School{" "}
                  <span className="block font-wordmark text-4xl text-[#FFAA00] sm:text-5xl">
                    2027 ADMISSIONS
                  </span>
                </h2>

                <dl className="mt-6 divide-y divide-white/10 text-sm">
                  {ADMISSION_SPECS.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-slate-400">{row.label}</dt>
                      <dd
                        className={`text-right font-semibold ${
                          row.accent ? "text-[#FFDD15]" : "text-slate-100"
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/admissions#enquiry-form"
                  className="btn-sweep btn-sweep-gold inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#FFAA00] px-5 py-3.5 text-sm font-bold text-[#041B26]"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SCHOOL_INFO.documents.feeStructure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#62EAF9]/30 bg-white/5 px-4 py-3.5 text-xs font-bold text-[#62EAF9] hover:bg-white/10"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Fee PDF</span>
                </a>
              </div>
            </div>

            {/* Right 4-Tile Counters + Co-Curricular Readiness Panel */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {KEY_COUNTERS.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl border border-white/10 bg-[#035B7B]/25 p-4 text-center"
                  >
                    <p className="font-wordmark text-3xl font-bold text-[#FFDD15] sm:text-4xl">
                      {stat.displayText
                        ? stat.displayText
                        : `${(counts[stat.id] ?? stat.value).toLocaleString("en-IN")}${stat.suffix}`}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-white">{stat.label}</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">{stat.sublabel}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#062433] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#62EAF9] uppercase">
                      Holistic Campus Pillars
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      Whole-Child Programs Active Across Grades
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#B0D80B]/15 px-3 py-1 text-xs font-bold text-[#B0D80B]">
                    Limited Seats Open
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {READINESS_METRICS.map((m) => (
                    <div key={m.label} className="rounded-xl bg-[#041B26]/80 p-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-100">{m.label}</span>
                        <span className="font-bold text-[#62EAF9]">{m.tag}</span>
                      </div>
                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${m.color}`}
                          style={{ width: m.pct }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
