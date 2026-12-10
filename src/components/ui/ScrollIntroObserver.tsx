"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const TEXT_SELECTOR =
  "#main-content h1, #main-content h2, #main-content h3, #main-content h4, #main-content p, #main-content li, #main-content blockquote, #main-content dt, #main-content dd";

const CARD_SELECTOR =
  "#main-content article, #main-content [data-kewol-card]";

export function ScrollIntroObserver() {
  const pathname = usePathname();

  useEffect(() => {
    let io: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;

    // Wait until after React hydration completes before attaching attributes
    const timerId = window.setTimeout(() => {
      document.documentElement.setAttribute("data-scroll-intro", "ready");

      io = new IntersectionObserver(
        (entries) => {
          let batchIndex = 0;
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              const stagger = Math.min(batchIndex * 45, 240);
              target.style.transitionDelay = `${stagger}ms`;
              target.setAttribute("data-intro-visible", "true");
              batchIndex += 1;
              io?.unobserve(target);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
      );

      function registerElements() {
        if (!io) return;
        const textNodes = document.querySelectorAll<HTMLElement>(TEXT_SELECTOR);
        textNodes.forEach((node) => {
          if (node.hasAttribute("data-intro-kind")) return;
          node.setAttribute("data-intro-kind", "text");
          io?.observe(node);
        });

        const cardNodes = document.querySelectorAll<HTMLElement>(CARD_SELECTOR);
        cardNodes.forEach((node) => {
          if (node.hasAttribute("data-intro-kind")) return;
          node.setAttribute("data-intro-kind", "card");
          io?.observe(node);
        });
      }

      registerElements();

      const mainEl = document.getElementById("main-content");
      if (mainEl) {
        mo = new MutationObserver(() => {
          registerElements();
        });
        mo.observe(mainEl, { childList: true, subtree: true });
      }
    }, 60);

    return () => {
      window.clearTimeout(timerId);
      io?.disconnect();
      mo?.disconnect();
    };
  }, [pathname]);

  return null;
}
