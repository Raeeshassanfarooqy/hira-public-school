import { HeroSection } from "@/components/home/HeroSection";
import { CampusMarquee } from "@/components/home/CampusMarquee";
import { PillStatementBand } from "@/components/home/PillStatementBand";
import { SpotlightBento } from "@/components/home/SpotlightBento";
import { NoticesBuzzTabs } from "@/components/home/NoticesBuzzTabs";
import { FacilitiesInteractiveBand } from "@/components/home/FacilitiesInteractiveBand";
import { LeadershipBentoGrid } from "@/components/home/LeadershipBentoGrid";
import { TestimonialsMarqueeSection } from "@/components/home/TestimonialsMarqueeSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CampusMarquee />
      <PillStatementBand />
      <SpotlightBento />
      <NoticesBuzzTabs />
      <FacilitiesInteractiveBand />
      <LeadershipBentoGrid />
      <TestimonialsMarqueeSection />
    </>
  );
}
