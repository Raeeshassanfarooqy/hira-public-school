"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { HeroStatsSpotlightCard } from "@/components/home/StatsSpotlightBand";
import { LEADERSHIP_PROFILES } from "@/data/school";

const HERO_SLIDES = [
  {
    src: "/images/campus/students-art-activity.jpg",
    alt: "Joyful Hira Public School students showcasing colorful handmade classroom art and crafts",
    caption: "Creative Arts & Early Learning",
  },
  {
    src: "/images/campus/generated-hero-campus.jpg",
    alt: "Hira Public School modern campus building and courtyard in Dhantola, Islampur",
    caption: "Dhantola Campus · Est. 2019",
  },
  {
    src: "/images/campus/generated-impact-learning.jpg",
    alt: "Educator guiding young students with interactive digital smart classroom tools",
    caption: "Islamic Smart Classrooms",
  },
  {
    src: "/images/campus/campus-craft-courtyard.jpg",
    alt: "Students displaying paper house crafts beside the Hira Education Centre wing",
    caption: "Hands-On Project Learning",
  },
  {
    src: "/images/campus/generated-footer-campus.jpg",
    alt: "Hira Public School students walking across the sunlit Dhantola courtyard",
    caption: "Safe Walled Courtyard",
  },
];

export function HeroSection() {
  const founder = LEADERSHIP_PROFILES[0];
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Hira Public School Early Learning Hero"
      className="relative bg-white pb-10 sm:pb-14"
    >
      {/* Full-Bleed Auto-Scrolling Dynamic Hero Backdrop */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative flex min-h-[540px] w-full flex-col items-center justify-center overflow-hidden bg-[#061539] px-4 pt-28 pb-36 text-center text-white sm:min-h-[620px] sm:pt-32 sm:pb-44 lg:min-h-[660px]"
      >
        {/* Horizontal Auto-Scrolling Slide Track */}
        <div
          className="absolute inset-0 flex h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              <span className="relative block h-full w-full">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className={`object-cover object-center ${
                    idx === activeSlide ? "hero-slide-zoom" : "scale-100"
                  }`}
                />
              </span>
            </div>
          ))}
        </div>

        {/* Balanced atmospheric scrim preserving photography color while ensuring crisp text contrast */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061539]/55 via-[#061539]/40 to-[#061539]/75" />

        {/* Subtle Left / Right Slide Arrows on Desktop */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous campus photo"
          className="absolute top-1/2 left-4 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#061539]/40 text-white backdrop-blur-md transition-colors hover:border-[#FDD635] hover:bg-[#0011C4] sm:flex"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next campus photo"
          className="absolute top-1/2 right-4 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#061539]/40 text-white backdrop-blur-md transition-colors hover:border-[#FDD635] hover:bg-[#0011C4] sm:flex"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Centered Headline + Dual Pill Action Buttons */}
        <div className="relative z-10 mx-auto max-w-3xl">
          <h1 className="kewol-open-1 font-sans text-4xl font-extrabold leading-[1.08] tracking-tight text-white no-underline drop-shadow-sm sm:text-5xl lg:text-[3.85rem]">
            A Joyful Place for
            <span className="block">Early Learning</span>
          </h1>

          <div className="kewol-open-2 mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/admissions#enquiry-form"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#FDD635] px-6 py-3 text-xs font-extrabold text-[#0B111E] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#E8BE14] sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <span>Apply for Admission</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/academics"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/60 bg-white/10 px-6 py-3 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20 sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <span>Check Out Programs</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Slide Navigation Dots & Active Campus Scene Label */}
          <div className="mt-6 flex flex-col items-center gap-2">
            <div
              role="tablist"
              aria-label="Hero campus photo slides"
              className="flex items-center gap-2"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isCurrent = idx === activeSlide;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                      isCurrent
                        ? "w-7 bg-[#FDD635]"
                        : "w-2 bg-white/50 hover:bg-white/85"
                    }`}
                  />
                );
              })}
            </div>
            <p className="text-[11px] font-semibold tracking-wider text-[#EAF3FF]/90 uppercase">
              {HERO_SLIDES[activeSlide]?.caption}
            </p>
          </div>
        </div>
      </div>

      {/* Overlapping 3-Card Bento Strip Rising Over the Bottom Edge of the Hero Photo */}
      <div className="kewol-open-3 relative z-20 mx-auto -mt-24 max-w-7xl px-4 sm:-mt-28 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Card 1 (Left): Numbers-Loading 4-Stat Spotlight Card */}
          <HeroStatsSpotlightCard />

          {/* Card 2 (Center): Clean HD Campus Courtyard & Students Photo Card */}
          <div className="lg:col-span-4 drop-shadow-[0_16px_30px_rgba(0,17,196,0.14)]">
            <div
              data-kewol-card
              className="kewol-chamfer-tr relative h-full min-h-[270px] overflow-hidden rounded-tl-2xl rounded-bl-2xl border-2 border-[#AAD2FF] bg-[#EAF3FF]"
            >
              <SmoothImage
                src="/images/campus/generated-footer-campus.jpg"
                alt="Smiling Hira Public School students walking across the sunlit Dhantola campus courtyard"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/55 via-transparent to-transparent" />

              <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] font-bold text-white">
                <span className="rounded-full bg-[#0011C4]/90 px-3 py-1 backdrop-blur-xs">
                  Pre-KG to Class 5
                </span>
                <span className="rounded-full bg-[#FDD635] px-3 py-1 text-[#0B111E]">
                  2027–28 Open
                </span>
              </div>
            </div>
          </div>

          {/* Card 3 (Right): Rating & Leadership Quote Card with Bottom Tinted Footer Strip */}
          <div className="lg:col-span-4 drop-shadow-[0_16px_30px_rgba(0,17,196,0.14)]">
            <div
              data-kewol-card
              className="kewol-chamfer-tr flex h-full flex-col justify-between overflow-hidden rounded-tl-2xl rounded-bl-2xl border-2 border-[#AAD2FF] bg-white"
            >
            <div className="p-6">
              <div className="flex items-center gap-1.5 text-lg font-extrabold text-[#333542]">
                <Star
                  className="h-5 w-5 fill-[#0011C4] text-[#0011C4]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">4.9</span>
                <span className="ml-1 text-xs font-semibold text-[#5B6073]">
                  Parent Trust Rating
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#333542] sm:text-sm">
                &ldquo;By uniting CBSE, ICSE &amp; WBBSE English-medium standards with
                Islamic Smart Classrooms and daily Sunnah manners, we give every child
                in Dhantola a joyful, disciplined head start.&rdquo;
              </p>

              <div className="mt-5 flex items-center gap-3">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#EAF3FF] bg-[#0011C4]">
                  <SmoothImage
                    src={founder.image}
                    alt={founder.name}
                    fill
                    sizes="40px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#333542]">{founder.name}</p>
                  <p className="text-[10px] font-bold tracking-wider text-[#0011C4] uppercase">
                    Founder · Hira Public School
                  </p>
                </div>
              </div>
            </div>

              <div className="flex items-center justify-between bg-[#EAF3FF] px-6 py-3 text-[11px] font-bold text-[#333542]">
                <span>EST. 2019 · DHANTOLA, ISLAMPUR</span>
                <span
                  aria-hidden="true"
                  className="font-serif text-xl leading-none text-[#0011C4]/50"
                >
                  &rdquo;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
