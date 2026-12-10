"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, FileDown } from "lucide-react";
import { CLASS_PAGES, ONE_TIME_ADMISSION_FEE } from "@/data/admissions";
import { SCHOOL_INFO } from "@/data/school";

type StageFilter = "all" | "early" | "kg" | "primary";

export function SpotlightBento() {
  const [stageFilter, setStageFilter] = useState<StageFilter>("all");
  const [selectedSlug, setSelectedSlug] = useState<string>("nursery");

  const filteredClasses = CLASS_PAGES.filter((cls) => {
    if (stageFilter === "early") {
      return ["pre-kg", "pre-nursery", "nursery", "kg"].includes(cls.slug);
    }
    if (stageFilter === "kg") {
      return ["lkg", "ukg"].includes(cls.slug);
    }
    if (stageFilter === "primary") {
      return ["class-1", "class-2", "class-3", "class-4", "class-5"].includes(cls.slug);
    }
    return true;
  });

  return (
    <section
      aria-label="Hira Public School 2027 Class Matrix"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Interactive 2-Column Class Admission Matrix (Pre-KG to Class 5) */}
        <div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
                2027 Session Admissions · Pre-KG to Class 5 (5th Standard)
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#333542] sm:text-4xl">
                Select a Class to Take Admission
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF8D6] px-3.5 py-1.5 text-xs font-bold text-[#333542]">
                <Award className="h-3.5 w-3.5 text-[#0011C4]" aria-hidden="true" />
                <span>
                  One-Time New Admission: ₹{ONE_TIME_ADMISSION_FEE.toLocaleString("en-IN")}
                </span>
              </span>
              <a
                href={SCHOOL_INFO.documents.feeStructure}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D6E4F5] bg-[#F8FAFF] px-4 py-2 text-xs font-bold text-[#0011C4] transition-colors hover:border-[#0011C4]"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>2027 Official Fee PDF</span>
              </a>
            </div>
          </div>

          {/* Horizontal Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter classes by academic stage"
            className="mt-7 flex flex-wrap gap-2 border-b border-[#D6E4F5] pb-4"
          >
            {[
              { id: "all", label: "All 11 Levels" },
              { id: "early", label: "Early Foundation (Pre-KG – KG)" },
              { id: "kg", label: "Kindergarten (LKG – UKG)" },
              { id: "primary", label: "Primary Wing (Class 1 – 5)" },
            ].map((tab) => {
              const active = stageFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStageFilter(tab.id as StageFilter)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    active
                      ? "bg-[#0011C4] text-white shadow-xs"
                      : "bg-[#F0F6FF] text-[#5B6073] hover:text-[#0011C4]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 2-Column Pill-Action Grid */}
          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {filteredClasses.map((cls) => {
              const isSelected = cls.slug === selectedSlug;
              const feeBadge = cls.monthlyFee
                ? `₹${cls.monthlyFee.tuition}/mo tuition · ₹${cls.monthlyFee.totalMonthly}/mo w/ vehicle`
                : cls.sessionCharge
                  ? `Session & Kit Subtotal ₹${cls.sessionCharge.subtotal.toLocaleString("en-IN")}`
                  : cls.slug === "class-5"
                    ? "2027 Fee: Confirm with Office"
                    : "Contact Office";

              return (
                <div
                  key={cls.slug}
                  data-kewol-card
                  onClick={() => setSelectedSlug(cls.slug)}
                  className={`group flex cursor-pointer items-center justify-between gap-4 rounded-xl border px-5 py-4 transition-all ${
                    isSelected
                      ? "border-[#0011C4] bg-[#0011C4] text-white shadow-md"
                      : "border-[#D6E4F5] bg-[#F8FAFF] text-[#333542] hover:border-[#0011C4] hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`font-display text-base font-bold sm:text-lg ${
                          isSelected ? "text-white" : "text-[#333542]"
                        }`}
                      >
                        {cls.grade}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          isSelected
                            ? "bg-[#FDD635] text-[#333542]"
                            : "bg-[#EAF3FF] text-[#0011C4]"
                        }`}
                      >
                        Age {cls.ageRange}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs ${
                        isSelected ? "text-[#AAD2FF]" : "text-[#5B6073]"
                      }`}
                    >
                      {cls.stage} · {feeBadge}
                    </p>
                  </div>

                  <Link
                    href={`/admissions/${cls.slug}#enquiry-form`}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Apply for ${cls.grade}`}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                      isSelected
                        ? "bg-white text-[#0011C4] hover:bg-[#FDD635] hover:text-[#333542]"
                        : "border border-[#0011C4]/30 bg-white text-[#0011C4] group-hover:bg-[#0011C4] group-hover:text-white"
                    }`}
                  >
                    <span>Apply</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
