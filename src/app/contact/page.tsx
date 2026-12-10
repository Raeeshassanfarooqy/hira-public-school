import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  ChevronUp,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { CopyButton } from "@/components/ui/CopyButton";
import { ContactForm } from "@/components/forms/ContactForm";
import { SCHOOL_INFO } from "@/data/school";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us & Campus Map",
  description:
    "Contact Hira Public School in Haji Nagar, Mir Basti, Dhantola, Near Iwa Chowk, Islampur, West Bengal. Call +91 81578 06792, WhatsApp, email hirapublicschool90@gmail.com, or view Google Maps directions.",
  path: "/contact",
  keywords: [
    "Hira Public School contact number",
    "Hira Public School Dhantola Google Map",
    "Iwa Chowk Dhantola school phone",
  ],
});

export default function ContactPage() {
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    SCHOOL_INFO.mapQuery
  )}&output=embed`;
  const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SCHOOL_INFO.mapQuery
  )}`;
  const visitWhatsappUrl = `https://wa.me/${SCHOOL_INFO.phones[1].raw}?text=${encodeURIComponent(
    SCHOOL_INFO.phones[1].whatsappPrompt
  )}`;

  return (
    <>
      <PageBanner
        eyebrow="Get in Touch · Dhantola Campus"
        title="Contact Hira Public School"
        subtitle="Connect directly with our Admissions Desk, Campus Visit Coordinator, or General Office—by phone, WhatsApp, email, or an in-person campus visit."
        breadcrumb="Contact"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* KEWOL Vertical Hairline Department Desks */}
          <div className="mb-10">
            <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
              Direct Department Channels
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#333542]">
              Reach the Right School Desk Instantly
            </h2>
            <div className="mt-2 flex items-center gap-2 text-[#0011C4]">
              <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span className="h-0.5 w-8 bg-[#0011C4]" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SCHOOL_INFO.phones.map((desk) => {
              const waUrl = `https://wa.me/${desk.raw}?text=${encodeURIComponent(
                desk.whatsappPrompt
              )}`;
              return (
                <div
                  key={desk.raw}
                  data-kewol-card
                  className="flex flex-col justify-between border-l-2 border-[#0011C4] bg-[#F8FAFF] p-6 shadow-2xs"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#EAF3FF] px-3 py-1 text-xs font-bold text-[#0011C4]">
                      {desk.shortLabel}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#333542]">
                      {desk.label}
                    </h3>
                    <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[#D6E4F5] bg-white px-3.5 py-2.5">
                      <a
                        href={`tel:+${desk.raw}`}
                        className="font-bold text-[#0011C4] hover:underline"
                      >
                        {desk.display}
                      </a>
                      <CopyButton value={desk.display} />
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <a
                      href={`tel:+${desk.raw}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0011C4] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#000E9E]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FDD635] px-3 py-2.5 text-xs font-extrabold text-[#333542] hover:bg-[#E8BE14]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}

            {/* 3rd Card: Official Email Desk */}
            <div
              data-kewol-card
              className="flex flex-col justify-between border-l-2 border-[#0011C4] bg-[#F8FAFF] p-6 shadow-2xs"
            >
              <div>
                <span className="inline-block rounded-full bg-[#EAF3FF] px-3 py-1 text-xs font-bold text-[#0011C4]">
                  Email Desk
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#333542]">
                  Official School Email
                </h3>
                <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[#D6E4F5] bg-white px-3.5 py-2.5">
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="truncate text-sm font-bold text-[#0011C4] hover:underline"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                  <CopyButton value={SCHOOL_INFO.email} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1">
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0011C4] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#000E9E]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
                  <span>Send Direct Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Plan a Campus Visit Chamfered Card (#visit) + Official Email & Hours */}
          <div id="visit" className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              data-kewol-card
              className="kewol-chamfer-tr rounded-tl-2xl rounded-bl-2xl bg-[#0011C4] p-7 text-white shadow-md lg:col-span-6"
            >
              <div className="flex items-center gap-2 text-[#FDD635]">
                <CalendarCheck className="h-6 w-6" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold text-white">
                  Plan a Campus Visit
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#E2ECFF]">
                Walk through our Islamic Smart Classrooms, meet our educators, and see
                our courtyard in Dhantola, Islampur before enrolling your child.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={visitWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FDD635] px-5 py-2.5 text-xs font-extrabold text-[#333542]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request a Visit on WhatsApp</span>
                </a>
                <Link
                  href="/admissions?visit=1#enquiry-form"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
                >
                  <span>Request a Visit by Form</span>
                  <ArrowRight className="h-4 w-4 text-[#FDD635]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div
              data-kewol-card
              className="grid grid-cols-1 gap-4 rounded-2xl border border-[#D6E4F5] bg-[#F8FAFF] p-7 sm:grid-cols-2 lg:col-span-6"
            >
              <div>
                <div className="flex items-center gap-2 text-[#0011C4]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#333542]">
                    Official Email
                  </h3>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="text-sm font-bold text-[#0011C4] hover:underline"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                  <CopyButton value={SCHOOL_INFO.email} />
                </div>
                <div className="mt-4 flex items-center gap-2 text-[#0011C4]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#333542]">
                    Office Hours
                  </h3>
                </div>
                <p className="mt-1 text-sm text-[#5B6073]">{SCHOOL_INFO.officeHours}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#0011C4]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#333542]">
                    Campus Address
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#5B6073]">
                  {SCHOOL_INFO.address}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <a
                    href={mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0011C4] hover:underline"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={SCHOOL_INFO.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0011C4] hover:underline"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{SCHOOL_INFO.instagram.handle}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form + Google Map */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div
              data-kewol-card
              className="rounded-2xl border border-[#D6E4F5] bg-white p-6 shadow-xs sm:p-8 lg:col-span-6"
            >
              <h2 className="font-display text-2xl font-extrabold text-[#333542]">
                Send Us a Message
              </h2>
              <p className="mt-1 text-sm text-[#5B6073]">
                Have a question about admissions, fees, or transport? Write directly to{" "}
                <strong className="text-[#0011C4]">{SCHOOL_INFO.email}</strong> via the form below.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>

            <div
              data-kewol-card
              className="overflow-hidden rounded-2xl border border-[#D6E4F5] bg-[#F8FAFF] shadow-xs lg:col-span-6"
            >
              <iframe
                title="Hira Public School Dhantola Islampur Map"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[400px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
