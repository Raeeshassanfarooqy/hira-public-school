import Link from "next/link";
import {
  Apple,
  ArrowRight,
  BookOpen,
  MonitorPlay,
  ShieldCheck,
  Trophy,
  Wallet,
} from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";

const SIX_ICON_FEATURES = [
  {
    title: "Multi-Board Syllabus",
    desc: "CBSE, ICSE & WBBSE aligned English-medium foundation.",
    icon: BookOpen,
    featured: false,
  },
  {
    title: "Islamic Smart Classes",
    desc: "Interactive digital boards paired with daily Sunnah manners.",
    icon: MonitorPlay,
    featured: true,
  },
  {
    title: "Safe Walled Campus",
    desc: "Supervised courtyard & optional school transport routes.",
    icon: ShieldCheck,
    featured: false,
  },
  {
    title: "Hira Olympics & Karate",
    desc: "Annual sports meets, cricket & weekly martial arts.",
    icon: Trophy,
    featured: false,
  },
  {
    title: "Daily Fruit & Nutrition",
    desc: "Seasonal fruits and healthy snacks served on campus.",
    icon: Apple,
    featured: false,
  },
  {
    title: "Transparent 2027 Fees",
    desc: "Affordable monthly tuition starting from ₹600/month.",
    icon: Wallet,
    featured: false,
  },
];

export function PillStatementBand() {
  return (
    <section id="about-ritual" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Row: Clean Editorial Title + Short Right Caption (Reference Section 2 Layout) */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0011C4]">
              <span>Our Story</span>
              <span aria-hidden="true">·</span>
              <span>Est. 2019</span>
              <span aria-hidden="true">·</span>
              <span>Dhantola, Islampur</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#333542] [text-wrap:balance] sm:text-4xl">
              Who We Are and Why Parents Trust Hira
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-[#5B6073] sm:text-sm">
            We partner with families across Dhantola and Islampur to deliver modern
            English-medium primary schooling rooted in moral character.
          </p>
        </div>

        {/* Two-Photo Asymmetric Showcase (Reference "Who We Are" Visual Grid) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Tall Rounded Campus Courtyard & Craft Photo */}
          <div className="relative min-h-[300px] overflow-hidden rounded-2xl bg-[#F0F6FF] sm:min-h-[360px] lg:col-span-6">
            <SmoothImage
              src="/images/campus/campus-craft-courtyard.jpg"
              alt="Hira Public School students showcasing handmade crafts beside the March 2023 campus inauguration plaque"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#333542]/75 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-xs font-semibold text-white">
              <span>Hira Education Centre Wing · Inaugurated March 2023</span>
              <span className="font-wordmark text-base font-bold text-[#FDD635]">
                Pre-KG – Cl. 4
              </span>
            </div>
          </div>

          {/* Right: Landscape Smart Classroom Photo + Concise Highlight + Pill CTA */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-6">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#F0F6FF]">
              <SmoothImage
                src="/images/facilities/facility-smart-class.jpg"
                alt="Interactive smart classroom lesson at Hira Public School"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-2xl border border-[#D6E4F5] bg-[#F8FAFF] p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-[#333542] sm:text-base">
                From <span className="font-bold text-[#0011C4]">early phonics</span> to{" "}
                <span className="font-bold text-[#0011C4]">Class 4 mastery</span>, children
                learn in bright digital classrooms alongside{" "}
                <span className="font-bold text-[#0011C4]">daily Sunnah etiquette</span>,
                martial arts, and healthy campus nutrition.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#333542] py-2 pr-2 pl-5 text-xs font-bold text-white transition-colors hover:bg-[#0011C4]"
                >
                  <span>View Campus Story</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#333542]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 6-Card Icon Feature Grid (Reference 3x2 Icon Matrix with Center Highlight Card) */}
        <div className="mt-14">
          <div className="text-center">
            <p className="text-xs font-semibold text-[#0011C4]">
              6 Core Campus Advantages
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#333542] sm:text-3xl">
              Why Families Choose Hira Public School
            </h3>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SIX_ICON_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex flex-col items-center rounded-2xl p-6 text-center transition-transform duration-200 hover:-translate-y-0.5 ${
                    item.featured
                      ? "bg-[#0011C4] text-white shadow-lg"
                      : "border border-[#D6E4F5] bg-white text-[#333542] shadow-2xs"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full ${
                      item.featured
                        ? "bg-[#FDD635] text-[#333542]"
                        : "bg-[#F0F6FF] text-[#0011C4]"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h4
                    className={`mt-4 font-display text-base font-bold ${
                      item.featured ? "text-white" : "text-[#333542]"
                    }`}
                  >
                    {item.title}
                  </h4>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      item.featured ? "text-[#AAD2FF]" : "text-[#5B6073]"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
