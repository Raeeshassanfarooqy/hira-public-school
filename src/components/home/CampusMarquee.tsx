const MARQUEE_ITEMS = [
  "ENGLISH MEDIUM",
  "PRE-KG TO CLASS 4",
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
      className="group overflow-hidden border-y border-[#035B7B]/15 bg-[#041B26] py-3.5 text-xs font-bold tracking-widest text-[#62EAF9] uppercase"
    >
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap group-hover:[animation-play-state:paused]">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFAA00]" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
