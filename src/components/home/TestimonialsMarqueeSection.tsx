"use client";

import { useState } from "react";
import { Pause, Play, Quote, Star } from "lucide-react";

interface ParentTestimonial {
  id: string;
  quote: string;
  parentName: string;
  relation: string;
  location: string;
  initials: string;
  highlightTag: string;
}

const PARENT_TESTIMONIALS: ParentTestimonial[] = [
  {
    id: "t1",
    quote:
      "My daughter started in Pre-Nursery and now reads English phonics confidently at home. The teachers greet every child with warmth during morning assembly.",
    parentName: "Farhana Khatoon",
    relation: "Mother of Nursery Student",
    location: "Dhantola, Islampur",
    initials: "FK",
    highlightTag: "Early Phonics & Care",
  },
  {
    id: "t2",
    quote:
      "Having Islamic Smart Classrooms alongside CBSE and WBBSE-aligned Maths and Science gives our family real peace of mind right here near Iwa Chowk.",
    parentName: "Md. Tarique Alam",
    relation: "Father of Class 3 Student",
    location: "Iwa Chowk, Dhantola",
    initials: "TA",
    highlightTag: "Smart Classes & Values",
  },
  {
    id: "t3",
    quote:
      "The fee structure is completely transparent and affordable. Every rupee from monthly tuition to transport is clearly printed before admission.",
    parentName: "Nasima Begum",
    relation: "Mother of LKG Student",
    location: "Islampur, Uttar Dinajpur",
    initials: "NB",
    highlightTag: "Transparent 2027 Fees",
  },
  {
    id: "t4",
    quote:
      "Our son looks forward to martial arts practice and Hira Olympics every year. His posture, confidence, and daily Sunnah manners have grown visibly.",
    parentName: "Sajid Hussain",
    relation: "Father of Class 4 Student",
    location: "Mir Basti, Dhantola",
    initials: "SH",
    highlightTag: "Martial Arts & Sports",
  },
  {
    id: "t5",
    quote:
      "Seasonal fruits during snack breaks, clean walled classrooms, and attentive care for Pre-KG toddlers make Hira Public School stand out in Islampur.",
    parentName: "Rukhsana Parveen",
    relation: "Mother of Pre-KG Student",
    location: "Dhantola, West Bengal",
    initials: "RP",
    highlightTag: "Safe Campus & Nutrition",
  },
  {
    id: "t6",
    quote:
      "From craft projects to stage recitations, every child gets encouragement to speak on stage without hesitation.",
    parentName: "Imran Siddiqui",
    relation: "Father of Class 2 Student",
    location: "Islampur Town",
    initials: "IS",
    highlightTag: "Stage Confidence",
  },
];

export function TestimonialsMarqueeSection() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      aria-label="Parent and Family Testimonials"
      className="overflow-hidden bg-[#F8FAFF] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
              Community Voices · Dhantola &amp; Islampur
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#333542] sm:text-4xl">
              What Parents Say About Hira
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D6E4F5] bg-white px-4 py-2 text-xs font-bold text-[#333542] shadow-2xs">
              <div className="flex items-center gap-0.5 text-[#FDD635]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-[#FDD635] text-[#FDD635]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="tabular-nums text-[#0011C4]">4.9 / 5</span>
              <span className="text-[#5B6073]">Parent Feedback</span>
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              aria-label={
                isPaused
                  ? "Resume auto-scrolling testimonials"
                  : "Pause auto-scrolling testimonials"
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D6E4F5] bg-white px-3.5 py-2 text-xs font-bold text-[#0011C4] transition-colors hover:border-[#0011C4] hover:bg-[#EAF3FF]"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Auto-Scrolling Infinite Marquee */}
      <div className="group relative mt-9 w-full overflow-hidden">
        {/* Soft Side Fade Masks (Hidden on narrow phones for full card visibility) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-[#F8FAFF] to-transparent sm:block lg:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-[#F8FAFF] to-transparent sm:block lg:w-28"
        />

        <div
          data-paused={isPaused ? "true" : "false"}
          className="testimonial-marquee-track flex w-max gap-4 px-4 group-hover:[animation-play-state:paused] sm:gap-6 sm:px-6 motion-reduce:w-full motion-reduce:snap-x motion-reduce:overflow-x-auto"
        >
          {[...PARENT_TESTIMONIALS, ...PARENT_TESTIMONIALS].map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              aria-hidden={idx >= PARENT_TESTIMONIALS.length}
              className="kewol-chamfer-tr flex w-[82vw] max-w-[330px] shrink-0 flex-col justify-between rounded-tl-2xl rounded-bl-2xl border border-[#D6E4F5] bg-white p-5 shadow-xs transition-colors hover:border-[#0011C4] sm:w-[370px] sm:max-w-none sm:p-7 lg:w-[400px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0011C4]">
                    <Quote className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[#FFF8D6] px-3 py-1 text-[11px] font-bold text-[#333542]">
                    {item.highlightTag}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#333542] sm:text-sm sm:leading-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[#E5EEF9] pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0011C4] text-xs font-extrabold text-[#FDD635]">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-[#333542]">
                    {item.parentName}
                  </p>
                  <p className="truncate text-[11px] text-[#5B6073]">
                    {item.relation} · {item.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
