"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";

const PILLARS = [
  {
    word: "Learn",
    tagline: "Multi-Board Academic Foundation",
    desc: "English-medium literacy, numeracy, and EVS aligned with CBSE, ICSE, and WBBSE—taught through interactive smart classrooms.",
    image: "/images/facilities/facility-smart-class.jpg",
    alt: "Interactive smart classroom lesson at Hira Public School",
    href: "/academics",
  },
  {
    word: "Grow",
    tagline: "Discipline, Martial Arts & Athletics",
    desc: "Morning assemblies, martial arts training, and annual Hira Olympics sports meets build strength, teamwork, and confidence.",
    image: "/images/facilities/facility-sports-olympics.jpg",
    alt: "Students participating in Hira Olympics sports meet",
    href: "/facilities",
  },
  {
    word: "Values",
    tagline: "Islamic Smart Classes & Sunnah Character",
    desc: "Daily moral manners, gratitude, respect for elders, and ethical habits nurtured seamlessly alongside modern studies.",
    image: "/images/campus/campus-craft-courtyard.jpg",
    alt: "Students displaying handmade crafts outside Hira Education Centre",
    href: "/vision-mission",
  },
  {
    word: "Lead",
    tagline: "Creative Confidence & Community Pride",
    desc: "Surprise activities, stage dramas, arts and crafts, and Children's Day celebrations empower every child to speak and lead.",
    image: "/images/campus/students-art-activity.jpg",
    alt: "Smiling Hira Public School students showcasing art projects",
    href: "/gallery",
  },
];

export function FourPillarsShowcase() {
  const [activeIdx, setActiveIdx] = useState(2);
  const current = PILLARS[activeIdx];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-widest text-[#167B7B] uppercase">
            Educational Philosophy
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold leading-snug text-[#041B26] sm:text-4xl">
            Built for young learners, designed for whole-child excellence. Everything
            your child needs to learn, grow, and lead.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Preview Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#D7E6EC] bg-[#F3F9FB] shadow-sm">
              <div className="relative aspect-[4/3]">
                <SmoothImage
                  key={current.image}
                  src={current.image}
                  alt={current.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#041B26]/85 px-3 py-1 text-xs font-bold text-[#FFDD15]">
                  {current.tagline}
                </span>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-[#486575]">{current.desc}</p>
                <Link
                  href={current.href}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#035B7B] hover:text-[#167B7B]"
                >
                  <span>Explore {current.word}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right 4-Word Interactive List (Inspired by Images 1 & 2) */}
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
                    isActive ? "border-[#B0D80B]" : "border-[#D7E6EC]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${
                        isActive ? "text-[#167B7B]" : "text-[#486575]/60"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-3xl font-bold transition-colors sm:text-5xl ${
                        isActive ? "text-[#035B7B]" : "text-slate-300 hover:text-slate-500"
                      }`}
                    >
                      {pillar.word}
                    </span>
                  </div>
                  <span
                    className={`h-3 w-3 rounded-full transition-transform ${
                      isActive ? "scale-125 bg-[#FFAA00]" : "bg-slate-200"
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
