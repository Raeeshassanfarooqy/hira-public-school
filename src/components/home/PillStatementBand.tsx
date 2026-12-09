import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";

const PILL_TAGS = [
  { label: "English Medium", bg: "bg-[#AAD2FF]/45 text-[#333542]" },
  { label: "Islamic Smart", bg: "bg-[#FDD635]/45 text-[#333542]" },
  { label: "Martial Arts", bg: "bg-[#333542]/10 text-[#333542]" },
  { label: "Hira Olympics", bg: "bg-[#0011C4]/10 text-[#0011C4]" },
];

export function PillStatementBand() {
  return (
    <section id="about-ritual" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Statement (Image 1 Bottom-Left Style) */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F0F6FF] px-3 py-1 text-[11px] font-bold tracking-wider text-[#0011C4] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#FDD635]" />
              <span>Hira Public · About Us</span>
            </span>

            <h2 className="mt-4 font-wordmark text-4xl leading-[0.95] font-extrabold text-[#333542] uppercase sm:text-5xl">
              LEARNING IS NOT{" "}
              <span
                style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
                className="block text-[0.95em] font-semibold italic normal-case text-[#0011C4]"
              >
                a Routine
              </span>
              IT&rsquo;S A PATHWAY
            </h2>
          </div>

          {/* Center Stacked Pill Tags */}
          <div className="flex flex-wrap gap-2.5 lg:col-span-3 lg:flex-col lg:items-start">
            {PILL_TAGS.map((tag) => (
              <span
                key={tag.label}
                className={`inline-block rounded-full px-4 py-1.5 text-xs font-bold ${tag.bg}`}
              >
                {tag.label}
              </span>
            ))}
          </div>

          {/* Right Narrative + Inline Pill Capsules */}
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#5B6073] sm:text-base">
              In Dhantola, Islampur, Hira Public School blends{" "}
              <span className="mx-1 inline-flex h-6 w-12 align-middle overflow-hidden rounded-full border border-[#AAD2FF]">
                <SmoothImage
                  src="/images/facilities/facility-smart-class.jpg"
                  alt="Smart classrooms"
                  width={48}
                  height={24}
                  className="h-full w-full object-cover"
                />
              </span>{" "}
              CBSE, ICSE &amp; WBBSE-aligned foundations with{" "}
              <span className="mx-1 inline-flex h-6 w-12 align-middle overflow-hidden rounded-full border border-[#FDD635]">
                <SmoothImage
                  src="/images/campus/students-art-activity.jpg"
                  alt="Creative student activities"
                  width={48}
                  height={24}
                  className="h-full w-full object-cover"
                />
              </span>{" "}
              Islamic Smart Classes, martial arts, and seasonal nutrition care.
            </p>
            <Link
              href="/about"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0011C4] hover:underline"
            >
              <span>Read Our School Story</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
