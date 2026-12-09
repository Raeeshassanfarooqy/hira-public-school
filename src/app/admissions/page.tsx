import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, FileDown, Info, PhoneCall } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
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
    "Apply to Hira Public School (Pre-KG to Class 4). Explore class-wise admission guides, eligibility matrix, official 2027 fee structure PDF, and online enquiry form.",
};

export default function AdmissionsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Admissions Open · Pre-KG to Class 4"
        title="Admissions & 2027 Fee Structure"
        subtitle="Limited seats open for Pre-KG, Pre-Nursery, Nursery, KG, LKG, UKG, and Classes 1–4. Select a grade below or submit your online admission enquiry."
        breadcrumb="Admissions"
      />

      {/* Choose the Right Class (modeled on premierschool.in/admission) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-widest text-emerald uppercase">
                Class-Wise Admission Guides
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy">
                Choose the Right Class for Your Child
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={SCHOOL_INFO.documents.feeStructure}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sweep btn-sweep-navy inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-xs font-bold text-white"
              >
                <FileDown className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>2027 Fee Structure PDF</span>
              </a>
              <a
                href={SCHOOL_INFO.documents.prospectus}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sweep btn-sweep-outline inline-flex items-center gap-2 rounded-md border border-navy bg-white px-4 py-2.5 text-xs font-bold text-navy"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>School Prospectus PDF</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {CLASS_PAGES.map((cls) => (
              <Link
                key={cls.slug}
                href={`/admissions/${cls.slug}`}
                className="group rounded-xl border border-border bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-[var(--shadow-raised)]"
              >
                <span className="text-[11px] font-bold text-emerald uppercase">
                  {cls.stage}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-navy group-hover:text-gold-dark">
                  {cls.grade}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">{cls.ageRange}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-navy">
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="bg-surface-sage py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold tracking-widest text-emerald uppercase">
            How to Apply
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy">
            4-Step Admission Process
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-border bg-white p-6 shadow-xs"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy font-display text-lg font-bold text-gold">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Class-Wise Eligibility */}
      <section className="bg-surface-muted py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold tracking-widest text-emerald uppercase">
            Class-Wise Guidelines
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy">
            Eligibility &amp; Required Documents
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Original documents are verified at the school office during admission. Exact
            cut-off dates for Pre-KG and Pre-Nursery are confirmed by the school office.
          </p>
          <div className="mt-8">
            <EligibilityMatrix />
          </div>
        </div>
      </section>

      {/* Official 2027 Fee Structure */}
      <section id="fee-structure" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-widest text-emerald uppercase">
                Academic Year 2027
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy">
                Official Fee Structure
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Published verbatim from <code>Hira_Public_School_Fee_Structure_2027.pdf</code>.
              </p>
            </div>
            <a
              href={SCHOOL_INFO.documents.feeStructure}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sweep btn-sweep-emerald inline-flex items-center gap-2 rounded-md bg-emerald px-5 py-2.5 text-sm font-bold text-white"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download Official Fee PDF</span>
            </a>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border-2 border-teal bg-navy p-6 text-white sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold tracking-wider text-gold uppercase">
                One-Time Admission Fee
              </p>
              <p className="mt-1 text-sm text-slate-200">
                New Admission Fee (One-Time) — separate from monthly fees and not included in
                any monthly total.
              </p>
            </div>
            <p className="font-display text-3xl font-bold text-gold">
              ₹{ONE_TIME_ADMISSION_FEE.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-border bg-white shadow-xs">
              <div className="border-b border-border bg-surface-muted px-5 py-4">
                <h3 className="font-display text-xl font-bold text-navy">
                  Monthly Tuition &amp; Vehicle Fees
                </h3>
                <p className="text-xs text-ink-muted">Paid every month</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-navy text-white">
                      <th className="px-4 py-3 font-semibold">Class</th>
                      <th className="px-4 py-3 font-semibold">Tuition</th>
                      <th className="px-4 py-3 font-semibold">Vehicle</th>
                      <th className="px-4 py-3 font-semibold">Total Monthly</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {MONTHLY_FEE_TABLE.map((row) => (
                      <tr key={row.grade} className="hover:bg-surface-muted">
                        <td className="px-4 py-3 font-bold text-navy">{row.grade}</td>
                        <td className="px-4 py-3">₹{row.tuition.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3">₹{row.vehicle.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3 font-bold text-emerald-dark">
                          ₹{row.totalMonthly.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-white shadow-xs">
              <div className="border-b border-border bg-surface-muted px-5 py-4">
                <h3 className="font-display text-xl font-bold text-navy">
                  Part D · Textbook, Session &amp; Uniform Charges
                </h3>
                <p className="text-xs text-ink-muted">
                  Payment frequency &amp; Pre-KG/Pre-Nursery applicability to be confirmed by school office
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-navy text-white">
                      <th className="px-4 py-3 font-semibold">Class</th>
                      <th className="px-4 py-3 font-semibold">Textbooks</th>
                      <th className="px-4 py-3 font-semibold">Session</th>
                      <th className="px-4 py-3 font-semibold">Uniform</th>
                      <th className="px-4 py-3 font-semibold">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {SESSION_CHARGES_TABLE.map((row) => (
                      <tr key={row.grade} className="hover:bg-surface-muted">
                        <td className="px-4 py-3 font-bold text-navy">{row.grade}</td>
                        <td className="px-4 py-3">₹{row.textbook.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3">₹{row.session.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3">₹{row.uniform.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3 font-bold text-emerald-dark">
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
            <div className="overflow-hidden rounded-xl border border-border bg-white shadow-xs lg:col-span-5">
              <div className="border-b border-border bg-surface-muted px-5 py-3.5">
                <h3 className="font-display text-lg font-bold text-navy">
                  Part E · Additional Charges
                </h3>
              </div>
              <table className="w-full border-collapse text-sm">
                <tbody className="divide-y divide-border">
                  {ADDITIONAL_CHARGES.map((c) => (
                    <tr key={c.item}>
                      <td className="px-5 py-2.5 text-ink">{c.item}</td>
                      <td className="px-5 py-2.5 text-right font-semibold text-navy">
                        ₹{c.amount}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-emerald-soft font-bold text-emerald-dark">
                    <td className="px-5 py-3">Total Additional Charges</td>
                    <td className="px-5 py-3 text-right">₹{ADDITIONAL_CHARGES_TOTAL}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-col justify-center rounded-xl border border-gold/40 bg-gold-soft p-6 lg:col-span-7">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
                <div className="space-y-2 text-sm text-amber-950">
                  <p className="font-bold">Important Instructions for Parents</p>
                  <p>
                    Each section above is displayed separately because payment frequency and
                    applicability may differ. Pre-KG / KG (Monthly table) and Pre-Nursery /
                    Nursery (Part D) are listed separately as supplied in the official 2027
                    circular; please confirm exact applicability and due dates with the
                    school office.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry-form" className="bg-surface-warm py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-widest text-emerald uppercase">
                Online Application
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy">
                Admission Enquiry Form
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Share your child&rsquo;s details and preferred grade. Our admission team will
                contact you to schedule a campus interaction in Dhantola, Islampur.
              </p>

              <div className="mt-6 space-y-3 rounded-xl border border-border bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-navy">
                  <PhoneCall className="h-4 w-4 text-emerald" aria-hidden="true" />
                  <span>Direct Admission Helplines</span>
                </div>
                {SCHOOL_INFO.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:+${p.raw}`}
                    className="block text-sm font-medium text-emerald-dark hover:underline"
                  >
                    {p.label}: {p.display}
                  </a>
                ))}
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="block pt-1 text-xs font-bold text-navy hover:underline"
                >
                  Email: {SCHOOL_INFO.email}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
              <Suspense
                fallback={
                  <div className="py-12 text-center text-sm text-ink-muted">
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
