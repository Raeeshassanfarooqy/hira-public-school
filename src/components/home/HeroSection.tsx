"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, GraduationCap, Sparkles } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { CLASS_PAGES, ONE_TIME_ADMISSION_FEE } from "@/data/admissions";

const CLASS_PREVIEW_IMAGES: Record<string, string> = {
  "pre-kg": "/images/campus/students-art-activity.jpg",
  "pre-nursery": "/images/campus/campus-craft-courtyard.jpg",
  nursery: "/images/facilities/facility-smart-class.jpg",
  kg: "/images/facilities/facility-library-lab.jpg",
  lkg: "/images/facilities/facility-smart-class.jpg",
  ukg: "/images/facilities/facility-martial-arts.jpg",
  "class-1": "/images/facilities/facility-smart-class.jpg",
  "class-2": "/images/facilities/facility-library-lab.jpg",
  "class-3": "/images/facilities/facility-sports-olympics.jpg",
  "class-4": "/images/facilities/facility-sports-olympics.jpg",
};

export function HeroSection() {
  const [selectedSlug, setSelectedSlug] = useState<string>("pre-kg");
  const selectedClass =
    CLASS_PAGES.find((c) => c.slug === selectedSlug) ?? CLASS_PAGES[0];

  const primaryFeeLabel = selectedClass.monthlyFee
    ? `₹${selectedClass.monthlyFee.tuition}/mo`
    : selectedClass.sessionCharge
      ? `₹${selectedClass.sessionCharge.subtotal.toLocaleString("en-IN")} kit`
      : `₹${ONE_TIME_ADMISSION_FEE.toLocaleString("en-IN")}`;

  const previewImage =
    CLASS_PREVIEW_IMAGES[selectedClass.slug] || "/images/campus/students-art-activity.jpg";

  return (
    <div className="bg-white px-3 pt-2 pb-4 sm:px-5 sm:pt-3">
      <section
        aria-label="Hira Public School 2027 Admissions Hero"
        className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#0B2559] text-white shadow-lg sm:rounded-[1.75rem]"
      >
        {/* Image-First Full-Bleed Campus Backdrop */}
        <div className="absolute inset-0">
          <SmoothImage
            src="/images/campus/campus-hero.jpg"
            alt="Hira Public School sunlit campus building and student courtyard in Dhantola, Islampur"
            fill
            priority
            sizes="100vw"
            wrapperClassName="h-full w-full"
            className="object-cover object-center"
          />
          {/* Measured gradient scrim keeping photography vibrant while ensuring 4.5:1 headline contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#061539]/80 via-[#0B2559]/45 to-[#061539]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/80 via-transparent to-[#0011C4]/35" />
        </div>

        {/* Thin Architectural Connector SVG linking Headline to Floating Admission Card */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 620"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          <path
            d="M 610 195 L 915 195 Q 945 195 945 225 L 945 280"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.75"
            strokeDasharray="4 4"
          />
          <circle cx="610" cy="195" r="4.5" fill="#FDD635" />
          <circle cx="945" cy="280" r="4.5" fill="#FFFFFF" />
        </svg>

        {/* Foreground Content Grid */}
        <div className="relative z-10 flex min-h-[540px] flex-col justify-end p-6 pt-20 sm:min-h-[600px] sm:p-10 sm:pt-24 lg:p-12">
          {/* Main Split: Left Headline + Bottom Pill Action Bar | Right Floating Quick Class Selector Card */}
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            {/* Left Column: Crisp 3-Line Display Title with Inline Icon Badge + Pill Admission Bar */}
            <div className="flex flex-col justify-between lg:col-span-7 xl:col-span-8">
              <div>
                <h1 className="max-w-2xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-[3.4rem]">
                  <span>Shaping a </span>
                  <span className="mx-1 inline-flex h-8 w-8 translate-y-[-2px] items-center justify-center rounded-full bg-white align-middle text-[#0011C4] shadow-md sm:h-11 sm:w-11">
                    <GraduationCap className="h-4 w-4 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>
                  <span> Brighter</span>
                  <span className="block">Future with English &amp;</span>
                  <span className="inline-flex items-center gap-2.5">
                    <span className="text-[#FDD635]">Moral Education</span>
                    <Sparkles
                      className="h-6 w-6 shrink-0 text-white/85 sm:h-8 sm:w-8"
                      aria-hidden="true"
                    />
                  </span>
                </h1>

                {/* Low-Text 2-Line Subcaption (Reference Mid-Left Position) */}
                <p className="mt-5 max-w-sm text-xs leading-relaxed text-white/90 sm:ml-24 sm:mt-8 sm:text-sm">
                  CBSE, ICSE &amp; WBBSE aligned classes with Islamic Smart Boards,
                  martial arts, and Hira Olympics in Dhantola.
                </p>
              </div>

              {/* Bottom-Left Pill Action Bar Directing Visitors to Take Admission */}
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
                <Link
                  href={`/admissions/${selectedClass.slug}#enquiry-form`}
                  className="group inline-flex min-w-[250px] items-center justify-between gap-6 rounded-full bg-white py-2 pr-2 pl-6 text-xs font-extrabold tracking-wider text-[#333542] uppercase shadow-xl transition-transform duration-200 hover:-translate-y-0.5 sm:min-w-[290px] sm:py-2.5 sm:pr-2.5 sm:pl-7 sm:text-sm"
                >
                  <span>Take Admission Now</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#333542] text-white transition-colors group-hover:bg-[#0011C4] sm:h-9 sm:w-9">
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Column: Floating White Quick Class Selector Card with Campus Photo */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="ml-auto w-full max-w-xs rounded-2xl bg-white p-4 text-[#333542] shadow-2xl ring-1 ring-black/5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold text-[#0011C4]">
                      Quick Class Admission
                    </p>
                    <p className="text-xs text-[#5B6073]">
                      Age {selectedClass.ageRange} · {selectedClass.stage}
                    </p>
                  </div>
                  <span className="font-wordmark text-xl font-bold tabular-nums text-[#333542]">
                    {primaryFeeLabel}
                  </span>
                </div>

                {/* Compact Interactive Class Selector */}
                <div className="mt-3">
                  <label htmlFor="hero-quick-class" className="sr-only">
                    Select class for admission
                  </label>
                  <select
                    id="hero-quick-class"
                    value={selectedClass.slug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="w-full rounded-lg border border-[#D6E4F5] bg-[#F0F6FF] px-3 py-2 text-xs font-bold text-[#0011C4] focus:border-[#0011C4] focus:outline-none"
                  >
                    {CLASS_PAGES.map((cls) => (
                      <option key={cls.slug} value={cls.slug}>
                        {cls.grade} ({cls.ageRange})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Framed Student Activity Photo + Direct Admission Button */}
                <div className="relative mt-3 aspect-[16/10] overflow-hidden rounded-xl bg-[#F0F6FF]">
                  <SmoothImage
                    key={previewImage}
                    src={previewImage}
                    alt={`${selectedClass.grade} students at Hira Public School`}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#333542]/80 via-transparent to-transparent" />
                  <Link
                    href={`/admissions/${selectedClass.slug}#enquiry-form`}
                    className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-lg bg-[#FDD635] px-3 py-2 text-xs font-extrabold text-[#333542] shadow-md transition-colors hover:bg-[#E8BE14]"
                  >
                    <span>Apply for {selectedClass.grade}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
