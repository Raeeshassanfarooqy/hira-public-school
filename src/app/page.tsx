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
      <section className="bg-[#035B7B] py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#B0D80B] px-3 py-1 text-xs font-bold text-[#041B26] uppercase">
              Limited Seats · Pre-KG to Class 4
            </span>
            <AnimatedText
              as="h2"
              text="Begin Your Child's Journey at Hira Public School"
              className="mt-3 font-display text-3xl font-bold sm:text-4xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-[#62EAF9]/90 sm:text-base">
              Explore class-wise admission guidelines, review the full 2027 Fee
              Structure, or submit an online enquiry for our Dhantola campus.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admissions#enquiry-form"
              className="btn-sweep btn-sweep-gold inline-flex items-center gap-2 rounded-md bg-[#FFAA00] px-6 py-3.5 text-sm font-bold text-[#041B26] shadow-sm"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#62EAF9]/40 bg-[#041B26]/50 px-5 py-3.5 text-sm font-bold text-white hover:bg-[#041B26]"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
