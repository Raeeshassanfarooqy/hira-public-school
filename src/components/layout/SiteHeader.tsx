"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/school";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAccordions, setMobileAccordions] = useState<Record<string, boolean>>({
    "Our School": true,
    Admissions: false,
    Academics: false,
  });
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const isHome = pathname === "/";
  const transparentMode = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 28);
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

  return (
    <header
      data-transparent={transparentMode ? "true" : "false"}
      className={`${
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-40 transition-all duration-500 ${
        transparentMode
          ? "border-b border-transparent bg-transparent text-white"
          : "border-b border-[#D6E4F5] bg-white/95 text-[#333542] shadow-sm backdrop-blur"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          aria-label="Hira Public School home"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDD635]"
        >
          <Image
            src="/images/logo-crest.png"
            alt="Hira Public School Crest"
            width={44}
            height={44}
            className={`h-10 w-10 rounded-full object-contain p-0.5 transition-all sm:h-11 sm:w-11 ${
              transparentMode
                ? "border border-white/40 bg-white/95 shadow-sm"
                : "border border-[#D6E4F5] bg-white"
            }`}
            priority
          />
          <div>
            <p
              className={`font-display text-base font-bold leading-tight transition-colors sm:text-lg ${
                transparentMode ? "text-white" : "text-[#0011C4]"
              }`}
            >
              Hira Public School
            </p>
            <p
              className={`text-[11px] font-semibold tracking-wide uppercase transition-colors ${
                transparentMode ? "text-[#AAD2FF]" : "text-[#0011C4]"
              }`}
            >
              Islampur · West Bengal
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav ref={navRef} aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => {
            if (item.children) {
              const isOpen = openDropdown === item.label;
              const active = isGroupActive(item.label);
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown((prev) => (prev === item.label ? null : prev))}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown((prev) => (prev === item.label ? null : item.label))}
                    className={`nav-link inline-flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold ${
                      transparentMode
                        ? active
                          ? "is-active text-[#FDD635]"
                          : "text-white/95 hover:text-[#FDD635]"
                        : active
                          ? "is-active text-[#0011C4]"
                          : "text-[#333542] hover:text-[#0011C4]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#FDD635]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 pt-3">
                      <div
                        role="menu"
                        style={{ boxShadow: "var(--shadow-raised)" }}
                        className={`dropdown-animate rounded-xl border border-[#D6E4F5] border-t-2 border-t-[#FDD635] bg-white p-2.5 text-[#333542] ${
                          item.columns === 2 ? "grid w-[26rem] grid-cols-2 gap-1" : "w-72 space-y-0.5"
                        }`}
                      >
                        {item.children.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              role="menuitem"
                              className={`block rounded-lg px-3 py-2 transition-colors duration-200 ${
                                subActive
                                  ? "bg-[#EFF7FE] font-semibold text-[#0011C4]"
                                  : "hover:bg-[#F0F6FF] hover:text-[#0011C4]"
                              }`}
                            >
                              <p className="text-sm font-semibold text-[#333542]">{sub.label}</p>
                              {sub.description && (
                                <p className="mt-0.5 text-xs text-[#5B6073]">{sub.description}</p>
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
                className={`nav-link whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold ${
                  transparentMode
                    ? active
                      ? "is-active text-[#FDD635]"
                      : "text-white/95 hover:text-[#FDD635]"
                    : active
                      ? "is-active text-[#0011C4]"
                      : "text-[#333542] hover:text-[#0011C4]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/contact"
            className="btn-sweep btn-sweep-gold hidden whitespace-nowrap rounded-md bg-[#FDD635] px-5 py-2.5 text-sm font-bold text-[#333542] shadow-xs sm:inline-flex"
          >
            Contact Us
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors xl:hidden ${
              transparentMode
                ? "border-white/30 bg-white/15 text-white hover:bg-[#FDD635] hover:text-[#333542]"
                : "border-[#D6E4F5] bg-[#F0F6FF] text-[#0011C4] hover:bg-[#FDD635] hover:text-[#333542]"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="dropdown-animate max-h-[80vh] overflow-y-auto border-t border-[#D6E4F5] bg-white px-4 py-4 text-[#333542] xl:hidden"
        >
          <nav aria-label="Mobile" className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const subOpen = !!mobileAccordions[item.label];
                return (
                  <div key={item.label} className="overflow-hidden rounded-lg border border-[#D6E4F5]">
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
            <div className="pt-3">
              <Link
                href="/contact"
                className="btn-sweep btn-sweep-gold block w-full rounded-md bg-[#FDD635] px-4 py-3 text-center text-sm font-bold text-[#333542]"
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
