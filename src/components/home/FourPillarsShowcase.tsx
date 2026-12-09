"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";

const PILLARS = [
  {
    word: "Learn",
    tagline: "CBSE, ICSE & WBBSE-aligned lessons",
    desc: "English-medium literacy, numeracy, and EVS aligned with CBSE, ICSE, and WBBSE—taught through interactive smart classrooms.",
    image: "/images/facilities/facility-smart-class.jpg",
    alt: "Interactive smart classroom lesson at Hira Public School",
    href: "/academics",
  },
  {
    word: "Grow",
    tagline: "Sports, martial arts & assembly",
    desc: "Morning assemblies, martial arts training, and annual Hira Olympics sports meets build strength, teamwork, and confidence.",
    image: "/images/facilities/facility-sports-olympics.jpg",
    alt: "Students participating in Hira Olympics sports meet",
    href: "/facilities",
  },
  {
    word: "Values",
    tagline: "Islamic classes & daily manners",
    desc: "Children practice daily manners, gratitude, and respect for others alongside their regular lessons.",
    image: "/images/campus/campus-craft-courtyard.jpg",
    alt: "Students displaying handmade crafts outside Hira Education Centre",
    href: "/vision-mission",
  },
  {
    word: "Lead",
    tagline: "Arts, crafts & school events",
    desc: "Children make crafts, perform skits, and take part in school events such as Children's Day.",
    image: "/images/campus/students-art-activity.jpg",
    alt: "Smiling Hira Public School students showcasing art projects",
    href: "/gallery",
  },
];

export function FourPillarsShowcase() {
  const [activeIdx, setActiveIdx] = useState(2);
  const current = PILLARS[activeIdx];

  return (
    <section className="bg-[#F0F6FF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-widest text-[#0011C4] uppercase">
            School life at Hira
          </p>
          <h2 className="mt-2 font-wordmark text-3xl leading-[0.98] font-extrabold text-[#333542] uppercase sm:text-5xl">
            EVERYTHING CHILDREN NEED TO{" "}
            <span
              style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
              className="font-semibold italic normal-case text-[#0011C4] underline decoration-[#FDD635] decoration-4 underline-offset-4"
            >
              Learn &amp; Grow
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Preview Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#D6E4F5] bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <SmoothImage
                  key={current.image}
                  src={current.image}
                  alt={current.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#333542]/90 px-3 py-1 text-xs font-bold text-[#FDD635]">
                  {current.tagline}
                </span>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-[#5B6073]">{current.desc}</p>
                <Link
                  href={current.href}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0011C4] hover:underline"
                >
                  <span>Explore {current.word}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right 4-Word Interactive List */}
          <div className="space-y-3 lg:col-span-7">
            {PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={pillar.word}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={`flex w-full items-center justify-between border-b pb-4 text-left transition-colors ${
                    isActive ? "border-[#0011C4]" : "border-[#D6E4F5]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-wordmark text-base font-bold tracking-widest uppercase ${
                        isActive ? "text-[#0011C4]" : "text-[#5B6073]/60"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-wordmark text-3xl font-extrabold uppercase transition-colors sm:text-5xl ${
                        isActive ? "text-[#0011C4]" : "text-[#333542]/35 hover:text-[#333542]/70"
                      }`}
                    >
                      {pillar.word}
                    </span>
                  </div>
                  <span
                    className={`h-3.5 w-3.5 rounded-full transition-transform ${
                      isActive ? "scale-125 bg-[#FDD635]" : "bg-[#AAD2FF]/50"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
