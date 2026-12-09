import Link from "next/link";
import { ArrowRight, Award, Instagram } from "lucide-react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { LEADERSHIP_PROFILES, SCHOOL_INFO } from "@/data/school";

export function LeadershipBentoGrid() {
  const founder = LEADERSHIP_PROFILES.find((l) => l.id === "founder")!;
  const md = LEADERSHIP_PROFILES.find((l) => l.id === "managing-director")!;
  const principal = LEADERSHIP_PROFILES.find((l) => l.id === "principal")!;

  return (
    <section className="bg-[#F0F6FF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#0011C4]/10 px-3 py-1 text-xs font-bold tracking-wider text-[#0011C4] uppercase">
            Leadership &amp; Trust
          </span>
          <AnimatedText
            as="h2"
            text="Meet Hira School Leaders"
            className="mt-3 font-display text-3xl font-bold text-[#333542] sm:text-4xl"
          />
          <p className="mt-2 text-sm text-[#5B6073]">
            Founder, Managing Director, and Principal guiding Dhantola&rsquo;s young learners.
          </p>
        </div>

        {/* 4-Column Asymmetric Grid (Zero Free Cells) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Dark Charcoal Community / Crest Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#333542] p-6 text-white shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <SmoothImage
                  src="/images/logo-crest.png"
                  alt="Hira Public School Crest"
                  width={44}
                  height={44}
                  wrapperClassName="h-11 w-11 rounded-full bg-white p-0.5"
                  className="h-full w-full object-contain"
                />
                <span className="rounded-full bg-[#FDD635] px-2.5 py-0.5 text-[11px] font-bold text-[#333542]">
                  Since 2019
                </span>
              </div>
              <p className="mt-6 font-wordmark text-5xl font-bold text-[#FDD635]">
                {SCHOOL_INFO.instagram.followers}+
              </p>
              <p className="mt-1 text-xs font-semibold text-[#AAD2FF]">
                Followers &amp; Families on Instagram
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <a
                href={SCHOOL_INFO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[#FDD635]"
              >
                <Instagram className="h-4 w-4 text-[#FDD635]" aria-hidden="true" />
                <span>{SCHOOL_INFO.instagram.handle}</span>
              </a>
            </div>
          </div>

          {/* Card 2: Managing Director (Advocate Rahuf Bukhari) */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#D6E4F5] bg-white p-6 shadow-xs">
            <div>
              <span className="inline-block rounded-full bg-[#AAD2FF]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#0011C4] uppercase">
                Managing Director
              </span>
              <p className="mt-3 text-sm font-medium leading-relaxed text-[#333542]">
                {md.summary}
              </p>
            </div>
            <div className="mt-6 border-t border-[#D6E4F5] pt-4">
              <p className="text-xs font-bold text-[#0011C4]">{md.name}</p>
              <p className="text-[11px] text-[#5B6073]">Managing Director · Hira Public School</p>
            </div>
          </div>

          {/* Card 3: Full-Bleed Portrait Card — Founder Dr. Muhammed Farooq Naeemi Al Bukhari */}
          <Link
            href="/leadership"
            className="group relative min-h-[290px] overflow-hidden rounded-2xl bg-[#333542] shadow-md"
          >
            <SmoothImage
              src={founder.image}
              alt={founder.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#333542] via-[#333542]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FDD635] px-2.5 py-0.5 text-[10px] font-bold text-[#333542]">
                <Award className="h-3 w-3" aria-hidden="true" />
                Founder · Hira Public School
              </span>
              <h3 className="mt-2 font-display text-base font-bold leading-snug text-white">
                {founder.name}
              </h3>
              <p className="text-[11px] text-[#AAD2FF]">
                General Secretary, Indian Welfare Association (IWA)
              </p>
            </div>
          </Link>

          {/* Card 4: Principal */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#D6E4F5] bg-white p-6 shadow-xs">
            <div>
              <span className="inline-block rounded-full bg-[#FFF8D6] px-2.5 py-0.5 text-[11px] font-bold text-[#333542] uppercase">
                Principal
              </span>
              <p className="mt-3 text-sm font-medium leading-relaxed text-[#333542]">
                {principal.summary}
              </p>
            </div>
            <div className="mt-6 border-t border-[#D6E4F5] pt-4">
              <p className="text-xs font-bold text-[#0011C4]">{principal.name}</p>
              <Link
                href="/leadership"
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#0011C4] hover:underline"
              >
                <span>Read All Leadership Messages</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
