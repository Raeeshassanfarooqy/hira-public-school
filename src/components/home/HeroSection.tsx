"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";

const HERO_SLIDES = [
  {
    src: "/images/campus/campus-hero.jpg",
    alt: "Hira Public School campus building and students in Dhantola, Islampur",
    wordmark: "HIRA PUBLIC",
    headlineLine1: "Where Future Leaders",
    headlineLine2: "Are Made.",
    badgeRightTitle: "Since 2019",
    badgeRightSub: "Pre-KG – Class 4 · English Medium",
  },
  {
    src: "/images/campus/students-art-activity.jpg",
    alt: "Smiling Hira Public School students displaying creative house crafts",
    wordmark: "HIRA SCHOOL",
    headlineLine1: "Where Curious Minds",
    headlineLine2: "Grow & Shine.",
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
      className="relative overflow-hidden bg-gradient-to-b from-[#035B7B] via-[#3A849E] to-[#F3F9FB] text-white"
    >
      {/* Background Campus Photography */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={slide.src}
          alt={slide.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55 mix-blend-multiply transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#035B7B]/85 via-[#035B7B]/45 to-[#F3F9FB]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-16">
        {/* Top Eyebrow Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#62EAF9]">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#041B26]/70 px-3.5 py-1.5 backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-[#B0D80B]" />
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
                  activeSlide === idx ? "w-8 bg-[#FFDD15]" : "w-2.5 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Giant Condensed Wordmark (Inspired by Images 1 & 2) */}
        <div className="mt-4 text-center sm:mt-6">
          <p
            aria-hidden="true"
            className="font-wordmark select-none text-[clamp(4rem,13.5vw,10.5rem)] leading-[0.86] font-extrabold tracking-tight text-[#FFAA00] uppercase drop-shadow-[0_6px_24px_rgba(4,27,38,0.45)]"
          >
            {slide.wordmark}
          </p>
        </div>

        {/* Middle Floating Proof Row */}
        <div className="mt-6 flex flex-col items-start justify-between gap-6 sm:mt-10 sm:flex-row sm:items-center">
          {/* Left Community Avatar Stack */}
          <div className="animate-float-gentle rounded-2xl border border-white/20 bg-[#041B26]/65 px-4 py-3 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <Image
                  src="/images/logo-crest.png"
                  alt="School Crest"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border-2 border-[#FFDD15] bg-white object-contain p-0.5"
                />
                <Image
                  src="/images/leadership/founder-farooq-naeemi.jpg"
                  alt="Founder"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border-2 border-[#62EAF9] object-cover object-top"
                />
                <Image
                  src="/images/campus/students-art-activity.jpg"
                  alt="Students"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border-2 border-[#B0D80B] object-cover"
                />
              </div>
              <div>
                <p className="font-wordmark text-2xl leading-none font-bold text-white">
                  {SCHOOL_INFO.instagram.followers}+
                </p>
                <p className="mt-0.5 text-[11px] text-slate-200">
                  Community on {SCHOOL_INFO.instagram.handle}
                </p>
              </div>
            </div>
          </div>

          {/* Right Highlight Stat */}
          <div className="animate-float-gentle rounded-2xl border border-white/20 bg-[#041B26]/65 px-4 py-3 text-left backdrop-blur-md sm:text-right">
            <div className="flex items-center gap-1.5 sm:justify-end">
              <span className="font-wordmark text-2xl leading-none font-bold text-[#FFDD15]">
                {slide.badgeRightTitle}
              </span>
              <Star className="h-4 w-4 fill-[#FFAA00] text-[#FFAA00]" aria-hidden="true" />
            </div>
            <p className="mt-0.5 text-[11px] text-slate-200">{slide.badgeRightSub}</p>
          </div>
        </div>

        {/* Bottom Editorial Statement + Circular Arrow CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 sm:mt-16 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#041B26] sm:text-5xl lg:text-[3.5rem]">
              <span className="block text-[#035B7B]">{slide.headlineLine1}</span>
              <span className="block text-[#041B26]">{slide.headlineLine2}</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm font-medium text-[#0C2330]/85 sm:text-base">
              &ldquo;{SCHOOL_INFO.tagline}&rdquo; — CBSE, ICSE &amp; WBBSE aligned
              academics with Islamic Smart Classes, martial arts &amp; healthy nutrition.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/admissions#enquiry-form"
              className="btn-sweep btn-sweep-gold inline-flex items-center gap-2 rounded-full bg-[#FFAA00] px-6 py-3.5 text-sm font-bold text-[#041B26] shadow-md"
            >
              <span>Apply for Admission</span>
            </Link>
            <Link
              href="/facilities"
              aria-label="Explore campus facilities"
              className="flex h-13 w-13 items-center justify-center rounded-full border border-[#035B7B]/20 bg-white text-[#035B7B] shadow-md transition-transform duration-300 hover:scale-105 hover:bg-[#FFDD15] hover:text-[#041B26]"
            >
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
