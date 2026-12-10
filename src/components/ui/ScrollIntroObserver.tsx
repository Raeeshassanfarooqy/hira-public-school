"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const TEXT_SELECTOR =
  "#main-content h1, #main-content h2, #main-content h3, #main-content h4, #main-content p, #main-content li, #main-content blockquote";

export function ScrollIntroObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.setAttribute("data-scroll-intro", "ready");

    const io = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            const stagger = Math.min(batchIndex * 45, 220);
            target.style.transitionDelay = `${stagger}ms`;
            target.setAttribute("data-intro-visible", "true");
            batchIndex += 1;
            io.unobserve(target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    function registerElements() {
      const nodes = document.querySelectorAll<HTMLElement>(TEXT_SELECTOR);
      nodes.forEach((node) => {
        if (node.hasAttribute("data-intro-bound")) return;
        node.setAttribute("data-intro-bound", "true");
        node.classList.add("scroll-fade-text");
        io.observe(node);
      });
    }

    registerElements();

    const mainEl = document.getElementById("main-content");
    let mo: MutationObserver | null = null;
    if (mainEl) {
      mo = new MutationObserver(() => {
        registerElements();
      });
      mo.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      io.disconnect();
      mo?.disconnect();
    };
  }, [pathname]);

  return null;
}
