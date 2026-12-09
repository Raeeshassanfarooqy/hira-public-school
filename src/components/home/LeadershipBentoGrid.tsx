import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Instagram, Quote } from "lucide-react";
import { LEADERSHIP_PROFILES, SCHOOL_INFO } from "@/data/school";

export function LeadershipBentoGrid() {
  const founder = LEADERSHIP_PROFILES.find((l) => l.id === "founder")!;
  const md = LEADERSHIP_PROFILES.find((l) => l.id === "managing-director")!;
  const principal = LEADERSHIP_PROFILES.find((l) => l.id === "principal")!;

  return (
    <section className="bg-[#F3F9FB] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#167B7B]/10 px-3 py-1 text-xs font-bold tracking-wider text-[#167B7B] uppercase">
            Leadership &amp; Trust
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#041B26] sm:text-4xl">
            The Visionaries Behind Student Success
          </h2>
          <p className="mt-2 text-sm text-[#486575]">
            Guided by experienced educators, community patrons, and transparent governance in Islampur.
          </p>
        </div>

        {/* 4-Column Asymmetric Grid (Matching Bottom-Right of Image 2) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Dark Community / Crest Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#041B26] p-6 text-white shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <Image
                  src="/images/logo-crest.png"
                  alt="Hira Public School Crest"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full bg-white p-0.5 object-contain"
                />
                <span className="rounded-full bg-[#B0D80B] px-2.5 py-0.5 text-[11px] font-bold text-[#041B26]">
                  Since 2019
                </span>
              </div>
              <p className="mt-6 font-wordmark text-5xl font-bold text-[#FFDD15]">
                {SCHOOL_INFO.instagram.followers}+
              </p>
              <p className="mt-1 text-xs font-semibold text-[#62EAF9]">
                Followers &amp; Families on Instagram
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <a
                href={SCHOOL_INFO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[#FFAA00]"
              >
                <Instagram className="h-4 w-4 text-[#FFAA00]" aria-hidden="true" />
                <span>{SCHOOL_INFO.instagram.handle}</span>
              </a>
            </div>
          </div>

          {/* Card 2: Light Quote Card — Founder */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#D7E6EC] bg-white p-6 shadow-xs">
            <div>
              <Quote className="h-6 w-6 text-[#FFAA00]" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium leading-relaxed text-[#0C2330]">
                &ldquo;{founder.quote}&rdquo;
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3 border-t border-[#D7E6EC] pt-4">
              <Image
                src={founder.image}
                alt={founder.imageAlt}
                width={42}
                height={42}
                className="h-10 w-10 rounded-full object-cover object-top"
              />
              <div>
                <p className="text-xs font-bold text-[#035B7B]">{founder.name}</p>
                <p className="text-[11px] text-[#486575]">Founder · General Secretary, IWA</p>
              </div>
            </div>
          </div>

          {/* Card 3: Full-Bleed Portrait Card — MD Advocate Rahuf Bukhari */}
          <Link
            href="/leadership"
            className="group relative min-h-[290px] overflow-hidden rounded-2xl bg-[#035B7B] shadow-md"
          >
            <Image
              src={md.image}
              alt={md.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041B26] via-[#041B26]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFAA00] px-2.5 py-0.5 text-[10px] font-bold text-[#041B26]">
                <Award className="h-3 w-3" aria-hidden="true" />
                Managing Director
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-white">
                {md.name}
              </h3>
              <p className="text-xs text-[#62EAF9]">Governance &amp; Legal Stewardship</p>
            </div>
          </Link>

          {/* Card 4: Light Quote Card — Principal */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#D7E6EC] bg-white p-6 shadow-xs">
            <div>
              <Quote className="h-6 w-6 text-[#167B7B]" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium leading-relaxed text-[#0C2330]">
                &ldquo;{principal.quote}&rdquo;
              </p>
            </div>
            <div className="mt-6 border-t border-[#D7E6EC] pt-4">
              <p className="text-xs font-bold text-[#035B7B]">{principal.name}</p>
              <Link
                href="/leadership"
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#167B7B] hover:text-[#035B7B]"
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
