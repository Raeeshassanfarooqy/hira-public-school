"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { SCHOOL_INFO } from "@/data/school";

export function SiteFooter() {
  const officePhone = SCHOOL_INFO.phones[0]; // Office: 8157806792
  const schoolPhone = SCHOOL_INFO.phones[1]; // School Phone: 9883411597

  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    SCHOOL_INFO.mapQuery
  )}&output=embed`;
  const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SCHOOL_INFO.mapQuery
  )}`;

  return (
    <footer className="relative w-full overflow-hidden bg-[#061539] pt-10 pb-8 text-white sm:pt-14 sm:pb-10">
      {/* Full-Bleed Atmospheric HD Campus Photograph Filling Entire Footer Area */}
      <div className="pointer-events-none absolute inset-0">
        <SmoothImage
          src="/images/campus/generated-footer-campus.jpg"
          alt="Hira Public School sunlit campus building and courtyard in Dhantola, Islampur"
          fill
          sizes="100vw"
          wrapperClassName="h-full w-full"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061539]/40 via-[#061539]/70 to-[#0B111E]/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Row: Left Open Atmospheric Campus View | Right Ready-to-Enroll Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Open Visual Space showing Campus & Crest Badge */}
          <div className="flex min-h-[140px] flex-col justify-between pl-0 -mb-[97px] lg:col-span-6 lg:min-h-[280px]">
            <div className="inline-flex w-fit items-center gap-3 rounded-full border border-white/25 bg-[#061539]/60 py-1.5 pr-4 pl-2 backdrop-blur-md">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white p-0.5">
                <SmoothImage
                  src="/images/logo-crest.png"
                  alt="Hira Public School Logo"
                  fill
                  sizes="36px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-wordmark text-sm font-extrabold tracking-wider text-white uppercase">
                {SCHOOL_INFO.name}
              </span>
            </div>
          </div>

          {/* Right Card: Ready to Enroll Callout in Signature Theme Color & Chamfered Card Shape */}
          <div className="lg:col-span-6 drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]">
            <div className="kewol-chamfer-tr flex h-full flex-col justify-between rounded-tl-2xl rounded-bl-2xl border-2 border-[#AAD2FF]/45 bg-[#0011C4] p-6 text-white sm:p-8">
              <div>
                <span className="inline-block rounded-full bg-[#FDD635] px-3.5 py-1 text-[11px] font-extrabold tracking-wider text-[#0B111E] uppercase">
                  2027–28 Session · Pre-KG to Class 5 (5th Std)
                </span>

                <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-[1.85rem]">
                  Ready to Enroll Your Child at Hira Public School?
                </h2>

                <p className="mt-3 text-xs leading-relaxed text-[#DCEBFF] sm:text-sm">
                  Check class-wise age criteria and 2027 tuition fees, or
                  schedule a campus tour in Dhantola, Islampur.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/admissions#enquiry-form"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#FDD635] px-6 py-3 text-xs font-extrabold tracking-wider text-[#0B111E] uppercase shadow-md transition-colors hover:bg-[#E8BE14]"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#AAD2FF]/50 bg-white/10 px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-[#0011C4]"
                >
                  <span>Visit Campus</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Editorial Info Overlay (Below Ready-to-Enroll Box) */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/15 pt-10 pb-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12">
          {/* Col 1: Brand Title in Golden Yellow + Address + Theme-Shaped Google Map Card */}
          <div className="lg:col-span-5">
            <p className="font-display text-base font-bold text-[#FDD635]">
              {SCHOOL_INFO.name}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/80">
              Haji Nagar, Mir Basti, Dhantola, Near Iwa Chowk, Islampur, Uttar
              Dinajpur, West Bengal
            </p>

            {/* Theme-Shaped Google Map Preview Card */}
            <div className="mt-4 max-w-md drop-shadow-[0_14px_28px_rgba(0,0,0,0.4)]">
              <div className="kewol-chamfer-tr overflow-hidden rounded-tl-2xl rounded-bl-2xl border-2 border-[#AAD2FF]/45 bg-[#0B111E]/90 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2 border-b border-white/15 px-4 py-2.5 pr-8 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#FDD635]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Dhantola, Islampur · Campus Map</span>
                  </span>
                  <a
                    href={mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-white/85 transition-colors hover:text-[#FDD635]"
                  >
                    <span>Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <iframe
                  title="Hira Public School Dhantola Islampur Google Map Preview"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-40 w-full border-0"
                />
              </div>
            </div>
          </div>

          {/* Col 2: Office Phone, School Phone & Email */}
          <div className="space-y-1.5 text-xs sm:text-sm lg:col-span-4">
            <p className="font-semibold text-white">
              <a
                href={`tel:+${officePhone.raw}`}
                className="transition-colors hover:text-[#FDD635]"
              >
                Office: {officePhone.display}
              </a>
            </p>
            <p className="font-semibold text-white">
              <a
                href={`tel:+${schoolPhone.raw}`}
                className="transition-colors hover:text-[#FDD635]"
              >
                School: {schoolPhone.display}
              </a>
            </p>
            <p className="pt-1 text-white/90 break-all">
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#FDD635]"
              >
                {SCHOOL_INFO.email}
              </a>
            </p>
          </div>

          {/* Col 3: Connect With Our Campus (Social Media Icons) */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold text-white/80">
              Connect with our campus
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {/* Instagram Icon */}
              <a
                href={SCHOOL_INFO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (@hira__public_school)"
                title="Instagram (@hira__public_school)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-xs transition-colors hover:border-[#FDD635] hover:bg-[#FDD635] hover:text-[#0B111E]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              {/* WhatsApp Icon */}
              <a
                href={`https://wa.me/${officePhone.raw}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Admission Desk (+91 81578 06792)"
                title="WhatsApp Admission Desk"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-xs transition-colors hover:border-[#FDD635] hover:bg-[#FDD635] hover:text-[#0B111E]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>

              {/* Email Icon */}
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                aria-label="Email Hira Public School"
                title="Email School Office"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-xs transition-colors hover:border-[#FDD635] hover:bg-[#FDD635] hover:text-[#0B111E]"
              >
                <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              </a>

              {/* Phone Call Icon */}
              <a
                href={`tel:+${officePhone.raw}`}
                aria-label="Call School Office (+91 81578 06792)"
                title="Call School Office"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-xs transition-colors hover:border-[#FDD635] hover:bg-[#FDD635] hover:text-[#0B111E]"
              >
                <Phone className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Compact Links on Left | Copyright on Right */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/80">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
            <Link href="/admissions" className="transition-colors hover:text-white">
              Admissions
            </Link>
            <Link href="/academics" className="transition-colors hover:text-white">
              Academics
            </Link>
            <Link href="/facilities" className="transition-colors hover:text-white">
              Facilities
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
          </nav>

          <p className="text-white/75">
            © 2026 {SCHOOL_INFO.name}. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
