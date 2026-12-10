import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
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

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Hira Public School in Dhantola, Islampur, West Bengal. Department helplines, WhatsApp campus visit booking, email (hirapublicschool90@gmail.com), and Google Maps.",
};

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
        eyebrow="Get in Touch"
        title="Contact Hira Public School"
        subtitle="Connect directly with our Admissions Desk, Campus Visit Coordinator, or General Office—by phone, WhatsApp, email, or an in-person campus visit."
        breadcrumb="Contact"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Department-Routed Communication Desks (inspired by bcareexc.com/contact) */}
          <div className="mb-10">
            <p className="text-xs font-bold tracking-widest text-emerald uppercase">
              Direct Department Channels
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy">
              Reach the Right School Desk Instantly
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SCHOOL_INFO.phones.map((desk) => {
              const waUrl = `https://wa.me/${desk.raw}?text=${encodeURIComponent(
                desk.whatsappPrompt
              )}`;
              return (
                <div
                  key={desk.raw}
                  className="flex flex-col justify-between rounded-xl border border-border bg-white p-6 shadow-xs"
                >
                  <div>
                    <span className="inline-block rounded-full bg-emerald-soft px-3 py-1 text-xs font-bold text-emerald-dark">
                      {desk.shortLabel}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-navy">
                      {desk.label}
                    </h3>
                    <div className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-surface-muted px-3.5 py-2.5">
                      <a
                        href={`tel:+${desk.raw}`}
                        className="font-bold text-navy hover:text-emerald"
                      >
                        {desk.display}
                      </a>
                      <CopyButton value={desk.display} />
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <a
                      href={`tel:+${desk.raw}`}
                      className="btn-sweep btn-sweep-navy inline-flex items-center justify-center gap-1.5 rounded-md bg-navy px-3 py-2.5 text-xs font-bold text-white"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-sweep btn-sweep-emerald inline-flex items-center justify-center gap-1.5 rounded-md bg-emerald px-3 py-2.5 text-xs font-bold text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Plan a Campus Visit Card (#visit) + Official Email & Hours */}
          <div id="visit" className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-gold/50 bg-gold-soft p-7 lg:col-span-6">
              <div className="flex items-center gap-2 text-navy">
                <CalendarCheck className="h-6 w-6 text-emerald" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold">Plan a Campus Visit</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Walk through our Islamic Smart Classrooms, meet our educators, and see
                our courtyard in Dhantola, Islampur before enrolling your child.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={visitWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sweep btn-sweep-emerald inline-flex items-center gap-2 rounded-md bg-emerald px-5 py-3 text-xs font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request a Visit on WhatsApp</span>
                </a>
                <Link
                  href="/admissions?visit=1#enquiry-form"
                  className="btn-sweep btn-sweep-outline inline-flex items-center gap-2 rounded-md border border-navy bg-white px-5 py-3 text-xs font-bold text-navy"
                >
                  <span>Request a Visit by Form</span>
                  <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-white p-7 sm:grid-cols-2 lg:col-span-6">
              <div>
                <div className="flex items-center gap-2 text-navy">
                  <Mail className="h-5 w-5 text-emerald" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold">Official Email</h3>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="text-sm font-bold text-emerald-dark hover:underline"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                  <CopyButton value={SCHOOL_INFO.email} />
                </div>
                <div className="mt-4 flex items-center gap-2 text-navy">
                  <Clock className="h-5 w-5 text-emerald" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold">Office Hours</h3>
                </div>
                <p className="mt-1 text-sm text-ink-muted">{SCHOOL_INFO.officeHours}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-navy">
                  <MapPin className="h-5 w-5 text-emerald" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold">Campus Address</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {SCHOOL_INFO.address}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <a
                    href={mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-navy hover:text-emerald"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={SCHOOL_INFO.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-dark hover:underline"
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
            <div className="rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-8 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-navy">Send Us a Message</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Have a question about admissions, fees, or transport? Write directly to{" "}
                <strong className="text-navy">{SCHOOL_INFO.email}</strong> via the form below.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-surface-muted shadow-xs lg:col-span-6">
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
