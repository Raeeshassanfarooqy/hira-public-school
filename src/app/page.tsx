import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { CampusMarquee } from "@/components/home/CampusMarquee";
import { PillStatementBand } from "@/components/home/PillStatementBand";
import { SpotlightBento } from "@/components/home/SpotlightBento";
import { FourPillarsShowcase } from "@/components/home/FourPillarsShowcase";
import { FacilitiesInteractiveBand } from "@/components/home/FacilitiesInteractiveBand";
import { LeadershipBentoGrid } from "@/components/home/LeadershipBentoGrid";
import { NoticesBuzzTabs } from "@/components/home/NoticesBuzzTabs";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AnimatedText } from "@/components/ui/AnimatedText";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CampusMarquee />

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
      <section className="bg-[#0011C4] py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#FDD635] px-3 py-1 text-xs font-bold text-[#333542] uppercase">
              Limited Seats · Pre-KG to Class 4
            </span>
            <AnimatedText
              as="h2"
              text="2027 admissions are open at Hira Public School"
              className="mt-3 font-display text-3xl font-bold sm:text-4xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-[#AAD2FF]/90 sm:text-base">
              Choose a class to check age eligibility and 2027 fees, then send an enquiry.

            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admissions#enquiry-form"
              className="btn-sweep btn-sweep-gold inline-flex items-center gap-2 rounded-md bg-[#FDD635] px-6 py-3.5 text-sm font-bold text-[#333542] shadow-sm"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#AAD2FF]/40 bg-[#333542]/50 px-5 py-3.5 text-sm font-bold text-white hover:bg-[#333542]"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
