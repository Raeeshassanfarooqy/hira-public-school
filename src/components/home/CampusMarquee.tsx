const MARQUEE_ITEMS = [
  "ENGLISH MEDIUM",
  "PRE-KG TO CLASS 5 (5TH STD)",
  "CBSE · ICSE · WBBSE ALIGNED",
  "ISLAMIC SMART CLASSES",
  "HIRA OLYMPICS SPORTS MEET",
  "MARTIAL ARTS & MORNING ASSEMBLY",
  "SEASONAL FRUITS & HEALTHY SNACKS",
  "DHANTOLA · ISLAMPUR · WEST BENGAL",
];

export function CampusMarquee() {
  return (
    <div
      aria-label="School highlights ticker"
      className="group overflow-hidden border-y border-[#AAD2FF]/30 bg-[#0011C4] py-3.5 text-xs font-bold tracking-widest text-white uppercase"
    >
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap group-hover:[animation-play-state:paused]">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className="h-2 w-2 rounded-full bg-[#FDD635]" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
