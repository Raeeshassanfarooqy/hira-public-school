import Link from "next/link";
import { ChevronUp } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export function PageBanner({ eyebrow, title, subtitle, breadcrumb }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#D6E4F5] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
      {/* KEWOL Signature Left Vertical Baby-Blue Architectural Tint Block */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[44%] max-w-md bg-gradient-to-b from-[#EAF3FF] via-[#F0F6FF]/80 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="kewol-open-1 max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-[#0011C4] uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#333542] [text-wrap:balance] sm:text-4xl lg:text-[2.75rem]">
              {title}
            </h1>
            <ChevronUp
              className="mt-2 h-5 w-5 text-[#0011C4]"
              aria-hidden="true"
            />
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6073] sm:text-base">
              {subtitle}
            </p>
          </div>

          {/* Right Breadcrumb (KEWOL Top-Right Breadcrumb Placement) */}
          <nav
            aria-label="Breadcrumb"
            className="kewol-open-2 flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#5B6073]"
          >
            <Link href="/" className="hover:text-[#0011C4]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#0011C4]">{breadcrumb}</span>
          </nav>
        </div>
      </div>
    </section>
  );
}
