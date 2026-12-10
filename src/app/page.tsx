import { HeroSection } from "@/components/home/HeroSection";
import { CampusMarquee } from "@/components/home/CampusMarquee";
import { PillStatementBand } from "@/components/home/PillStatementBand";
import { LeadershipBentoGrid } from "@/components/home/LeadershipBentoGrid";
import { NoticesBuzzTabs } from "@/components/home/NoticesBuzzTabs";
import { SpotlightBento } from "@/components/home/SpotlightBento";
import { TestimonialsMarqueeSection } from "@/components/home/TestimonialsMarqueeSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CampusMarquee />
      <PillStatementBand />
      <LeadershipBentoGrid />
      <NoticesBuzzTabs />
      <SpotlightBento />
      <TestimonialsMarqueeSection />
    </>
  );
}
