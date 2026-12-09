"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { SCHOOL_INFO } from "@/data/school";

const HERO_SLIDES = [
  {
    src: "/images/campus/campus-hero.jpg",
    wordmark: "HIRA PUBLIC",
    line1: "NURTURING",
    line2: "FUTURE",
    scriptAccent: "Leaders",
    subcopy:
      "English-medium education from Pre-KG to Class 4 in Dhantola, Islampur—blending CBSE, ICSE & WBBSE academics with Islamic Smart Classes.",
    badgeRightTitle: "Since 2019",
    badgeRightSub: "Pre-KG – Class 4 · English Medium",
  },
  {
    src: "/images/campus/students-art-activity.jpg",
    wordmark: "HIRA SCHOOL",
    line1: "CURIOUS",
    line2: "MINDS",
    scriptAccent: "Growing",
    subcopy:
      "Joyful classrooms, Hira Olympics sports, martial arts discipline, and healthy seasonal snacks supporting every child.",
    badgeRightTitle: "6+ Tracks",
    badgeRightSub: "Smart Classes, Martial Arts & Sports",
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = HERO_SLIDES[activeSlide];

  return (
    <section
      aria-label="Hira Public School Highlights"
      className="relative min-h-[88svh] overflow-hidden bg-[#333542] text-white"
    >
      {/* Background Campus Photography */}
      <div className="pointer-events-none absolute inset-0">
        <SmoothImage
          key={slide.src}
          src={slide.src}
          alt="Hira Public School campus and students in Dhantola, Islampur"
          fill
          priority
          sizes="100vw"
          wrapperClassName="absolute inset-0"
          className="object-cover object-center opacity-50 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#333542]/80 via-[#0011C4]/35 to-[#333542]/90" />
        {/* Elomi-style architectural hairline grid & orbital ring */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 aspect-square w-[min(78vw,46rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
        />
        <div aria-hidden="true" className="absolute inset-y-0 left-[8%] hidden w-px bg-white/12 sm:block" />
        <div aria-hidden="true" className="absolute inset-y-0 right-[8%] hidden w-px bg-white/12 sm:block" />
      </div>

      <div className="relative mx-auto flex min-h-[88svh] max-w-7xl flex-col justify-between px-4 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-14">
        {/* Top Row: Location & Slide Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#AAD2FF]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#333542]/75 px-3.5 py-1.5 backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-[#FDD635]" />
            <span>Dhantola, Islampur · West Bengal</span>
          </span>

          <div className="flex items-center gap-2" role="group" aria-label="Hero slide controls">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.wordmark}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Show slide ${idx + 1}`}
                aria-pressed={activeSlide === idx}
                className={`h-2 rounded-full transition-all ${
                  activeSlide === idx ? "w-8 bg-[#FDD635]" : "w-2.5 bg-white/45 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Center Orbital Composition (Elomi Image 1 Style) */}
        <div className="my-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Thin-Ring Institutional Seal */}
          <div className="hidden justify-center lg:col-span-3 lg:flex">
            <div className="animate-float-gentle flex h-44 w-44 flex-col items-center justify-center rounded-full border border-white/25 bg-[#333542]/35 p-5 text-center backdrop-blur-xs">
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#AAD2FF] uppercase">
                Hira Public School
              </p>
              <p className="mt-1.5 text-xs font-medium text-white/90">
                English Medium · Pre-KG to Class 4
              </p>
            </div>
          </div>

          {/* Center Stacked Condensed + Golden Script Headline */}
          <div className="text-center lg:col-span-6">
            <h1 className="font-wordmark text-[clamp(3.25rem,8.5vw,6.25rem)] leading-[0.88] font-extrabold tracking-tight text-white uppercase">
              <span className="block">{slide.line1}</span>
              <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3">
                <span>{slide.line2}</span>
                <span className="font-script text-[1.15em] leading-none font-normal normal-case text-[#FDD635]">
                  {slide.scriptAccent}
                </span>
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-[#AAD2FF] sm:text-sm">
              {slide.subcopy}
            </p>

            <div className="mt-6 inline-flex items-center gap-2">
              <Link
                href="/admissions#enquiry-form"
                className="btn-sweep btn-sweep-gold rounded-full bg-white px-6 py-3 text-xs font-bold text-[#333542] shadow-md hover:text-[#333542] sm:text-sm"
              >
                Explore Admissions
              </Link>
              <Link
                href="/admissions#enquiry-form"
                aria-label="Go to Admission Enquiry"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0011C4] text-[#FDD635] shadow-md transition-transform hover:scale-105"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Thin-Ring Trust Badge */}
          <div className="flex justify-center lg:col-span-3">
            <div className="animate-float-gentle flex items-center gap-3 rounded-2xl border border-white/25 bg-[#333542]/55 px-5 py-4 backdrop-blur-xs lg:h-44 lg:w-44 lg:flex-col lg:justify-center lg:rounded-full lg:text-center">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-[#FDD635] text-[#FDD635]" aria-hidden="true" />
                ))}
              </div>
              <div className="flex -space-x-2">
                <Image
                  src="/images/logo-crest.png"
                  alt="School Crest"
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-full border border-[#FDD635] bg-white object-contain p-0.5"
                />
                <Image
                  src="/images/leadership/founder-farooq-naeemi.jpg"
                  alt="Founder"
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-full border border-[#AAD2FF] object-cover object-top"
                />
                <Image
                  src="/images/campus/students-art-activity.jpg"
                  alt="Students"
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-full border border-[#FDD635] object-cover"
                />
              </div>
              <div>
                <p className="font-wordmark text-xl leading-none font-bold text-[#FDD635]">
                  {SCHOOL_INFO.instagram.followers}+
                </p>
                <p className="mt-0.5 text-[10px] text-white/85">{slide.badgeRightTitle}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.2em] text-[#AAD2FF]/80 uppercase">
          <span>{SCHOOL_INFO.medium} · {SCHOOL_INFO.gradesRange}</span>
          <a href="#about-ritual" className="inline-flex items-center gap-2 hover:text-[#FDD635]">
            <span>Browse to Scroll</span>
            <span aria-hidden="true">&darr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
