"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { NAV_ITEMS, SCHOOL_INFO } from "@/data/school";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAccordions, setMobileAccordions] = useState<Record<string, boolean>>({
    "Our School": true,
    Admissions: false,
  });
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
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
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? "border-border bg-white/95 shadow-sm backdrop-blur"
          : "border-border/80 bg-white"
      }`}
    >
      {/* Top Communication & Utility Bar */}
      <div className="bg-navy text-xs text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={`tel:+${SCHOOL_INFO.phones[0].raw}`}
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{SCHOOL_INFO.phones[0].display}</span>
            </a>
            <a
              href={`mailto:${SCHOOL_INFO.email}`}
              className="hidden items-center gap-1.5 font-medium transition-colors hover:text-gold sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{SCHOOL_INFO.email}</span>
            </a>
            <Link
              href="/contact#visit"
              className="hidden items-center gap-1 text-slate-200 transition-colors hover:text-gold lg:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Visit Campus</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald px-2.5 py-0.5 text-[11px] font-semibold text-white transition-colors hover:bg-emerald-dark"
            >
              <Sparkles className="h-3 w-3 text-gold" aria-hidden="true" />
              <span>Admissions Open · Pre-KG – Cl. 4</span>
            </Link>
            <a
              href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
                SCHOOL_INFO.phones[0].whatsappPrompt
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Hira Public School"
              className="hidden items-center gap-1 text-slate-200 transition-colors hover:text-gold md:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={SCHOOL_INFO.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hira Public School on Instagram"
              className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-gold"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{SCHOOL_INFO.instagram.handle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        >
          <Image
            src="/images/logo-crest.png"
            alt="Hira Public School Crest"
            width={48}
            height={48}
            className="h-11 w-11 rounded-full border border-border bg-white object-contain p-0.5 sm:h-12 sm:w-12"
            priority
          />
          <div>
            <p className="font-display text-base font-bold leading-tight text-navy sm:text-lg">
              Hira Public School
            </p>
            <p className="text-[11px] font-semibold tracking-wide text-emerald uppercase">
              Islampur · West Bengal · Since 2019
            </p>
          </div>
        </Link>

        {/* Desktop Nav (hover & click dropdowns like premierschool.in) */}
        <nav ref={navRef} aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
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
                      active
                        ? "is-active text-emerald-dark"
                        : "text-ink hover:text-navy"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-gold-dark" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 pt-2">
                      <div
                        role="menu"
                        style={{ boxShadow: "var(--shadow-raised)" }}
                        className={`dropdown-animate rounded-lg border border-border border-t-2 border-t-gold bg-white p-2 ${
                          item.columns === 2 ? "grid w-[25rem] grid-cols-2 gap-1" : "w-72 space-y-0.5"
                        }`}
                      >
                        {item.children.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              role="menuitem"
                              className={`block rounded-md px-3 py-2 transition-colors duration-200 ${
                                subActive
                                  ? "bg-emerald-soft font-semibold text-emerald-dark"
                                  : "hover:bg-surface-muted hover:text-gold-dark"
                              }`}
                            >
                              <p className="text-sm font-semibold text-navy">{sub.label}</p>
                              {sub.description && (
                                <p className="mt-0.5 text-xs text-ink-muted">{sub.description}</p>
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
                  active ? "is-active text-emerald-dark" : "text-ink hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admissions#enquiry-form"
            className="btn-sweep btn-sweep-gold hidden whitespace-nowrap rounded-md bg-gold px-4 py-2 text-sm font-bold text-navy shadow-xs sm:inline-flex"
          >
            Apply Now
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-border p-2 text-navy hover:bg-surface-muted xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer with smooth accordions */}
      {mobileOpen && (
        <div className="dropdown-animate max-h-[80vh] overflow-y-auto border-t border-border bg-white px-4 py-4 xl:hidden">
          <nav aria-label="Mobile" className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const subOpen = !!mobileAccordions[item.label];
                return (
                  <div key={item.label} className="overflow-hidden rounded-lg border border-border/80">
                    <button
                      type="button"
                      aria-expanded={subOpen}
                      onClick={() =>
                        setMobileAccordions((prev) => ({
                          ...prev,
                          [item.label]: !prev[item.label],
                        }))
                      }
                      className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-bold text-navy"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          subOpen ? "rotate-180 text-gold-dark" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div className="accordion-panel" data-open={subOpen ? "true" : "false"}>
                      <div>
                        <div className="grid grid-cols-1 gap-1 border-t border-border/60 bg-surface-muted p-2 sm:grid-cols-2">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={`block rounded px-3 py-2 text-sm ${
                                pathname === sub.href
                                  ? "bg-emerald-soft font-semibold text-emerald-dark"
                                  : "text-ink hover:bg-white"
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
                      ? "bg-emerald-soft text-emerald-dark"
                      : "text-ink hover:bg-surface-muted"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                href="/admissions#enquiry-form"
                className="btn-sweep btn-sweep-gold block w-full rounded-md bg-gold px-4 py-3 text-center text-sm font-bold text-navy"
              >
                Apply Now for Admissions
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
