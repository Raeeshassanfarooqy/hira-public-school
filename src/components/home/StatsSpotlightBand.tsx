"use client";

import { useEffect, useRef, useState } from "react";

interface SpotlightStat {
  id: string;
  start: number;
  target: number;
  suffix: string;
  formatComma?: boolean;
  label: string;
}

const SPOTLIGHT_STATS: SpotlightStat[] = [
  {
    id: "students-community",
    start: 0,
    target: 1493,
    suffix: "+",
    formatComma: true,
    label: "Students & Families",
  },
  {
    id: "since-year",
    start: 2000,
    target: 2019,
    suffix: "",
    formatComma: false,
    label: "Serving Since",
  },
  {
    id: "grade-levels",
    start: 0,
    target: 11,
    suffix: "",
    formatComma: false,
    label: "Classes (Pre-KG – Cl. 5)",
  },
  {
    id: "english-medium",
    start: 0,
    target: 100,
    suffix: "%",
    formatComma: false,
    label: "English-Medium Campus",
  },
];

const TILE_DELAYS = ["delay-0", "delay-75", "delay-150", "delay-200"] as const;

function formatStatNumber(value: number, formatComma?: boolean): string {
  if (formatComma) {
    return value.toLocaleString("en-US");
  }
  return String(value);
}

export function HeroStatsSpotlightCard() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isVisibleRef = useRef(false);
  const [counts, setCounts] = useState<number[]>(() =>
    SPOTLIGHT_STATS.map((s) => s.start)
  );
  const [progressRatio, setProgressRatio] = useState<number>(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let startDelayId = 0;

    const cancelTimers = () => {
      if (startDelayId) {
        window.clearTimeout(startDelayId);
        startDelayId = 0;
      }
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const runCountAnimation = () => {
      cancelTimers();
      setInView(true);

      if (prefersReduced) {
        setCounts(SPOTLIGHT_STATS.map((s) => s.target));
        setProgressRatio(1);
        return;
      }

      setCounts(SPOTLIGHT_STATS.map((s) => s.start));
      setProgressRatio(0);

      startDelayId = window.setTimeout(() => {
        const duration = 1400;
        const startTime = performance.now();

        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);

          setProgressRatio(eased);
          setCounts(
            SPOTLIGHT_STATS.map((stat) =>
              Math.round(stat.start + (stat.target - stat.start) * eased)
            )
          );

          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          }
        };

        rafId = window.requestAnimationFrame(step);
      }, 150);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !isVisibleRef.current) {
            isVisibleRef.current = true;
            runCountAnimation();
          } else if (!entry.isIntersecting && isVisibleRef.current) {
            isVisibleRef.current = false;
            cancelTimers();
            if (!prefersReduced) {
              setInView(false);
              setCounts(SPOTLIGHT_STATS.map((s) => s.start));
              setProgressRatio(0);
            }
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelTimers();
    };
  }, []);

  const isLoading = progressRatio > 0 && progressRatio < 1;

  return (
    <div className="lg:col-span-4 drop-shadow-[0_16px_30px_rgba(0,17,196,0.14)]">
      <div
        ref={cardRef}
        data-kewol-card
        aria-label="Hira Public School Highlights"
        className="kewol-chamfer-tr flex h-full flex-col justify-between rounded-tl-2xl rounded-bl-2xl border-2 border-[#AAD2FF] bg-[#F0F6FF] p-4 sm:p-5"
      >
        <div className="grid h-full grid-cols-2 gap-3">
          {SPOTLIGHT_STATS.map((stat, index) => (
            <div
              key={stat.id}
              className={`kewol-chamfer-tr relative flex flex-col justify-between overflow-hidden rounded-tl-xl rounded-bl-xl border border-[#D6E4F5] bg-white px-3.5 py-4 shadow-[0_1px_2px_rgba(11,17,30,0.03)] transition-[transform,opacity,border-color] duration-700 ease-out hover:border-[#0011C4] sm:px-4 ${
                TILE_DELAYS[index] ?? "delay-0"
              } ${inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              {/* Live Synchronized Loading Bar Along Top Edge */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[#EAF3FF]"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#0011C4] to-[#FDD635] transition-none"
                  style={{ width: `${Math.round(progressRatio * 100)}%` }}
                />
              </div>

              <p
                className={`font-[family-name:var(--font-editorial),Georgia,serif] text-2xl font-medium leading-none tracking-tight tabular-nums text-[#0B111E] transition-opacity sm:text-[2.15rem] ${
                  isLoading ? "opacity-90" : "opacity-100"
                }`}
              >
                {formatStatNumber(counts[index], stat.formatComma)}
                {stat.suffix && (
                  <span className="text-[#0011C4]">{stat.suffix}</span>
                )}
              </p>

              <p className="mt-4 text-[11px] font-medium leading-snug text-[#6B7280] sm:mt-5 sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
