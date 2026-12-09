import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, FileDown, Info, PhoneCall } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { EligibilityMatrix } from "@/components/admissions/EligibilityMatrix";
import { AdmissionEnquiryForm } from "@/components/forms/AdmissionEnquiryForm";
import {
  ADDITIONAL_CHARGES,
  ADDITIONAL_CHARGES_TOTAL,
  ADMISSION_STEPS,
  CLASS_PAGES,
  MONTHLY_FEE_TABLE,
  ONE_TIME_ADMISSION_FEE,
  SESSION_CHARGES_TABLE,
} from "@/data/admissions";
import { SCHOOL_INFO } from "@/data/school";

export const metadata: Metadata = {
  title: "Admissions & 2027 Fee Structure",
  description:
    "Apply to Hira Public School (Pre-KG to Class 4). Explore class-wise admission guides, eligibility matrix, full 2027 fee structure details, brochures, and online enquiry form.",
};

const BROCHURE_DOWNLOADS = [
  {
    title: "School Prospectus & Admission Guide (2027)",
    desc: "Overview of academic stages, smart classes, campus life, and admission guidelines.",
    href: SCHOOL_INFO.documents.prospectus,
  },
  {
    title: "Official Fee Structure & Payment Form (2027)",
    desc: "Complete 3-page official fee circular covering admission, monthly, session, and additional charges.",
    href: SCHOOL_INFO.documents.feeStructure,
  },
  {
    title: "Academic Session Calendar (2027 Template)",
    desc: "Term milestones, Hira Olympics, Children's Day, and public holiday schedule.",
    href: SCHOOL_INFO.documents.academicCalendar,
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Admissions Open · Pre-KG to Class 4"
        title="Admissions & 2027 Fee Structure"
        subtitle="Limited seats open for Pre-KG, Pre-Nursery, Nursery, KG, LKG, UKG, and Classes 1–4. Choose a class below to view full criteria or apply online."
        breadcrumb="Admissions"
      />

      {/* Choose the Right Class (Premier Global School style) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-widest text-[#167B7B] uppercase">
                Class-Wise Admission Guides
              </p>
              <AnimatedText
                as="h2"
                text="Choose the Right Class for Your Child"
                className="mt-2 font-display text-3xl font-bold text-[#035B7B]"
              />
            </div>
            <Link
              href="#enquiry-form"
              className="btn-sweep btn-sweep-gold inline-flex items-center gap-2 self-start rounded-md bg-[#FFAA00] px-5 py-2.5 text-xs font-bold text-[#041B26]"
            >
              <span>Apply Online</span>
              <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {CLASS_PAGES.map((cls, idx) => (
              <RevealOnScroll key={cls.slug} delayMs={idx * 40}>
                <Link
                  href={`/admissions/${cls.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#D7E6EC] border-l-[3px] border-l-[#035B7B] bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFAA00] hover:shadow-[var(--shadow-raised)]"
                >
                  <div>
                    <span className="text-[11px] font-bold text-[#167B7B] uppercase">
                      {cls.stage}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#041B26] group-hover:text-[#035B7B]">
                      {cls.grade}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#486575]">{cls.ageRange}</p>
                    {cls.monthlyFee && (
                      <p className="mt-2 text-[11px] font-semibold text-[#035B7B]">
                        Tuition ₹{cls.monthlyFee.tuition}/mo
                      </p>
                    )}
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#035B7B]">
                    <span>View Details</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="bg-[#ECF7F7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold tracking-widest text-[#167B7B] uppercase">
            How to Apply
          </p>
          <AnimatedText
            as="h2"
            text="4-Step Admission Process"
            className="mt-2 font-display text-3xl font-bold text-[#035B7B]"
          />

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((item, idx) => (
              <RevealOnScroll key={item.step} delayMs={idx * 60}>
                <div className="h-full rounded-xl border border-[#D7E6EC] bg-white p-6 shadow-xs">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#041B26] font-wordmark text-xl font-bold text-[#FFDD15]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#041B26]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#486575]">
                    {item.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Class-Wise Eligibility */}
      <section className="bg-[#F3F9FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold tracking-widest text-[#167B7B] uppercase">
            Class-Wise Guidelines
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#035B7B]">
            Eligibility &amp; Required Documents
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#486575]">
            Original documents are verified at the school office during admission. Exact
            cut-off dates for Pre-KG and Pre-Nursery are confirmed by the school office.
          </p>
          <div className="mt-8">
            <EligibilityMatrix />
          </div>
        </div>
      </section>

      {/* Complete Inline 2027 Fee Structure Details */}
      <section id="fee-structure" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#167B7B] uppercase">
              Academic Year 2027
            </p>
            <AnimatedText
              as="h2"
              text="Complete Fee Structure Details"
              className="mt-2 font-display text-3xl font-bold text-[#035B7B]"
            />
            <p className="mt-1 text-sm text-[#486575]">
              All applicable fees for Pre-KG through Class 4 are listed transparently below.
            </p>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border-2 border-[#167B7B] bg-[#041B26] p-6 text-white sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#62EAF9] uppercase">
                One-Time Admission Fee
              </p>
              <p className="mt-1 text-sm text-slate-200">
                New Admission Fee (One-Time) — separate from monthly fees and not included in
                any monthly total.
              </p>
            </div>
            <p className="font-wordmark text-4xl font-bold text-[#FFDD15]">
              ₹{ONE_TIME_ADMISSION_FEE.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-[#D7E6EC] bg-white shadow-xs">
              <div className="border-b border-[#D7E6EC] bg-[#F3F9FB] px-5 py-4">
                <h3 className="font-display text-xl font-bold text-[#035B7B]">
                  Monthly Tuition &amp; Vehicle Fees
                </h3>
                <p className="text-xs text-[#486575]">Paid every month</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#035B7B] text-white">
                      <th className="px-4 py-3 font-semibold">Class</th>
                      <th className="px-4 py-3 font-semibold">Tuition</th>
                      <th className="px-4 py-3 font-semibold">Vehicle</th>
                      <th className="px-4 py-3 font-semibold">Total Monthly</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D7E6EC]">
                    {MONTHLY_FEE_TABLE.map((row) => (
                      <tr key={row.grade} className="hover:bg-[#F3F9FB]">
                        <td className="px-4 py-3 font-bold text-[#041B26]">{row.grade}</td>
                        <td className="px-4 py-3">₹{row.tuition.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3">₹{row.vehicle.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3 font-bold text-[#167B7B]">
                          ₹{row.totalMonthly.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#D7E6EC] bg-white shadow-xs">
              <div className="border-b border-[#D7E6EC] bg-[#F3F9FB] px-5 py-4">
                <h3 className="font-display text-xl font-bold text-[#035B7B]">
                  Part D · Textbook, Session &amp; Uniform Charges
                </h3>
                <p className="text-xs text-[#486575]">
                  Payment frequency &amp; Pre-KG/Pre-Nursery applicability to be confirmed by school office
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#035B7B] text-white">
                      <th className="px-4 py-3 font-semibold">Class</th>
                      <th className="px-4 py-3 font-semibold">Textbooks</th>
                      <th className="px-4 py-3 font-semibold">Session</th>
                      <th className="px-4 py-3 font-semibold">Uniform</th>
                      <th className="px-4 py-3 font-semibold">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D7E6EC]">
                    {SESSION_CHARGES_TABLE.map((row) => (
                      <tr key={row.grade} className="hover:bg-[#F3F9FB]">
                        <td className="px-4 py-3 font-bold text-[#041B26]">{row.grade}</td>
                        <td className="px-4 py-3">₹{row.textbook.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3">₹{row.session.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3">₹{row.uniform.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3 font-bold text-[#167B7B]">
                          ₹{row.subtotal.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl border border-[#D7E6EC] bg-white shadow-xs lg:col-span-5">
              <div className="border-b border-[#D7E6EC] bg-[#F3F9FB] px-5 py-3.5">
                <h3 className="font-display text-lg font-bold text-[#035B7B]">
                  Part E · Additional Charges
                </h3>
              </div>
              <table className="w-full border-collapse text-sm">
                <tbody className="divide-y divide-[#D7E6EC]">
                  {ADDITIONAL_CHARGES.map((c) => (
                    <tr key={c.item}>
                      <td className="px-5 py-2.5 text-[#0C2330]">{c.item}</td>
                      <td className="px-5 py-2.5 text-right font-semibold text-[#035B7B]">
                        ₹{c.amount}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#E6F6F6] font-bold text-[#035B7B]">
                    <td className="px-5 py-3">Total Additional Charges</td>
                    <td className="px-5 py-3 text-right">₹{ADDITIONAL_CHARGES_TOTAL}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-col justify-center rounded-xl border border-[#FFAA00]/40 bg-[#FFF8DB] p-6 lg:col-span-7">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
                <div className="space-y-2 text-sm text-amber-950">
                  <p className="font-bold">Important Instructions for Parents</p>
                  <p>
                    Each section above is displayed separately because payment frequency and
                    applicability may differ. Pre-KG / KG (Monthly table) and Pre-Nursery /
                    Nursery (Part D) are listed separately; please confirm exact
                    applicability and due dates with the school office.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Brochures & Official Downloads Section */}
      <section id="downloads" className="bg-[#F3F9FB] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold tracking-widest text-[#167B7B] uppercase">
            Printable Resources
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#035B7B] sm:text-3xl">
            Brochure &amp; Official Documents Download
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BROCHURE_DOWNLOADS.map((doc) => (
              <div
                key={doc.title}
                className="flex flex-col justify-between rounded-xl border border-[#D7E6EC] bg-white p-5 shadow-xs"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[#041B26]">{doc.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#486575]">{doc.desc}</p>
                </div>
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sweep btn-sweep-navy mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-[#035B7B] px-4 py-2.5 text-xs font-bold text-white"
                >
                  <FileDown className="h-4 w-4 text-[#FFDD15]" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry-form" className="bg-[#ECF7F7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-widest text-[#167B7B] uppercase">
                Online Application
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#035B7B]">
                Admission Enquiry Form
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#486575]">
                Share your child&rsquo;s details and preferred grade. Our admission team will
                contact you to schedule a campus interaction in Dhantola, Islampur.
              </p>

              <div className="mt-6 space-y-3 rounded-xl border border-[#D7E6EC] bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#035B7B]">
                  <PhoneCall className="h-4 w-4 text-[#167B7B]" aria-hidden="true" />
                  <span>Direct Admission Helplines</span>
                </div>
                {SCHOOL_INFO.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:+${p.raw}`}
                    className="block text-sm font-medium text-[#167B7B] hover:underline"
                  >
                    {p.label}: {p.display}
                  </a>
                ))}
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="block pt-1 text-xs font-bold text-[#035B7B] hover:underline"
                >
                  Email: {SCHOOL_INFO.email}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D7E6EC] bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
              <Suspense
                fallback={
                  <div className="py-12 text-center text-sm text-[#486575]">
                    Loading admission enquiry form...
                  </div>
                }
              >
                <AdmissionEnquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
