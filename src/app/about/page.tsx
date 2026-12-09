import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Landmark } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { INAUGURATION_PATRONS, SCHOOL_INFO } from "@/data/school";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Hira Public School in Dhantola, Islampur—our founding story, March 2023 campus inauguration milestone, and English-medium learning philosophy.",
};

const PILLARS = [
  "English-medium instruction from Pre-KG / Pre-Nursery through Class 4",
  "Foundational curriculum aligned with CBSE, ICSE, and WBBSE competencies",
  "Islamic Smart Classes blending digital learning with daily Sunnah etiquette",
  "Martial arts training, morning assemblies, and annual Hira Olympics sports",
  "Seasonal fruits and healthy snacks provided on campus for child wellness",
  "Affordable, clearly itemized fee structure supporting local families",
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our School"
        title="About Hira Public School"
        subtitle="Serving families across Dhantola, Islampur, and Uttar Dinajpur with joyful, values-grounded English-medium education."
        breadcrumb="About Us"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-widest text-emerald uppercase">
              Our Story &amp; Ethos
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              &ldquo;{SCHOOL_INFO.tagline}&rdquo;
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Established as a dedicated early-years and primary school in Haji Nagar, Mir
              Basti, Dhantola (near Iwa Chowk, Islampur), Hira Public School was created
              to give children in our community strong academic foundations without
              compromising moral upbringing or family affordability.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              In <strong>March 2023</strong>, our expanded campus wing—the{" "}
              <strong>Hira Education Centre</strong>—was inaugurated in the presence of
              visiting scholars and community patrons, strengthening our capacity for
              smart classrooms, creative workshops, and courtyard assemblies.
            </p>

            <ul className="mt-6 space-y-2.5">
              {PILLARS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/leadership"
                className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-navy-light"
              >
                <span>Meet Our Leadership</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-bold text-navy hover:bg-surface-muted"
              >
                <span>Admissions Information</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="overflow-hidden rounded-2xl border border-border shadow-md">
              <Image
                src="/images/campus/campus-hero.jpg"
                alt="Hira Public School campus building and sunlit student courtyard"
                width={900}
                height={520}
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="rounded-xl border border-gold/40 bg-gold-soft p-6">
              <div className="flex items-center gap-2 text-navy">
                <Landmark className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold">
                  {INAUGURATION_PATRONS.eventTitle} ({INAUGURATION_PATRONS.date})
                </h3>
              </div>
              <p className="mt-2 text-xs text-ink-muted">{INAUGURATION_PATRONS.sourceNote}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div>
                  <dt className="inline font-semibold text-navy">Inaugurated By: </dt>
                  <dd className="inline text-ink">{INAUGURATION_PATRONS.inauguratedBy}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-navy">In the Presence Of: </dt>
                  <dd className="inline text-ink">
                    {INAUGURATION_PATRONS.inPresenceOf.join(" · ")}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-navy">Building Patron: </dt>
                  <dd className="inline text-ink">{INAUGURATION_PATRONS.donatedBy}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
