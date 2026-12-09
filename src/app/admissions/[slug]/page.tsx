import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FileDown, PhoneCall } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { ClassAccordion } from "@/components/admissions/ClassAccordion";
import { AdmissionEnquiryForm } from "@/components/forms/AdmissionEnquiryForm";
import { CLASS_PAGES } from "@/data/admissions";
import { SCHOOL_INFO } from "@/data/school";

export function generateStaticParams() {
  return CLASS_PAGES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = CLASS_PAGES.find((c) => c.slug === slug);
  if (!detail) return { title: "Class Admission" };
  return {
    title: `Admission — ${detail.grade}`,
    description: `Eligibility, 2027 fee details, required documents, and online enquiry for ${detail.grade} (${detail.ageRange}) at Hira Public School, Islampur.`,
  };
}

export default async function ClassAdmissionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = CLASS_PAGES.find((c) => c.slug === slug);
  if (!detail) notFound();

  return (
    <>
      <PageBanner
        eyebrow={`Admissions Open · ${detail.stage}`}
        title={`Admission — ${detail.grade}`}
        subtitle={detail.overview}
        breadcrumb={`Admissions / ${detail.grade}`}
      />

      {/* Details + Sticky Sidebar (modeled on premierschool.in/admission/nursery) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_17rem] lg:gap-14">
          <div className="space-y-8">
            <div>
              <p className="text-xs font-bold tracking-widest text-emerald uppercase">
                Class Guidelines &amp; Fee Breakdown
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy">
                Everything You Need for {detail.grade}
              </h2>
            </div>

            <ClassAccordion detail={detail} />

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SCHOOL_INFO.documents.feeStructure}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sweep btn-sweep-navy inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-xs font-bold text-white"
              >
                <FileDown className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Download Full 2027 Fee PDF</span>
              </a>
              <a
                href={SCHOOL_INFO.documents.prospectus}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sweep btn-sweep-outline inline-flex items-center gap-2 rounded-md border border-navy px-5 py-3 text-xs font-bold text-navy"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>School Prospectus PDF</span>
              </a>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside aria-label="Other Classes">
            <div className="rounded-xl border border-border bg-surface-muted p-5 lg:sticky lg:top-32">
              <h3 className="font-display text-base font-bold text-navy">Other Classes</h3>
              <ul className="mt-3 divide-y divide-border/70 text-sm">
                {CLASS_PAGES.map((c) => {
                  const isCurrent = c.slug === detail.slug;
                  return (
                    <li key={c.slug}>
                      <Link
                        href={`/admissions/${c.slug}`}
                        className={`flex items-center justify-between py-2.5 transition-colors duration-200 ${
                          isCurrent
                            ? "font-bold text-[#167B7B]"
                            : "text-ink-muted hover:text-navy"
                        }`}
                      >
                        <span>{c.grade}</span>
                        <span className="text-xs">{c.ageRange}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Pre-filled Enquiry Form */}
      <section id="enquiry-form" className="bg-surface-warm py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-widest text-emerald uppercase">
                Apply for {detail.grade}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy">
                Admission Enquiry Form
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Submit your child&rsquo;s details for {detail.grade}. Our admission office
                will get in touch to schedule a campus interaction.
              </p>
              <div className="mt-6 space-y-2 rounded-xl border border-border bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-navy">
                  <PhoneCall className="h-4 w-4 text-emerald" aria-hidden="true" />
                  <span>Direct Helplines</span>
                </div>
                {SCHOOL_INFO.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:+${p.raw}`}
                    className="block text-sm font-medium text-emerald-dark hover:underline"
                  >
                    {p.display}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
              <Suspense fallback={<div className="py-12 text-center text-sm text-ink-muted">Loading enquiry form...</div>}>
                <AdmissionEnquiryForm defaultGrade={detail.grade} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
