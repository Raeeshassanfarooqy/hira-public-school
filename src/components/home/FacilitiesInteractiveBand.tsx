"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronUp, Minus, Plus } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { FACILITIES } from "@/data/school";

export function FacilitiesInteractiveBand() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFacility = FACILITIES[activeIndex] ?? FACILITIES[0];

  return (
    <section
      aria-label="Hira Campus Facilities Interactive Showcase"
      className="bg-white py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* KEWOL Board 1 Fourth Section: Full-Bleed Facility Photo Banner with Top Overlay + Bottom Stacked Expandable Bars */}
        <div className="relative overflow-hidden rounded-2xl bg-[#061539] text-white shadow-xl">
          {/* Active Facility Background Photograph */}
          <div className="absolute inset-0">
            <SmoothImage
              key={activeFacility.image}
              src={activeFacility.image}
              alt={activeFacility.imageAlt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#061539]/92 via-[#061539]/75 to-[#061539]/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0011C4]/95 via-[#061539]/40 to-transparent" />
          </div>

          {/* Foreground Content */}
          <div className="relative z-10 flex min-h-[540px] flex-col justify-between p-6 sm:min-h-[600px] sm:p-10 lg:p-12">
            {/* Top Row: Left Active Facility Overview | Right Circular Glass Emblem */}
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-wider text-[#FDD635] uppercase">
                  Campus Infrastructure · Facility {activeFacility.number}
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {activeFacility.title}
                </h2>
                <div className="mt-2 flex items-center gap-2 text-[#FDD635]">
                  <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                  <span className="h-0.5 w-8 bg-[#FDD635]" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#E2ECFF] sm:text-base">
                  {activeFacility.fullDesc}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeFacility.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#AAD2FF] backdrop-blur-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    href="/facilities"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#FDD635] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#333542] uppercase shadow-md transition-colors hover:bg-[#E8BE14]"
                  >
                    <span>Explore All Facilities</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* KEWOL Top-Right Circular Glass Badge */}
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur-md">
                <span className="font-wordmark text-xl font-extrabold text-[#FDD635]">
                  /{activeFacility.number}
                </span>
                <span className="text-[9px] font-bold tracking-wider text-white uppercase">
                  Hira
                </span>
              </div>
            </div>

            {/* Bottom Row: KEWOL Stacked Horizontal Accordion Bars (01 - 06) */}
            <div className="mt-10 divide-y divide-white/15 overflow-hidden rounded-xl border border-white/20 bg-[#061539]/75 backdrop-blur-md">
              {FACILITIES.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-expanded={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors sm:px-6 ${
                      isSelected
                        ? "bg-[#0011C4] text-white"
                        : "text-white/85 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-wordmark text-sm font-bold ${
                          isSelected ? "text-[#FDD635]" : "text-[#AAD2FF]"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="font-display text-sm font-bold sm:text-base">
                        {item.title}
                      </span>
                      <span className="hidden text-xs text-[#AAD2FF] md:inline">
                        — {item.shortDesc}
                      </span>
                    </div>

                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                        isSelected
                          ? "border-[#FDD635] bg-[#FDD635] text-[#333542]"
                          : "border-white/30 text-white"
                      }`}
                    >
                      {isSelected ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
