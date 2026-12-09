import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export function PageBanner({ eyebrow, title, subtitle, breadcrumb }: PageBannerProps) {
  return (
    <section className="border-b-4 border-[#FDD635] bg-gradient-to-r from-[#333542] via-[#262C63] to-[#0011C4] py-12 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-slate-300">
          <Link href="/" className="hover:text-[#FDD635]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="font-semibold text-[#AAD2FF]">{breadcrumb}</span>
        </nav>
        <p className="text-xs font-bold tracking-widest text-[#FDD635] uppercase">{eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-100/90 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
