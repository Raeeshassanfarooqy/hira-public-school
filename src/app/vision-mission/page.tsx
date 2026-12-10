import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronUp } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { CORE_VALUES } from "@/data/school";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Vision & Mission",
  description:
    "Explore Hira Public School's Vision, Mission pillars, and 5 Core Values guiding English-medium Pre-KG to Class 5 (5th Standard) and moral education in Islampur, West Bengal.",
  path: "/vision-mission",
});

const VISION_CARDS = [
  {
    tag: "01 · Institutional Vision",
    title: "English-Medium Mastery Rooted in Moral Character",
    desc: "Hira Public School provides structured English-medium education from Pre-KG through Class 5 (5th Standard) in Dhantola, pairing strong academic literacy with Islamic Studies and daily Sunnah manners.",
    image: "/images/campus/campus-hero.jpg",
    imageAlt: "Hira Public School campus building and sunlit courtyard",
    ctaLabel: "Explore Academics",
    ctaHref: "/academics",
  },
  {
    tag: "02 · Educational Mission",
    title: "Interactive Smart Classrooms & Holistic Daily Care",
    desc: "We combine CBSE, ICSE, and WBBSE aligned instruction on digital smart boards with martial arts, Hira Olympics athletics, creative craft workshops, and daily seasonal fruit nutrition.",
    image: "/images/facilities/facility-smart-class.jpg",
    imageAlt: "Interactive smart classroom at Hira Public School",
    ctaLabel: "Take 2027 Admission",
    ctaHref: "/admissions#enquiry-form",
  },
  {
    tag: "03 · Community Commitment",
    title: "Accessible Tuition & Transparent Family Partnership",
    desc: "With monthly tuition starting at ₹600/month and open parent communication in Dhantola, we ensure every child receives attentive mentorship in a safe, walled campus.",
    image: "/images/campus/campus-craft-courtyard.jpg",
    imageAlt: "Students and teachers in the Hira Public School courtyard",
    ctaLabel: "View 2027 Fee Chart",
    ctaHref: "/admissions#fee-structure",
  },
];

export default function VisionMissionPage() {
  return (
    <>
      <PageBanner
        eyebrow="Purpose & Principles · Hira Ethos"
        title="Practicing Educational Responsibility Every Day"
        subtitle="Hira Public School teaches English-medium classes from Pre-KG through Class 5 (5th Standard) alongside Islamic Studies, Sunnah etiquette, and physical wellness."
        breadcrumb="Vision & Mission"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* KEWOL Board 8 Layout: Alternating Text + Chamfered Photo Blocks with Pill CTA */}
          <div className="space-y-12">
            {VISION_CARDS.map((block, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <div
                  key={block.title}
                  data-kewol-card
                  className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#D6E4F5] bg-[#F8FAFF] p-6 shadow-xs sm:p-10 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
                      {block.tag}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-extrabold text-[#333542] sm:text-3xl">
                      {block.title}
                    </h2>
                    <div className="mt-2.5 flex items-center gap-2 text-[#0011C4]">
                      <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                      <span className="h-0.5 w-8 bg-[#0011C4]" />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#5B6073] sm:text-base">
                      {block.desc}
                    </p>
                    <div className="mt-6">
                      <Link
                        href={block.ctaHref}
                        className="inline-flex items-center gap-2.5 rounded-full bg-[#0011C4] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-xs hover:bg-[#000E9E]"
                      >
                        <span>{block.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="kewol-chamfer-br relative aspect-[16/10] overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl bg-[#061539] shadow-md">
                      <SmoothImage
                        src={block.image}
                        alt={block.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 5 Core Institutional Values with Vertical Accent Hairlines */}
          <div className="mt-16">
            <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
              Five Institutional Values
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#333542] sm:text-3xl">
              The School&rsquo;s Core Values
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.number}
                  data-kewol-card
                  className="border-l-2 border-[#0011C4] bg-[#F8FAFF] p-5 shadow-2xs"
                >
                  <span className="font-wordmark text-3xl font-extrabold text-[#0011C4]">
                    {val.number}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#333542]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B6073]">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
