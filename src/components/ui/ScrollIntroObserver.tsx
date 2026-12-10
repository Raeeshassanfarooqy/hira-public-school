"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const CARD_SELECTOR = "#main-content [data-kewol-card]";

export function ScrollIntroObserver() {
  const pathname = usePathname();

  useEffect(() => {
    // Text is always immediately visible; only moderately-sized below-the-fold cards animate gently.
    document.documentElement.setAttribute("data-scroll-intro", "ready");

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cardNodes = Array.from(
      document.querySelectorAll<HTMLElement>(CARD_SELECTOR)
    );

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      cardNodes.forEach((node) => {
        node.setAttribute("data-intro-kind", "card");
        node.setAttribute("data-intro-visible", "true");
      });
      return;
    }

    const viewportH = window.innerHeight || 900;

    const revealCard = (target: HTMLElement, delayMs = 0) => {
      if (delayMs > 0) {
        target.style.transitionDelay = `${delayMs}ms`;
      } else {
        target.style.transitionDelay = "0ms";
      }
      target.setAttribute("data-intro-visible", "true");
    };

    const io = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            revealCard(target, Math.min(batchIndex * 40, 160));
            batchIndex += 1;
            io.unobserve(target);
          }
        }
      },
      { threshold: 0, rootMargin: "140px 0px 140px 0px" }
    );

    cardNodes.forEach((node) => {
      // Never hide marquee cards or tall tables/forms that exceed viewport height
      if (node.closest(".testimonial-marquee-track")) return;
      const rect = node.getBoundingClientRect();
      node.setAttribute("data-intro-kind", "card");

      if (rect.top < viewportH + 80 || rect.height > viewportH * 0.85) {
        revealCard(node, 0);
      } else {
        node.setAttribute("data-intro-visible", "false");
        io.observe(node);
      }
    });

    const revealVisibleOnScroll = () => {
      const vh = window.innerHeight || 900;
      cardNodes.forEach((node) => {
        if (node.getAttribute("data-intro-visible") === "true") return;
        const rect = node.getBoundingClientRect();
        if (rect.top < vh + 140) {
          revealCard(node, 0);
          io.unobserve(node);
        }
      });
    };

    window.addEventListener("scroll", revealVisibleOnScroll, { passive: true });

    // Safety timer: ensure no card ever remains hidden even on slow/unusual scroll containers
    const safetyTimer = window.setTimeout(() => {
      cardNodes.forEach((node) => {
        if (node.getAttribute("data-intro-visible") !== "true") {
          revealCard(node, 0);
          io.unobserve(node);
        }
      });
    }, 650);

    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", revealVisibleOnScroll);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
