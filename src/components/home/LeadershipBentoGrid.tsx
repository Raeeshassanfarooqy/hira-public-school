import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { LEADERSHIP_PROFILES } from "@/data/school";

export function LeadershipBentoGrid() {
  const founder = LEADERSHIP_PROFILES.find((l) => l.id === "founder")!;
  const md = LEADERSHIP_PROFILES.find((l) => l.id === "managing-director")!;
  const principal = LEADERSHIP_PROFILES.find((l) => l.id === "principal")!;

  return (
    <section
      aria-label="Hira Public School Faculty and Leadership"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT COLUMN: Editorial Headline Card + Dual Faculty Portrait Cards */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            {/* Top-Left Editorial Headline Block */}
            <div
              data-kewol-card
              className="flex flex-1 flex-col justify-between rounded-[1.5rem] bg-[#EDF3FB] p-7 sm:p-10"
            >
              <div>
                <h2 className="font-display text-3xl font-black tracking-tight text-[#0B111E] uppercase leading-[1.03] sm:text-[2.6rem] lg:text-[2.9rem]">
                  <span className="flex items-center gap-4">
                    <span>GUIDED</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 140 16"
                      fill="none"
                      className="h-4 w-24 shrink-0 text-[#0011C4] sm:w-32"
                    >
                      <line
                        x1="0"
                        y1="8"
                        x2="136"
                        y2="8"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      />
                      <path
                        d="M129 2L136.5 8L129 14"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="block">BY MENTORS</span>
                  <span className="block">WHO CARE</span>
                </h2>
              </div>

              <p className="mt-10 max-w-md text-xs leading-relaxed text-[#4B5565] sm:mt-16 sm:text-sm">
                Our founder, managing director, and dedicated educators build
                personal relationships with every family in Dhantola, guiding
                Pre-KG to Class 4 learners with smart classes and daily moral care.
              </p>
            </div>

            {/* Bottom-Left 2-Column Tall Faculty Portrait Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Link
                href="/leadership"
                data-kewol-card
                className="group relative aspect-[3/4] min-h-[280px] overflow-hidden rounded-[1.5rem] bg-[#D6E4F5] sm:min-h-[350px]"
              >
                <SmoothImage
                  src={md.image}
                  alt={md.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/85 via-[#061539]/15 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 z-10">
                  <p className="text-[11px] font-medium text-[#AAD2FF]">
                    {md.name}
                  </p>
                  <p className="font-display text-sm font-extrabold tracking-tight text-white uppercase sm:text-base">
                    #MANAGING DIRECTOR
                  </p>
                </div>
              </Link>

              <Link
                href="/leadership"
                data-kewol-card
                className="group relative aspect-[3/4] min-h-[280px] overflow-hidden rounded-[1.5rem] border border-[#D6E4F5] bg-[#E8EFF8] sm:min-h-[350px]"
              >
                {principal.image ? (
                  <>
                    <SmoothImage
                      src={principal.image}
                      alt={principal.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/85 via-[#061539]/15 to-transparent" />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-b from-[#EDF3FB] via-[#E2ECF8] to-[#061539]/80" />
                )}
                <div className="absolute inset-x-4 bottom-4 z-10">
                  <p className="text-[11px] font-medium text-[#FDD635]">
                    {principal.name}
                  </p>
                  <p className="font-display text-sm font-extrabold tracking-tight text-white uppercase sm:text-base">
                    #ACADEMIC HEAD
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Tall Full-Bleed Founder Feature Portrait Card */}
          <div
            data-kewol-card
            className="group relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-[#061539] p-5 sm:min-h-[580px] sm:p-7 lg:col-span-6 lg:min-h-[660px]"
          >
            <div className="absolute inset-0">
              <SmoothImage
                src={founder.image}
                alt={founder.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/95 via-[#061539]/35 to-[#061539]/25" />

            {/* Top-Left Subtle Founder Role Pill */}
            <div className="relative z-10">
              <span className="inline-block rounded-full border border-white/25 bg-[#061539]/60 px-3.5 py-1.5 text-[11px] font-semibold text-[#FDD635] backdrop-blur-md">
                Founder · Hira Public School
              </span>
            </div>

            {/* Bottom Founder Short Description + Single Learn More Button to Leadership & Governance */}
            <div className="relative z-10 max-w-lg">
              <h3 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {founder.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#E2ECFF] sm:text-sm">
                Founder of Hira Public School (Est. 2019), General Secretary of
                the Indian Welfare Association (IWA), scholar, and author
                guiding accessible English-medium education rooted in moral
                character across Dhantola and Islampur.
              </p>

              <div className="mt-5">
                <Link
                  href="/leadership"
                  className="inline-flex items-center justify-between gap-5 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-[11px] font-extrabold tracking-wider text-[#0B111E] uppercase shadow-lg transition-colors hover:bg-[#FDD635]"
                >
                  <span>Learn More</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0011C4] text-white">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
