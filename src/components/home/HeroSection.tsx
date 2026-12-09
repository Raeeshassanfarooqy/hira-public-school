"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { SCHOOL_INFO } from "@/data/school";

const HERO_SLIDES = [
  {
    src: "/images/campus/campus-hero.jpg",
    eyebrow: "Dhantola · Islampur · West Bengal",
    headlineBefore: "Explore Hira Public School Through An",
    headlineHighlight: "Inspiring",
    headlineAfter: "Learning Pathway",
    subcopy:
      "English-medium Pre-KG to Class 4 combining CBSE, ICSE & WBBSE academics with Islamic Smart Classes, sports, and martial arts.",
    ctaLabel: "Let's Explore",
    pinLeft: "Pre-KG – UKG",
    pinRight: "Class 1 – Class 4",
  },
  {
    src: "/images/campus/students-art-activity.jpg",
    eyebrow: "Established 2019 · English Medium",
    headlineBefore: "Nurturing Young Minds With",
    headlineHighlight: "Joyful",
    headlineAfter: "Values & Discovery",
    subcopy:
      "Hands-on creative crafts, Hira Olympics athletics, martial arts discipline, and healthy seasonal snacks every day.",
    ctaLabel: "Explore Admissions",
    pinLeft: "Smart Classes",
    pinRight: "Hira Olympics",
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = HERO_SLIDES[activeSlide];

  return (
    <div className="bg-white px-0 sm:px-3 sm:pt-2">
      <section
        aria-label="Hira Public School Highlights"
        className="relative overflow-hidden bg-gradient-to-b from-[#0011C4] via-[#2C64E3] to-[#AAD2FF] text-white sm:rounded-[1.75rem]"
      >
        {/* Bottom-Anchored Campus Photography Blending Smoothly Into Blue Sky */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] sm:h-[68%]">
          <SmoothImage
            key={slide.src}
            src={slide.src}
            alt="Hira Public School campus building and students in Dhantola, Islampur"
            fill
            priority
            sizes="100vw"
            wrapperClassName="h-full w-full"
            className="object-cover object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2559DB] via-[#2C64E3]/45 to-[#333542]/55" />
        </div>

        {/* Curved White Pathway SVG & Circular Milestone Pins (Inspired by Attached Image) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-6 h-56 w-full opacity-90 sm:bottom-10 sm:h-72"
        >
          <path
            d="M -40 310 C 180 390, 380 260, 560 210 C 740 160, 770 65, 675 55 C 585 45, 575 155, 695 190 C 835 230, 1020 140, 1240 60"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>

        {/* Left & Right Floating Pathway Pins (positioned clear of hero CTAs) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[15%] left-[46%] hidden items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#333542] shadow-md lg:flex"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FDD635] text-[#333542]">
            <MapPin className="h-3 w-3" />
          </span>
          <span>{slide.pinLeft}</span>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[46%] left-[63%] hidden items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#333542] shadow-md lg:flex"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0011C4] text-[#FDD635]">
            <MapPin className="h-3 w-3" />
          </span>
          <span>{slide.pinRight}</span>
        </div>

        {/* Hero Foreground Content */}
        <div className="relative mx-auto flex min-h-[78svh] max-w-7xl flex-col justify-between px-5 pt-24 pb-12 sm:px-10 sm:pt-28 sm:pb-16">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left-Aligned Authoritative Serif Headline (Questia Riga Style) */}
            <div className="max-w-2xl lg:col-span-8">
              <p className="text-xs font-semibold tracking-wider text-[#AAD2FF] uppercase">
                {slide.eyebrow}
              </p>

              <h1
                style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
                className="mt-3 text-4xl font-semibold leading-[1.06] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,17,196,0.35)] sm:text-5xl lg:text-[3.75rem]"
              >
                {slide.headlineBefore}{" "}
                <span className="italic text-[#FDD635]">{slide.headlineHighlight}</span>{" "}
                {slide.headlineAfter}
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/95 sm:text-base">
                {slide.subcopy}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/admissions#enquiry-form"
                  className="btn-sweep btn-sweep-gold inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-[#0011C4] shadow-md sm:text-sm"
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-[#333542]/45 px-5 py-3 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:bg-[#333542]/75 sm:text-sm"
                >
                  <span>Explore Classes</span>
                </Link>
              </div>
            </div>

            {/* Right Trust Badge + Slide Switcher */}
            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <div className="animate-float-gentle flex items-center gap-3 rounded-2xl border border-white/25 bg-[#333542]/65 px-4 py-3 backdrop-blur-md">
                <div className="flex -space-x-2">
                  <Image
                    src="/images/logo-crest.png"
                    alt="School Crest"
                    width={30}
                    height={30}
                    className="h-8 w-8 rounded-full border border-[#FDD635] bg-white object-contain p-0.5"
                  />
                  <Image
                    src="/images/leadership/founder-farooq-naeemi.jpg"
                    alt="Founder"
                    width={30}
                    height={30}
                    className="h-8 w-8 rounded-full border border-[#AAD2FF] object-cover object-top"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-wordmark text-xl leading-none font-bold text-[#FDD635]">
                      {SCHOOL_INFO.instagram.followers}+
                    </span>
                    <Star className="h-3.5 w-3.5 fill-[#FDD635] text-[#FDD635]" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] text-[#AAD2FF]">
                    Since 2019 · {SCHOOL_INFO.instagram.handle}
                  </p>
                </div>
              </div>

              <div
                className="flex items-center gap-2 rounded-full bg-[#333542]/50 px-3 py-1.5 backdrop-blur-xs"
                role="group"
                aria-label="Hero slide controls"
              >
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.pinLeft}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show slide ${idx + 1}`}
                    aria-pressed={activeSlide === idx}
                    className={`h-2 rounded-full transition-all ${
                      activeSlide === idx ? "w-7 bg-[#FDD635]" : "w-2 bg-white/60 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between text-[11px] font-semibold tracking-wider text-white/90 uppercase">
            <span className="rounded-full bg-[#333542]/60 px-3 py-1 backdrop-blur-xs">
              {SCHOOL_INFO.medium} · {SCHOOL_INFO.gradesRange}
            </span>
            <a
              href="#about-ritual"
              className="rounded-full bg-[#333542]/60 px-3 py-1 backdrop-blur-xs hover:text-[#FDD635]"
            >
              Scroll to Explore &darr;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
