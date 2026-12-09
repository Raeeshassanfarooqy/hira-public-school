"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";

export function SiteFooter() {
  const router = useRouter();
  const [quickEmail, setQuickEmail] = useState("");
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SCHOOL_INFO.mapQuery
  )}`;

  function handleQuickEnquiry(e: FormEvent) {
    e.preventDefault();
    router.push("/admissions#enquiry-form");
  }

  return (
    <footer className="overflow-hidden bg-[#041B26] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6">
        {/* Top Horizontal Nav Bar (Inspired by Images 1 & 2 Footer) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 text-xs font-semibold tracking-wide text-slate-300">
          <Link href="/" className="hover:text-[#FFDD15]">Home</Link>
          <Link href="/about" className="hover:text-[#FFDD15]">Our School</Link>
          <Link href="/academics" className="hover:text-[#FFDD15]">Academics</Link>
          <Link href="/admissions" className="hover:text-[#FFDD15]">Admissions</Link>
          <Link href="/mandatory-disclosure" className="hover:text-[#FFDD15]">Mandatory Disclosure</Link>
          <Link href="/contact" className="hover:text-[#FFDD15]">Contact</Link>
        </div>

        {/* Middle 3-Column Executive Info Band */}
        <div className="grid grid-cols-1 gap-10 py-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              <strong className="text-white">{SCHOOL_INFO.name}</strong> — &ldquo;
              {SCHOOL_INFO.tagline}&rdquo; English-medium education from Pre-KG to Class 4 in
              Dhantola, Islampur, West Bengal.
            </p>

            {/* Quick Enquiry Email Pill matching Image 2 Footer */}
            <form onSubmit={handleQuickEnquiry} className="mt-5 flex max-w-sm items-center rounded-full bg-white p-1.5 shadow-sm">
              <input
                type="email"
                aria-label="Enter email to start admission enquiry"
                placeholder="Parent Email for Updates..."
                value={quickEmail}
                onChange={(e) => setQuickEmail(e.target.value)}
                className="w-full bg-transparent px-3.5 text-xs font-medium text-[#041B26] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Go to admission enquiry"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFAA00] text-[#041B26] transition-transform hover:scale-105"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="space-y-4 md:col-span-4">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#62EAF9] uppercase">Email</p>
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="mt-1 block text-sm font-semibold text-white hover:text-[#FFDD15]"
              >
                {SCHOOL_INFO.email}
              </a>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#62EAF9] uppercase">Phone</p>
              <div className="mt-1 space-y-1 text-sm font-semibold text-white">
                {SCHOOL_INFO.phones.map((p) => (
                  <a key={p.raw} href={`tel:+${p.raw}`} className="block hover:text-[#FFDD15]">
                    {p.display}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#62EAF9] uppercase">Campus</p>
              <p className="mt-1 text-xs text-slate-300">{SCHOOL_INFO.address}</p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-bold tracking-wider text-[#62EAF9] uppercase">
              Connect &amp; Resources
            </p>
            <ul className="mt-3 space-y-2.5 text-sm font-medium text-white">
              <li>
                <a
                  href={SCHOOL_INFO.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFAA00]"
                >
                  <span>Instagram ({SCHOOL_INFO.instagram.handle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#B0D80B]"
                >
                  <span>WhatsApp Desk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#62EAF9]"
                >
                  <span>Google Maps Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.documents.feeStructure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFDD15]"
                >
                  <span>2027 Fee Structure PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Strip */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-[11px] text-slate-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {SCHOOL_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/mandatory-disclosure" className="hover:text-white">
              Mandatory Disclosure
            </Link>
            <Link href="/notices" className="hover:text-white">
              Official Circulars
            </Link>
          </div>
        </div>

        {/* Giant Cropped Brand Wordmark (Inspired by Images 1 & 2 Footer) */}
        <div className="mt-4 -mb-10 select-none overflow-hidden text-center sm:-mb-14">
          <p
            aria-hidden="true"
            className="font-wordmark text-[clamp(4.25rem,16vw,13.5rem)] leading-[0.82] font-extrabold tracking-tight text-[#FFAA00] uppercase"
          >
            HIRA PUBLIC
          </p>
        </div>
      </div>
    </footer>
  );
}
