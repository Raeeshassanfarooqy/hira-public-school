"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, CheckCircle2, ShieldCheck } from "lucide-react";

const HERO_SLIDES = [
  {
    src: "/images/campus/campus-hero.jpg",
    alt: "Students in yellow uniforms walking across the sunlit courtyard of Hira Public School in Dhantola, Islampur",
    badge: "Admissions Open · Pre-KG to Class 4",
    headline: "School Is Not Just a Building, It's a Pathway to the Future.",
    subheadline:
      "English-medium early and primary education in Dhantola, Islampur—blending CBSE, ICSE & WBBSE foundational academics with Islamic Smart Classes, martial arts, and whole-child care.",
  },
  {
    src: "/images/campus/students-art-activity.jpg",
    alt: "Joyful Hira Public School students displaying handmade house craft artwork",
    badge: "Creative & Values-Based Learning",
    headline: "Where Curious Minds Grow in Knowledge, Faith & Joy.",
    subheadline:
      "From interactive smart classrooms and creative surprise activities to Hira Olympics and healthy seasonal snacks, every school day nurtures confidence and character.",
  },
];

const TRUST_BADGES = [
  "English Medium (Pre-KG – Class 4)",
  "Islamic Smart Classes & Moral Values",
  "Trained Educators & Affordable Fees",
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = HERO_SLIDES[activeSlide];

  return (
    <section
      aria-label="Campus Highlights"
      className="relative overflow-hidden bg-navy-dark text-white"
    >
      <div className="absolute inset-0">
        <Image
          src={slide.src}
          alt={slide.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-navy-dark/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy/80 px-3.5 py-1.5 text-xs font-semibold text-gold backdrop-blur-xs">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{slide.badge}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            {slide.headline}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
            {slide.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/admissions#enquiry-form"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-sm transition-colors hover:bg-gold-dark"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/facilities"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
            >
              <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Explore Campus</span>
            </Link>
          </div>

          <ul className="mt-9 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-6 sm:grid-cols-3">
            {TRUST_BADGES.map((badge) => (
              <li key={badge} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Slide Switcher */}
        <div className="mt-8 flex items-center gap-2" role="group" aria-label="Hero slide controls">
          {HERO_SLIDES.map((item, idx) => (
            <button
              key={item.badge}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show slide ${idx + 1}: ${item.badge}`}
              aria-pressed={activeSlide === idx}
              className={`h-2.5 rounded-full transition-all ${
                activeSlide === idx ? "w-10 bg-gold" : "w-3 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
