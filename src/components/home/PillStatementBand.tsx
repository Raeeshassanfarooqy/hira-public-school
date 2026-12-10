"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronUp, Minus, Plus } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";

const ACADEMIC_TRACKS = [
  {
    id: "smart-classes",
    number: "01",
    title: "Islamic Smart Classrooms & Moral Etiquette",
    subtitle: "Interactive audio-visual boards paired with daily Sunnah manners",
    description:
      "Children learn English phonics, mathematics, and environmental science on digital smart boards while practicing respectful greetings, cleanliness, and moral character every morning.",
    badge: "Pre-KG to Class 5",
    image: "/images/facilities/facility-smart-class.jpg",
    imageAlt: "Interactive smart classroom lesson at Hira Public School",
  },
  {
    id: "early-years",
    number: "02",
    title: "Early Childhood Wing (Pre-KG to UKG)",
    subtitle: "6 foundational levels building speech, motor skills & phonics",
    description:
      "Structured play-based literacy, sensory craft tables, storytelling circles, and bilingual confidence designed for children aged 2.5 to 6 years.",
    badge: "Ages 2.5 – 6 Yrs",
    image: "/images/campus/students-art-activity.jpg",
    imageAlt: "Young learners creating art and crafts at Hira Public School",
  },
  {
    id: "primary-wing",
    number: "03",
    title: "Multi-Board Primary Wing (Class 1 to Class 5)",
    subtitle: "CBSE, ICSE & WBBSE aligned core academic mastery",
    description:
      "Rigorous English, Mathematics, Science, and Computer literacy classes that prepare students seamlessly for higher secondary board success.",
    badge: "Ages 6 – 11 Yrs",
    image: "/images/facilities/facility-library-lab.jpg",
    imageAlt: "Students studying in the Hira Public School library and reading corner",
  },
  {
    id: "athletics-nutrition",
    number: "04",
    title: "Hira Olympics, Martial Arts & Daily Nutrition",
    subtitle: "Annual track meets, belt-graded karate & healthy fruit breaks",
    description:
      "Physical stamina and self-defense training alongside seasonal campus fruit distribution inside our secure, walled Dhantola courtyard.",
    badge: "Holistic Campus Life",
    image: "/images/campus/generated-footer-campus.jpg",
    imageAlt: "Hira Public School sunlit courtyard and smart classroom wing",
  },
];

export function PillStatementBand() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="about-ritual"
      aria-label="Hira Academic Stages and Campus Story"
      className="relative overflow-hidden bg-[#F8FAFF] py-16 sm:py-24"
    >
      {/* Subtle Left Architectural Accent Strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[30%] bg-gradient-to-r from-[#EAF3FF]/70 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column (KEWOL Board 1 "Products & Business" Left Column): Title, Chevron, Story Summary & Pill CTA */}
          <div className="lg:col-span-4">
            <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
              Our Story · Est. 2019
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#333542] sm:text-4xl">
              Hira&rsquo;s Academic Stages &amp; Campus Pillars
            </h2>
            <div className="mt-3 flex items-center gap-2 text-[#0011C4]">
              <ChevronUp className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              <span className="h-0.5 w-10 bg-[#0011C4]" />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#5B6073]">
              We partner with families across Dhantola and Islampur to deliver
              modern English-medium primary schooling rooted in moral character,
              digital classrooms, and transparent 2027 fees.
            </p>

            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 rounded-full bg-[#0011C4] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-[#000E9E]"
              >
                <span>View Campus Story</span>
                <ArrowRight className="h-4 w-4 text-[#FDD635]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column (KEWOL Board 1 Split Accordion with Circular Photo Cutouts) */}
          <div className="divide-y divide-[#D6E4F5] border-t border-b border-[#D6E4F5] bg-white/80 backdrop-blur-xs lg:col-span-8">
            {ACADEMIC_TRACKS.map((track, idx) => {
              const isOpen = idx === openIndex;
              return (
                <div
                  key={track.id}
                  data-kewol-card
                  className="transition-colors duration-200"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left hover:bg-[#F0F6FF]/60 sm:px-7"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-wordmark text-lg font-bold text-[#0011C4]">
                        {track.number}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#333542] sm:text-lg">
                          {track.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#5B6073]">
                          {track.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[#0011C4] bg-[#0011C4] text-white"
                          : "border-[#D6E4F5] bg-white text-[#0011C4]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-1 items-center gap-6 bg-[#F0F6FF]/50 px-5 pt-2 pb-6 sm:grid-cols-12 sm:px-7">
                      <div className="sm:col-span-8">
                        <span className="inline-block rounded-full bg-[#FFF8D6] px-3 py-1 text-[11px] font-bold text-[#333542]">
                          {track.badge}
                        </span>
                        <p className="mt-3 text-xs leading-relaxed text-[#333542] sm:text-sm">
                          {track.description}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-4">
                          <Link
                            href="/academics"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0011C4] hover:underline"
                          >
                            <span>Explore Curriculum</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          <Link
                            href="/admissions#enquiry-form"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#333542] hover:text-[#0011C4]"
                          >
                            <span>Enquire for 2027</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>

                      {/* Signature Theme Chamfered Photo Card */}
                      <div className="flex justify-center drop-shadow-md sm:col-span-4 sm:justify-end">
                        <div className="kewol-chamfer-tr relative aspect-[4/3] w-44 overflow-hidden rounded-tl-2xl rounded-bl-2xl border-2 border-[#D6E4F5] bg-[#EAF3FF] sm:w-48">
                          <SmoothImage
                            src={track.image}
                            alt={track.imageAlt}
                            fill
                            sizes="200px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
