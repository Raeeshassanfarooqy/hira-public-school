"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { FACILITIES } from "@/data/school";

const ROW_TINTS = [
  "bg-[#EEF5FF] hover:bg-[#E1EEFF]",
  "bg-[#FFF9DC] hover:bg-[#FFF3BF]",
  "bg-[#F5F7FA] hover:bg-[#EAEFF7]",
  "bg-[#EAF4FF] hover:bg-[#DCEBFF]",
  "bg-[#FAF6E8] hover:bg-[#F5EDCF]",
  "bg-[#F2F6FC] hover:bg-[#E6EEF9]",
];

export function FacilitiesInteractiveBand() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Split Header (Elomi Image 1 Top-Right Style) */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D6E4F5] pb-8 md:flex-row md:items-end">
          <div className="max-w-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF8D6] px-3 py-1 text-[11px] font-bold tracking-wider text-[#333542] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#0011C4]" />
              <span>Our Facilities</span>
            </span>
            <p className="mt-3 text-xs leading-relaxed text-[#5B6073] sm:text-sm">
              Purpose-built learning spaces across our Dhantola campus—tap any row below
              to explore how children learn and grow each day.
            </p>
          </div>

          <div className="text-left md:text-right">
            <h2 className="font-wordmark text-3xl leading-[0.98] font-extrabold text-[#333542] uppercase sm:text-5xl">
              EDUCATION IS{" "}
              <span
                style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
                className="font-semibold italic normal-case text-[#0011C4]"
              >
                Not
              </span>
              <span className="block">
                <span
                  style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
                  className="mr-2 font-semibold italic normal-case text-[#0011C4] underline decoration-[#FDD635] decoration-4 underline-offset-4"
                >
                  a Trend
                </span>
                IT&rsquo;S A RITUAL
              </span>
            </h2>
          </div>
        </div>

        {/* Full-Width Pastel-to-Deep-Blue Expandable Accordion Rows */}
        <div className="mt-8 space-y-2.5">
          {FACILITIES.map((item, idx) => {
            const isActive = idx === activeIndex;
            if (isActive) {
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl bg-[#0011C4] p-6 text-white shadow-xl transition-all duration-300 sm:p-8"
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    {/* Left Pill-Cutout Photo + Giant /04 Watermark */}
                    <div className="relative lg:col-span-5">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[999px] border-4 border-[#AAD2FF]/40 bg-[#333542]">
                        <SmoothImage
                          key={item.image}
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-wordmark pointer-events-none absolute -top-2 right-4 text-6xl font-extrabold text-[#AAD2FF]/45 sm:text-7xl"
                      >
                        /{item.number}
                      </span>
                    </div>

                    {/* Right Content + Golden Yellow Pill CTA + Tags */}
                    <div className="lg:col-span-7">
                      <p className="text-xs font-bold tracking-widest text-[#AAD2FF] uppercase">
                        Facility {item.number}
                      </p>
                      <h3 className="mt-1 font-wordmark text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E2ECFF] sm:text-base">
                        {item.fullDesc}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-2.5">
                        <Link
                          href="/facilities"
                          className="btn-sweep btn-sweep-gold inline-flex items-center gap-2 rounded-full bg-[#FDD635] px-5 py-2.5 text-xs font-bold text-[#333542]"
                        >
                          <span>Explore Facility</span>
                        </Link>
                        <Link
                          href="/facilities"
                          aria-label={`View ${item.title} details`}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0011C4] transition-transform hover:scale-105"
                        >
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium text-[#AAD2FF]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-expanded={false}
                className={`flex w-full flex-col items-start justify-between gap-3 rounded-xl px-5 py-4 text-left transition-colors sm:flex-row sm:items-center sm:px-7 sm:py-5 ${
                  ROW_TINTS[idx % ROW_TINTS.length]
                }`}
              >
                <div className="flex items-center gap-6 sm:gap-10">
                  <span className="font-wordmark text-xl font-bold text-[#5B6073]">
                    {item.number}
                  </span>
                  <span className="font-wordmark text-2xl font-extrabold tracking-tight text-[#333542] uppercase sm:text-3xl">
                    {item.title}
                  </span>
                </div>
                <p className="max-w-md text-xs text-[#5B6073] sm:text-right sm:text-sm">
                  {item.shortDesc}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
