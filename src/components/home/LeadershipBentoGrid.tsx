import Link from "next/link";
import { ArrowRight, Award, Instagram, ShieldCheck } from "lucide-react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { LEADERSHIP_PROFILES, SCHOOL_INFO } from "@/data/school";

export function LeadershipBentoGrid() {
  const founder = LEADERSHIP_PROFILES.find((l) => l.id === "founder")!;
  const md = LEADERSHIP_PROFILES.find((l) => l.id === "managing-director")!;
  const principal = LEADERSHIP_PROFILES.find((l) => l.id === "principal")!;

  return (
    <section className="bg-[#F0F6FF] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold text-[#0011C4]">
              Leadership &amp; Institutional Governance
            </p>
            <AnimatedText
              as="h2"
              text="Guided by Visionary Educators"
              className="mt-1.5 font-display text-3xl font-bold text-[#333542] sm:text-4xl"
            />
          </div>
          <Link
            href="/leadership"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0011C4] hover:underline"
          >
            <span>View Full Governance &amp; SMC</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 4-Column Image-First Portrait & Community Grid (All Cards Populated with Visuals) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Founder Full-Bleed Portrait */}
          <Link
            href="/leadership"
            className="group relative min-h-[320px] overflow-hidden rounded-2xl bg-[#333542] shadow-md"
          >
            <SmoothImage
              src={founder.image}
              alt={founder.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/95 via-[#061539]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#FDD635]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Founder · Hira Public School</span>
              </div>
              <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-white">
                {founder.name}
              </h3>
              <p className="mt-0.5 text-[11px] text-[#AAD2FF]">
                General Secretary, Indian Welfare Association
              </p>
            </div>
          </Link>

          {/* Card 2: Managing Director Portrait Card */}
          <Link
            href="/leadership"
            className="group relative min-h-[320px] overflow-hidden rounded-2xl bg-[#333542] shadow-md"
          >
            <SmoothImage
              src={md.image}
              alt={md.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/95 via-[#061539]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#AAD2FF]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
                <span>Managing Director</span>
              </div>
              <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-white">
                {md.name}
              </h3>
              <p className="mt-0.5 text-[11px] text-[#AAD2FF]">
                Legal Counsel &amp; Governance Lead
              </p>
            </div>
          </Link>

          {/* Card 3: Principal Portrait Card */}
          <Link
            href="/leadership"
            className="group relative min-h-[320px] overflow-hidden rounded-2xl bg-[#333542] shadow-md"
          >
            <SmoothImage
              src={principal.image}
              alt={principal.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/95 via-[#061539]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#FDD635]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Principal · Academic Head</span>
              </div>
              <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-white">
                {principal.name}
              </h3>
              <p className="mt-0.5 text-[11px] text-[#AAD2FF]">
                Pre-KG to Class 4 Academic Leadership
              </p>
            </div>
          </Link>

          {/* Card 4: Campus Community & Crest Visual Card */}
          <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl bg-[#0011C4] p-6 text-white shadow-md">
            <div className="flex items-center justify-between">
              <SmoothImage
                src="/images/logo-crest.png"
                alt="Hira Public School Crest"
                width={48}
                height={48}
                wrapperClassName="h-12 w-12 rounded-full bg-white p-1 shadow-sm"
                className="h-full w-full object-contain"
              />
              <span className="text-xs font-bold text-[#FDD635]">Est. 2019</span>
            </div>

            <div className="my-4">
              <p className="font-wordmark text-5xl font-bold tabular-nums text-[#FDD635]">
                {SCHOOL_INFO.instagram.followers}+
              </p>
              <p className="mt-1 text-xs font-semibold text-white">
                Active Parents &amp; Community Followers
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#AAD2FF]">
                Follow daily classroom crafts, morning assemblies, and Hira Olympics highlights.
              </p>
            </div>

            <a
              href={SCHOOL_INFO.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between rounded-xl bg-white/15 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/25"
            >
              <span className="inline-flex items-center gap-2">
                <Instagram className="h-4 w-4 text-[#FDD635]" aria-hidden="true" />
                <span>{SCHOOL_INFO.instagram.handle}</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
