import Link from "next/link";
import { ArrowRight, FileDown } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { PillStatementBand } from "@/components/home/PillStatementBand";
import { SpotlightBento } from "@/components/home/SpotlightBento";
import { FourPillarsShowcase } from "@/components/home/FourPillarsShowcase";
import { FacilitiesInteractiveBand } from "@/components/home/FacilitiesInteractiveBand";
import { LeadershipBentoGrid } from "@/components/home/LeadershipBentoGrid";
import { NoticesBuzzTabs } from "@/components/home/NoticesBuzzTabs";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SCHOOL_INFO } from "@/data/school";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <RevealOnScroll>
        <PillStatementBand />
      </RevealOnScroll>

      <RevealOnScroll>
        <SpotlightBento />
      </RevealOnScroll>

      <RevealOnScroll>
        <FourPillarsShowcase />
      </RevealOnScroll>

      <RevealOnScroll>
        <FacilitiesInteractiveBand />
      </RevealOnScroll>

      <RevealOnScroll>
        <LeadershipBentoGrid />
      </RevealOnScroll>

      <RevealOnScroll>
        <NoticesBuzzTabs />
      </RevealOnScroll>

      {/* Final Conversion CTA Band */}
      <section className="bg-[#035B7B] py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#B0D80B] px-3 py-1 text-xs font-bold text-[#041B26] uppercase">
              Limited Seats · Pre-KG to Class 4
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Begin Your Child&rsquo;s Journey at Hira Public School
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#62EAF9]/90 sm:text-base">
              Submit an online admission enquiry, schedule a campus visit in Dhantola,
              or download our official 2027 Fee Structure and Prospectus.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admissions#enquiry-form"
              className="btn-sweep btn-sweep-gold inline-flex items-center gap-2 rounded-full bg-[#FFAA00] px-6 py-3.5 text-sm font-bold text-[#041B26] shadow-sm"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SCHOOL_INFO.documents.feeStructure}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#62EAF9]/40 bg-[#041B26]/50 px-5 py-3.5 text-sm font-bold text-white hover:bg-[#041B26]"
            >
              <FileDown className="h-4 w-4 text-[#FFDD15]" aria-hidden="true" />
              <span>2027 Fee Structure PDF</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
