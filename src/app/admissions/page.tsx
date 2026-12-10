import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ChevronUp, FileDown, Info } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SmoothImage } from "@/components/ui/SmoothImage";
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
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admissions & 2027 Fee Structure (Pre-KG to 5th Standard)",
  description:
    "Apply online to Hira Public School (Pre-KG to Class 5 / 5th Standard) in Dhantola, Islampur. View class-wise eligibility, 2027 fee structure, brochures, and submit your admission enquiry.",
  path: "/admissions",
  keywords: [
    "Hira Public School admission 2027",
    "5th standard admission Islampur",
    "Pre-KG Nursery school fee structure Dhantola",
  ],
});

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
        eyebrow="Admissions Open · Pre-KG to Class 5 (5th Standard)"
        title="What Is It Like to Study at Hira Public School?"
        subtitle="Limited seats open for Pre-KG, Pre-Nursery, Nursery, KG, LKG, UKG, and Classes 1–5 (5th Standard). Apply online below or explore class-wise guides."
        breadcrumb="Admissions"
      />

      {/* Online Application Form Placed Directly Before Hira Admission Promise */}
      <section id="enquiry-form" className="bg-[#EAF3FF]/60 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
                Online Application
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#333542]">
                Admission Enquiry Form
              </h2>
              <div className="mt-2 flex items-center gap-2 text-[#0011C4]">
                <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span className="h-0.5 w-8 bg-[#0011C4]" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5B6073]">
                Share your child&rsquo;s details and preferred grade (Pre-KG through
                Class 5). Our admission team will contact you to schedule a campus
                interaction in Dhantola, Islampur.
              </p>
            </div>

            <div
              data-kewol-card
              className="rounded-2xl border border-[#D6E4F5] bg-white p-6 shadow-sm sm:p-8 lg:col-span-8"
            >
              <Suspense
                fallback={
                  <div className="py-12 text-center text-sm text-[#5B6073]">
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

      {/* KEWOL Board 3 Section: Chamfered Campus Photo + Layered Deep Blue Hira Admission Promise Card */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="kewol-chamfer-tr relative aspect-[21/9] min-h-[240px] w-full overflow-hidden rounded-tl-2xl rounded-bl-2xl bg-[#061539] shadow-lg sm:min-h-[320px]">
            <SmoothImage
              src="/images/campus/campus-craft-courtyard.jpg"
              alt="Hira Public School students and teachers in the Dhantola campus courtyard"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-3 text-xs font-bold text-white">
              <span className="rounded-full bg-[#0011C4] px-3.5 py-1">
                2027–28 Session Admissions
              </span>
              <span className="rounded-full bg-[#FDD635] px-3 py-1 text-[#333542]">
                One-Time Admission Fee ₹{ONE_TIME_ADMISSION_FEE.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          {/* KEWOL Board 3 Layered Deep Blue Card Stack */}
          <div
            data-kewol-card
            className="mt-12 overflow-hidden rounded-2xl bg-[#0011C4] text-white shadow-xl"
          >
            <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold tracking-wider text-[#FDD635] uppercase">
                  Hira Admission Promise · 2027 Session
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
                  Regardless of Starting Level, Every Child Receives Personal Mentorship
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E2ECFF]">
                  From 2.5-year-old Pre-KG beginners to Class 5 (5th Standard) primary
                  scholars, our educators evaluate age readiness, guide parents through
                  transparent fee options, and welcome families for an in-person Dhantola
                  campus tour.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="#enquiry-form"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FDD635] px-6 py-2.5 text-xs font-extrabold text-[#333542] uppercase"
                  >
                    <span>Apply Online Now</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="#fee-structure"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
                  >
                    <span>View 2027 Fee Tables</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="kewol-chamfer-br relative aspect-[16/10] overflow-hidden rounded-tl-xl rounded-tr-xl rounded-bl-xl border-2 border-white/20 bg-[#061539]">
                  <SmoothImage
                    src="/images/facilities/facility-smart-class.jpg"
                    alt="Interactive smart classroom at Hira Public School"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Stacked Bottom Stripes (KEWOL Board 3 Green/Blue Stack Motif) */}
            <div className="divide-y divide-white/15 border-t border-white/15 bg-[#061539]/60 text-xs">
              <div className="flex items-center justify-between px-6 py-3 sm:px-10">
                <span className="font-bold text-[#FDD635]">
                  01 · Multi-Board Primary Curriculum (CBSE · ICSE · WBBSE)
                </span>
                <span className="text-[#AAD2FF]">Pre-KG to Class 5</span>
              </div>
              <div className="flex items-center justify-between px-6 py-3 sm:px-10">
                <span className="font-bold text-white">
                  02 · Islamic Smart Classrooms &amp; Daily Sunnah Manners
                </span>
                <span className="text-[#AAD2FF]">Audio-Visual Smart Boards</span>
              </div>
              <div className="flex items-center justify-between px-6 py-3 sm:px-10">
                <span className="font-bold text-white">
                  03 · Optional School Transport &amp; Daily Fruit Nutrition
                </span>
                <span className="text-[#AAD2FF]">Dhantola &amp; Islampur Routes</span>
              </div>
            </div>
          </div>

          {/* KEWOL Board 3 Bottom Section: 2-Column Pill-Action Class Matrix */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
                  Class-Wise Admission Guides · 11 Levels
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#333542]">
                  Choose the Right Class for Your Child
                </h2>
                <div className="mt-2 flex items-center gap-2 text-[#0011C4]">
                  <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                  <span className="h-0.5 w-8 bg-[#0011C4]" />
                </div>
              </div>
              <Link
                href="#enquiry-form"
                className="inline-flex items-center gap-2 self-start rounded-full bg-[#0011C4] px-5 py-2.5 text-xs font-bold text-white"
              >
                <span>Jump to Enquiry Form</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {CLASS_PAGES.map((cls, idx) => {
                const isFeatured = idx === 2; // Nursery highlighted in Deep Blue like KEWOL Board 3 reference
                return (
                  <Link
                    key={cls.slug}
                    href={`/admissions/${cls.slug}`}
                    data-kewol-card
                    className={`group flex items-center justify-between gap-4 rounded-xl border px-5 py-4 transition-all ${
                      isFeatured
                        ? "border-[#0011C4] bg-[#0011C4] text-white shadow-md"
                        : "border-[#D6E4F5] bg-[#F8FAFF] text-[#333542] hover:border-[#0011C4] hover:bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`font-display text-base font-bold sm:text-lg ${
                            isFeatured ? "text-white" : "text-[#333542]"
                          }`}
                        >
                          {cls.grade}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            isFeatured
                              ? "bg-[#FDD635] text-[#333542]"
                              : "bg-[#EAF3FF] text-[#0011C4]"
                          }`}
                        >
                          {cls.ageRange}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs ${
                          isFeatured ? "text-[#AAD2FF]" : "text-[#5B6073]"
                        }`}
                      >
                        {cls.stage}
                        {cls.monthlyFee
                          ? ` · Tuition ₹${cls.monthlyFee.tuition}/mo`
                          : cls.sessionCharge
                            ? ` · Kit Subtotal ₹${cls.sessionCharge.subtotal.toLocaleString("en-IN")}`
                            : ""}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                        isFeatured
                          ? "bg-white text-[#0011C4]"
                          : "border border-[#0011C4]/30 bg-white text-[#0011C4] group-hover:bg-[#0011C4] group-hover:text-white"
                      }`}
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process with KEWOL Vertical Accent Hairlines */}
      <section className="bg-[#F8FAFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
            How to Apply
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#333542]">
            4-Step Admission Process
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((item) => (
              <div
                key={item.step}
                data-kewol-card
                className="border-l-2 border-[#0011C4] bg-white p-6 shadow-2xs"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0011C4] font-wordmark text-base font-bold text-[#FDD635]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#333542]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5B6073]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Class-Wise Eligibility */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
            Class-Wise Guidelines
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#333542]">
            Eligibility &amp; Required Documents
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#5B6073]">
            Original documents are verified at the school office during admission. Exact
            cut-off dates for Pre-KG and Pre-Nursery are confirmed by the school office.
          </p>
          <div className="mt-8">
            <EligibilityMatrix />
          </div>
        </div>
      </section>

      {/* Complete Inline 2027 Fee Structure Details */}
      <section id="fee-structure" className="bg-[#F8FAFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
              Academic Year 2027
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#333542]">
              Complete 2027 Fee Structure Details
            </h2>
            <p className="mt-1 text-sm text-[#5B6073]">
              Official 2027 published fees for Pre-KG through Class 4 are listed transparently below; Class 5 (5th Standard) fee details are confirmed by the school office.
            </p>
          </div>

          <div
            data-kewol-card
            className="kewol-chamfer-tr mt-8 flex flex-col justify-between gap-4 rounded-tl-xl rounded-bl-xl bg-[#0011C4] p-6 text-white sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-xs font-bold tracking-wider text-[#FDD635] uppercase">
                One-Time Admission Fee
              </p>
              <p className="mt-1 text-sm text-[#E2ECFF]">
                New Admission Fee (One-Time) — separate from monthly fees and not included in
                any monthly total.
              </p>
            </div>
            <p className="font-wordmark text-4xl font-extrabold text-[#FDD635]">
              ₹{ONE_TIME_ADMISSION_FEE.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div
              data-kewol-card
              className="overflow-hidden rounded-xl border border-[#D6E4F5] bg-white shadow-xs"
            >
              <div className="border-b border-[#D6E4F5] bg-[#EAF3FF] px-5 py-4">
                <h3 className="font-display text-lg font-bold text-[#0011C4]">
                  Monthly Tuition &amp; Vehicle Fees
                </h3>
                <p className="text-xs text-[#5B6073]">Paid every month</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0011C4] text-white">
                      <th className="px-4 py-3 font-semibold">Class</th>
                      <th className="px-4 py-3 font-semibold">Tuition</th>
                      <th className="px-4 py-3 font-semibold">Vehicle</th>
                      <th className="px-4 py-3 font-semibold">Total Monthly</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D6E4F5]">
                    {MONTHLY_FEE_TABLE.map((row) => (
                      <tr key={row.grade} className="hover:bg-[#F0F6FF]">
                        <td className="px-4 py-3 font-bold text-[#333542]">{row.grade}</td>
                        <td className="px-4 py-3">₹{row.tuition.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3">₹{row.vehicle.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3 font-bold text-[#0011C4]">
                          ₹{row.totalMonthly.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div
              data-kewol-card
              className="overflow-hidden rounded-xl border border-[#D6E4F5] bg-white shadow-xs"
            >
              <div className="border-b border-[#D6E4F5] bg-[#EAF3FF] px-5 py-4">
                <h3 className="font-display text-lg font-bold text-[#0011C4]">
                  Part D · Textbook, Session &amp; Uniform Charges
                </h3>
                <p className="text-xs text-[#5B6073]">
                  Payment frequency &amp; Pre-KG/Pre-Nursery applicability confirmed by office
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0011C4] text-white">
                      <th className="px-4 py-3 font-semibold">Class</th>
                      <th className="px-4 py-3 font-semibold">Textbooks</th>
                      <th className="px-4 py-3 font-semibold">Session</th>
                      <th className="px-4 py-3 font-semibold">Uniform</th>
                      <th className="px-4 py-3 font-semibold">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D6E4F5]">
                    {SESSION_CHARGES_TABLE.map((row) => (
                      <tr key={row.grade} className="hover:bg-[#F0F6FF]">
                        <td className="px-4 py-3 font-bold text-[#333542]">{row.grade}</td>
                        <td className="px-4 py-3">₹{row.textbook.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3">₹{row.session.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3">₹{row.uniform.toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3 font-bold text-[#0011C4]">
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
            <div
              data-kewol-card
              className="overflow-hidden rounded-xl border border-[#D6E4F5] bg-white shadow-xs lg:col-span-5"
            >
              <div className="border-b border-[#D6E4F5] bg-[#EAF3FF] px-5 py-3.5">
                <h3 className="font-display text-lg font-bold text-[#0011C4]">
                  Part E · Additional Charges
                </h3>
              </div>
              <table className="w-full border-collapse text-sm">
                <tbody className="divide-y divide-[#D6E4F5]">
                  {ADDITIONAL_CHARGES.map((c) => (
                    <tr key={c.item}>
                      <td className="px-5 py-2.5 text-[#333542]">{c.item}</td>
                      <td className="px-5 py-2.5 text-right font-semibold text-[#0011C4]">
                        ₹{c.amount}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#EAF3FF] font-bold text-[#0011C4]">
                    <td className="px-5 py-3">Total Additional Charges</td>
                    <td className="px-5 py-3 text-right">₹{ADDITIONAL_CHARGES_TOTAL}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div
              data-kewol-card
              className="flex flex-col justify-center rounded-xl border border-[#FDD635]/50 bg-[#FFF8D6] p-6 lg:col-span-7"
            >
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
      <section id="downloads" className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
            Printable Resources
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#333542] sm:text-3xl">
            Brochure &amp; Official Documents Download
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BROCHURE_DOWNLOADS.map((doc) => (
              <div
                key={doc.title}
                data-kewol-card
                className="flex flex-col justify-between border-l-2 border-[#0011C4] bg-[#F8FAFF] p-5 shadow-2xs"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[#333542]">
                    {doc.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5B6073]">
                    {doc.desc}
                  </p>
                </div>
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 self-start rounded-full bg-[#0011C4] px-4 py-2 text-xs font-bold text-white hover:bg-[#000E9E]"
                >
                  <FileDown className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
