"use client";

import { useEffect, useRef, useState } from "react";
import { KEY_COUNTERS } from "@/data/school";

export function AnimatedCounters() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(KEY_COUNTERS.map((s) => [s.id, s.value]))
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setHasAnimated(true);

        const duration = 900;
        const start = performance.now();

        function tick(now: number) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const next: Record<string, number> = {};
          for (const item of KEY_COUNTERS) {
            next[item.id] = Math.round(item.value * eased);
          }
          setCounts(next);
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} aria-label="School Highlights Summary" className="bg-navy py-10 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_COUNTERS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-lg border border-white/10 bg-white/5 px-5 py-5"
            >
              <dd className="font-display text-2xl font-bold text-gold sm:text-3xl">
                {stat.displayText
                  ? stat.displayText
                  : `${(counts[stat.id] ?? stat.value).toLocaleString("en-IN")}${stat.suffix}`}
              </dd>
              <dt className="mt-1 text-sm font-semibold text-white">{stat.label}</dt>
              <p className="mt-0.5 text-xs text-slate-300">{stat.sublabel}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
