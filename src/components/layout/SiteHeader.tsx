"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/school";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAccordions, setMobileAccordions] = useState<Record<string, boolean>>({
    "Our School": true,
    Admissions: false,
    Academics: false,
  });
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isGroupActive = (label: string) => {
    if (label === "Our School") {
      return ["/about", "/vision-mission", "/leadership", "/facilities"].includes(pathname);
    }
    if (label === "Admissions") {
      return pathname === "/admissions" || pathname.startsWith("/admissions/");
    }
    if (label === "Academics") {
      return pathname === "/academics";
    }
    return false;
  };

  const floatingHeroMode = isHome && !scrolled;

  return (
    <header
      className={`${
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-40 transition-all duration-300 ${
        floatingHeroMode
          ? "pointer-events-none bg-transparent"
          : "border-b border-[#D6E4F5] bg-white/95 text-[#333542] shadow-xs backdrop-blur-md"
      }`}
    >
      {/* Floating Centered Rounded-Bottom White Bar on Hero (Reference Image Style), Full-Width Bar on Scroll/Inner Pages */}
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 transition-all duration-300 ${
          floatingHeroMode
            ? "max-w-5xl rounded-b-[1.5rem] bg-white/98 px-5 py-2.5 text-[#333542] shadow-lg backdrop-blur-md sm:px-7"
            : "max-w-7xl px-4 py-3 sm:px-6"
        }`}
      >
        {/* Left: Crest & Brand Name */}
        <Link
          href="/"
          aria-label="Hira Public School home"
          className="flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0011C4]"
        >
          <Image
            src="/images/logo-crest.png"
            alt="Hira Public School Crest"
            width={36}
            height={36}
            className="h-8 w-8 rounded-full border border-[#D6E4F5] bg-white object-contain p-0.5 sm:h-9 sm:w-9"
            priority
          />
          <div>
            <p className="font-wordmark text-base font-extrabold leading-none tracking-wide text-[#0011C4] uppercase sm:text-lg">
              Hira Public School
            </p>
            <p className="mt-0.5 text-[9px] font-semibold tracking-wider text-[#5B6073] uppercase">
              Dhantola · Islampur
            </p>
          </div>
        </Link>

        {/* Center: Clean Sentence-Case Links with Rounded Dropdown Popovers */}
        <nav
          ref={navRef}
          aria-label="Main"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href="/"
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              pathname === "/"
                ? "text-[#0011C4]"
                : "text-[#333542] hover:text-[#0011C4]"
            }`}
          >
            Home
          </Link>

          {NAV_ITEMS.map((item) => {
            if (item.children) {
              const isOpen = openDropdown === item.label;
              const active = isGroupActive(item.label);
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() =>
                    setOpenDropdown((prev) => (prev === item.label ? null : prev))
                  }
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                    }
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active || isOpen
                        ? "text-[#0011C4]"
                        : "text-[#333542] hover:text-[#0011C4]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#0011C4]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 pt-3">
                      <div
                        role="menu"
                        className={`dropdown-animate rounded-2xl border border-[#D6E4F5] bg-white p-3.5 text-[#333542] shadow-xl ${
                          item.columns === 2
                            ? "grid w-[25rem] grid-cols-2 gap-1"
                            : "w-64 space-y-0.5"
                        }`}
                      >
                        {item.children.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              role="menuitem"
                              className={`block rounded-xl px-3 py-2 transition-colors duration-200 ${
                                subActive
                                  ? "bg-[#EFF7FE] font-bold text-[#0011C4]"
                                  : "hover:bg-[#F0F6FF] hover:text-[#0011C4]"
                              }`}
                            >
                              <p className="text-xs font-semibold text-[#333542]">
                                {sub.label}
                              </p>
                              {sub.description && (
                                <p className="mt-0.5 text-[11px] text-[#5B6073]">
                                  {sub.description}
                                </p>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "text-[#0011C4]"
                    : "text-[#333542] hover:text-[#0011C4]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Solid Pill Apply Now CTA (Reference Image Top-Right Dark Pill) + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/admissions#enquiry-form"
            className="hidden items-center justify-center whitespace-nowrap rounded-full bg-[#0B111E] px-5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#0011C4] sm:inline-flex"
          >
            Apply Now
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D6E4F5] bg-white text-[#333542] transition-colors hover:bg-[#F0F6FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="pointer-events-auto dropdown-animate mx-auto mt-1 max-w-5xl max-h-[80vh] overflow-y-auto rounded-2xl border border-[#D6E4F5] bg-white px-4 py-4 text-[#333542] shadow-xl lg:hidden"
        >
          <nav aria-label="Mobile" className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const subOpen = !!mobileAccordions[item.label];
                return (
                  <div
                    key={item.label}
                    className="overflow-hidden rounded-lg border border-[#D6E4F5]"
                  >
                    <button
                      type="button"
                      aria-expanded={subOpen}
                      onClick={() =>
                        setMobileAccordions((prev) => ({
                          ...prev,
                          [item.label]: !prev[item.label],
                        }))
                      }
                      className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-bold text-[#0011C4]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          subOpen ? "rotate-180 text-[#FDD635]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div className="accordion-panel" data-open={subOpen ? "true" : "false"}>
                      <div>
                        <div className="grid grid-cols-1 gap-1 border-t border-[#D6E4F5] bg-[#F0F6FF] p-2 sm:grid-cols-2">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={`block rounded px-3 py-2 text-sm ${
                                pathname === sub.href
                                  ? "bg-[#EFF7FE] font-semibold text-[#0011C4]"
                                  : "text-[#333542] hover:bg-white"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                    pathname === item.href
                      ? "bg-[#EFF7FE] text-[#0011C4]"
                      : "text-[#333542] hover:bg-[#F0F6FF]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="grid grid-cols-2 gap-2 pt-3">
              <Link
                href="/admissions#enquiry-form"
                className="block rounded-full bg-[#0011C4] px-4 py-3 text-center text-xs font-bold text-white"
              >
                Apply Now
              </Link>
              <Link
                href="/contact"
                className="block rounded-full bg-[#FDD635] px-4 py-3 text-center text-xs font-bold text-[#333542]"
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
