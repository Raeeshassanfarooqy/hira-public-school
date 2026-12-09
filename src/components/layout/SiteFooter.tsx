import Link from "next/link";
import Image from "next/image";
import { Clock, ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";

export function SiteFooter() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SCHOOL_INFO.mapQuery
  )}`;

  return (
    <footer className="border-t-4 border-gold bg-navy text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/logo-crest.png"
                alt="Hira Public School Crest"
                width={52}
                height={52}
                className="h-13 w-13 rounded-full bg-white p-1 object-contain"
              />
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {SCHOOL_INFO.name}
                </p>
                <p className="text-xs font-medium text-gold">
                  {SCHOOL_INFO.locationShort}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              &ldquo;{SCHOOL_INFO.tagline}&rdquo; English-medium education from
              Pre-KG to Class 4 blending strong foundational academics with
              Islamic Smart Classes, sports, and character care.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={SCHOOL_INFO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{SCHOOL_INFO.instagram.handle}</span>
              </a>
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
                  SCHOOL_INFO.phones[0].whatsappPrompt
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-emerald/50 bg-emerald/20 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald"
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold tracking-wider text-gold uppercase">
              Our School
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-gold">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/vision-mission" className="hover:text-gold">
                  Vision &amp; Mission
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="hover:text-gold">
                  Leadership &amp; MD
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-gold">
                  Campus Facilities
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-gold">
                  Academics
                </Link>
              </li>
            </ul>
          </div>

          {/* Admissions & Compliance */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold tracking-wider text-gold uppercase">
              Admissions &amp; Notices
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/admissions" className="hover:text-gold">
                  Admissions Overview
                </Link>
              </li>
              <li>
                <Link href="/admissions/nursery" className="hover:text-gold">
                  Pre-Primary (Pre-KG – UKG)
                </Link>
              </li>
              <li>
                <Link href="/admissions/class-1" className="hover:text-gold">
                  Primary Wing (Class 1 – 4)
                </Link>
              </li>
              <li>
                <Link href="/admissions#fee-structure" className="hover:text-gold">
                  2027 Fee Structure
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-gold">
                  Notices &amp; Circulars
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/mandatory-disclosure" className="hover:text-gold">
                  Mandatory Public Disclosure
                </Link>
              </li>
            </ul>
          </div>

          {/* Campus Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold tracking-wider text-gold uppercase">
              Campus Address &amp; Office
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p>{SCHOOL_INFO.address}</p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div className="space-y-1">
                  {SCHOOL_INFO.phones.map((p) => (
                    <a
                      key={p.raw}
                      href={`tel:+${p.raw}`}
                      className="block hover:text-gold"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${SCHOOL_INFO.email}`} className="hover:text-gold">
                  {SCHOOL_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{SCHOOL_INFO.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SCHOOL_INFO.name}, Islampur. All rights reserved.
          </p>
          <p>English Medium · Pre-KG to Class 4 · Dhantola, West Bengal</p>
        </div>
      </div>
    </footer>
  );
}
