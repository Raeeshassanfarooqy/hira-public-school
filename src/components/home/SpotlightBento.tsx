"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, FileDown, Sparkles, UserCheck } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { CLASS_PAGES, ONE_TIME_ADMISSION_FEE } from "@/data/admissions";
import { SCHOOL_INFO } from "@/data/school";

export function SpotlightBento() {
  const [selectedSlug, setSelectedSlug] = useState<string>("nursery");

  const selectedClass =
    CLASS_PAGES.find((c) => c.slug === selectedSlug) ?? CLASS_PAGES[0];

  const feeSummary = selectedClass.monthlyFee
    ? `₹${selectedClass.monthlyFee.tuition}/mo tuition · ₹${selectedClass.monthlyFee.totalMonthly}/mo w/ vehicle`
    : selectedClass.sessionCharge
      ? `Session & Kit Subtotal ₹${selectedClass.sessionCharge.subtotal.toLocaleString("en-IN")}`
      : "Confirm with office";

  return (
    <section
      aria-label="2027 Admissions & Class Fee Finder"
      className="bg-[#F8FAFF] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Compact Header + Quick PDF Download Link */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold text-[#0011C4]">
              2027 Admissions · Class-Wise Fee &amp; Age Finder
            </p>
            <h2
              style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
              className="mt-1 inline-flex flex-wrap items-center gap-2 text-3xl font-semibold text-[#333542] sm:text-4xl"
            >
              <span>Select a Class to</span>
              <span className="relative inline-block italic text-[#0011C4]">
                Take Admission
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1 h-1.5 rounded-full bg-[#FDD635]/85"
                />
              </span>
              <Sparkles className="h-5 w-5 text-[#0011C4]" aria-hidden="true" />
            </h2>
          </div>

          <a
            href={SCHOOL_INFO.documents.feeStructure}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-lg border border-[#D6E4F5] bg-white px-4 py-2.5 text-xs font-bold text-[#0011C4] shadow-2xs transition-colors hover:border-[#0011C4]"
          >
            <FileDown className="h-4 w-4 text-[#0011C4]" aria-hidden="true" />
            <span>Official 2027 Fee PDF</span>
          </a>
        </div>

        {/* Interactive Class Filter Tabs */}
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
                className={`whitespace-nowrap shrink-0 rounded-md border px-3.5 py-2 text-xs font-semibold transition-all ${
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

        {/* Selected Class Compact Detail Strip (With Icons & Direct Admission Actions) */}
        <div className="mt-5 rounded-2xl border border-[#D6E4F5] bg-white p-5 shadow-sm">
          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8">
              <div className="rounded-xl bg-[#F0F6FF] p-3.5">
                <p className="text-[11px] font-semibold text-[#5B6073]">Selected Class</p>
                <p className="mt-1 text-sm font-bold text-[#0011C4]">
                  {selectedClass.grade} · {selectedClass.stage}
                </p>
              </div>
              <div className="rounded-xl bg-[#F0F6FF] p-3.5">
                <p className="text-[11px] font-semibold text-[#5B6073]">Age Guideline</p>
                <p className="mt-1 text-sm font-bold tabular-nums text-[#333542]">
                  {selectedClass.ageRange}
                </p>
              </div>
              <div className="rounded-xl bg-[#FFF8D6] p-3.5">
                <p className="text-[11px] font-semibold text-[#5B6073]">New Admission Fee</p>
                <p className="mt-1 text-sm font-bold tabular-nums text-[#333542]">
                  ₹{ONE_TIME_ADMISSION_FEE.toLocaleString("en-IN")} (One-Time)
                </p>
              </div>
              <div className="rounded-xl bg-[#F0F6FF] p-3.5">
                <p className="text-[11px] font-semibold text-[#5B6073]">2027 Fee Preview</p>
                <p className="mt-1 text-xs font-bold tabular-nums text-[#0011C4] sm:text-sm">
                  {feeSummary}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:justify-end">
              <Link
                href={`/admissions/${selectedClass.slug}#enquiry-form`}
                className="btn-sweep btn-sweep-navy inline-flex items-center justify-center gap-2 rounded-lg bg-[#0011C4] px-5 py-3 text-xs font-bold text-white sm:text-sm"
              >
                <UserCheck className="h-4 w-4 text-[#FDD635]" aria-hidden="true" />
                <span>Apply for {selectedClass.grade}</span>
                <ArrowRight className="icon-glide h-4 w-4 text-[#FDD635]" aria-hidden="true" />
              </Link>
              <Link
                href={`/admissions/${selectedClass.slug}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D6E4F5] bg-white px-4 py-3 text-xs font-bold text-[#333542] hover:border-[#0011C4] hover:text-[#0011C4]"
              >
                <CalendarCheck className="h-3.5 w-3.5 text-[#0011C4]" aria-hidden="true" />
                <span>Criteria</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Full-Width Campus Photo Banner with 3 Docked Metrics (Reference Middle Banner Style) */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#D6E4F5] bg-[#0B2559] shadow-md">
          <div className="relative aspect-[21/9] min-h-[220px] w-full sm:min-h-[260px]">
            <SmoothImage
              src="/images/facilities/facility-sports-olympics.jpg"
              alt="Hira Public School students competing at the Hira Olympics sports ground"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/90 via-[#061539]/30 to-transparent" />
          </div>

          <div className="grid grid-cols-3 divide-x divide-white/15 bg-[#061539]/95 px-4 py-4 text-center text-white backdrop-blur-md sm:py-5">
            <div className="px-2">
              <p className="font-wordmark text-2xl font-bold tabular-nums text-[#FDD635] sm:text-4xl">
                10 Levels
              </p>
              <p className="mt-0.5 text-[11px] text-[#AAD2FF] sm:text-xs">
                Pre-KG to Class 4 English Medium
              </p>
            </div>
            <div className="px-2">
              <p className="font-wordmark text-2xl font-bold tabular-nums text-white sm:text-4xl">
                {SCHOOL_INFO.instagram.followers}+
              </p>
              <p className="mt-0.5 text-[11px] text-[#AAD2FF] sm:text-xs">
                Community Families on Instagram
              </p>
            </div>
            <div className="px-2">
              <p className="font-wordmark text-2xl font-bold tabular-nums text-[#FDD635] sm:text-4xl">
                Since 2019
              </p>
              <p className="mt-0.5 text-[11px] text-[#AAD2FF] sm:text-xs">
                Serving Dhantola &amp; Islampur
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
