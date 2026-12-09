"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { FACILITIES } from "@/data/school";

export function FacilitiesInteractiveBand() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFacility = FACILITIES[activeIndex];

  return (
    <section className="bg-gradient-to-br from-[#041B26] via-[#035B7B] to-[#041B26] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#62EAF9] uppercase">
              Campus Infrastructure &amp; Learning
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Built for curious minds, designed for active growth.
            </h2>
          </div>
          <Link
            href="/facilities"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#FFDD15] hover:underline"
          >
            <span>Explore All Facilities</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Angled Facility Image */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#62EAF9]/25 bg-[#041B26] shadow-2xl">
              <div className="relative aspect-[4/3]">
                <SmoothImage
                  key={activeFacility.image}
                  src={activeFacility.image}
                  alt={activeFacility.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041B26]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="rounded bg-[#FFAA00] px-2 py-0.5 text-[11px] font-bold text-[#041B26]">
                    Facility {activeFacility.number}
                  </span>
                  <p className="mt-1.5 font-display text-lg font-bold text-white">
                    {activeFacility.title}
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#62EAF9]/80">
              + Built on Knowledge · Grounded in Character · Dhantola, Islampur
            </p>
          </div>

          {/* Right Numbered Interactive Selector (01–06) */}
          <div className="divide-y divide-white/10 lg:col-span-7">
            {FACILITIES.map((item, idx) => {
              const isOpen = idx === activeIndex;
              return (
                <div key={item.id} className="py-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIndex(idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-5">
                      <span
                        className={`font-wordmark text-xl font-bold ${
                          isOpen ? "text-[#FFDD15]" : "text-[#62EAF9]/60"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`font-display text-lg font-bold transition-colors sm:text-xl ${
                          isOpen ? "text-white" : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-90 text-[#FFAA00]" : "text-slate-400"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div className="accordion-panel" data-open={isOpen ? "true" : "false"}>
                    <div>
                      <p className="mt-2.5 pl-10 text-sm leading-relaxed text-slate-300">
                        {item.shortDesc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Category Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs font-semibold text-[#62EAF9]/75">
          {FACILITIES.map((f, idx) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`transition-colors ${
                activeIndex === idx ? "text-[#FFDD15]" : "hover:text-white"
              }`}
            >
              {f.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
