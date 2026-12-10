"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp, MapPin, X } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { SCHOOL_INFO } from "@/data/school";

export function SiteFooter() {
  const [showMap, setShowMap] = useState(false);

  const officePhone = SCHOOL_INFO.phones[0]; // Office: 8157806792
  const schoolPhone = SCHOOL_INFO.phones[1]; // School Phone: 9883411597

  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    SCHOOL_INFO.mapQuery
  )}&output=embed`;
  const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SCHOOL_INFO.mapQuery
  )}`;

  function handleBackToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="bg-white pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Notched Full-Bleed Photographic Canvas with Inset Top-Right Ready-to-Enroll Card */}
        <div className="relative overflow-hidden rounded-[1.75rem] bg-[#061539] text-white shadow-2xl sm:rounded-[2rem]">
          {/* Full-Bleed Atmospheric HD Campus Photograph */}
          <div className="absolute inset-0">
            <SmoothImage
              src="/images/campus/generated-footer-campus.jpg"
              alt="Hira Public School sunlit campus building and courtyard in Dhantola, Islampur"
              fill
              sizes="100vw"
              wrapperClassName="h-full w-full"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#061539]/30 via-[#061539]/60 to-[#0B111E]/95" />
          </div>

          {/* Top Row: Left Open Atmospheric Campus View | Right Notched Ready-to-Enroll Card */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            {/* Left Open Visual Space showing Campus & Crest Badge */}
            <div className="flex min-h-[180px] flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:min-h-[300px]">
              <div className="inline-flex w-fit items-center gap-3 rounded-full border border-white/25 bg-[#061539]/55 py-1.5 pr-4 pl-2 backdrop-blur-md">
                <div className="relative h-9 w-9 overflow-hidden rounded-full bg-white p-0.5">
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

              {showMap && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-white/20 bg-[#0B111E]/90 shadow-xl backdrop-blur-md">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs">
                    <span className="font-semibold text-[#FDD635]">
                      Dhantola, Islampur · Campus Map
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowMap(false)}
                      aria-label="Close campus map"
                      className="rounded-full p-1 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <iframe
                    title="Hira Public School Dhantola Islampur Google Map"
                    src={mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-44 w-full border-0"
                  />
                </div>
              )}
            </div>

            {/* Right Inset Card: Ready to Enroll Callout in Signature Theme Color & Chamfered Card Shape */}
            <div className="p-4 pt-0 lg:col-span-6 lg:rounded-bl-[2rem] lg:bg-white lg:pt-0 lg:pr-0 lg:pb-3.5 lg:pl-3.5">
              <div className="kewol-chamfer-tr flex h-full flex-col justify-between rounded-tl-2xl rounded-bl-2xl border border-[#AAD2FF]/40 bg-[#0011C4] p-6 text-white shadow-xl sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-[#FDD635] px-3.5 py-1 text-[11px] font-extrabold tracking-wider text-[#0B111E] uppercase">
                    2027–28 Session · Pre-KG to Class 4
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

          {/* Middle 4-Column Editorial Info Overlay */}
          <div className="relative z-10 grid grid-cols-1 gap-7 px-6 pt-10 pb-10 sm:grid-cols-2 sm:px-10 lg:grid-cols-12 lg:pt-14">
            {/* Col 1: Brand Title in Golden Yellow + Address */}
            <div className="lg:col-span-3">
              <p className="font-display text-base font-bold text-[#FDD635]">
                {SCHOOL_INFO.name}
              </p>
              <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-white/75">
                Haji Nagar, Mir Basti, Dhantola, Near Iwa Chowk, Islampur, West
                Bengal
              </p>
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
              <p className="pt-1 text-white/85">
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#FDD635]"
                >
                  {SCHOOL_INFO.email}
                </a>
              </p>
            </div>

            {/* Col 3: Connect & Campus Map Links */}
            <div className="space-y-1.5 text-xs lg:col-span-3">
              <p className="text-white/70">Connect with our campus</p>
              <div className="flex flex-col items-start gap-1.5 pt-1 font-medium text-white">
                <a
                  href={SCHOOL_INFO.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#FDD635]"
                >
                  Instagram
                </a>
                <a
                  href={`https://wa.me/${officePhone.raw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#FDD635]"
                >
                  WhatsApp
                </a>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowMap((prev) => !prev)}
                    className="inline-flex items-center gap-1 underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#FDD635]"
                  >
                    <MapPin className="h-3 w-3 text-[#FDD635]" aria-hidden="true" />
                    <span>{showMap ? "Hide Map" : "Google Map"}</span>
                  </button>
                  <a
                    href={mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
                  >
                    Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Col 4: Back to Top */}
            <div className="flex items-start lg:col-span-2 lg:justify-end">
              <button
                type="button"
                onClick={handleBackToTop}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 transition-colors hover:text-[#FDD635]"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Bottom Bar: Compact Links on Left | Copyright on Right */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 px-6 py-5 text-xs text-white/75 sm:px-10">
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

            <p className="text-white/70">
              © 2026 {SCHOOL_INFO.name}. All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
