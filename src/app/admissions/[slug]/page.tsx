import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, ChevronUp } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { ClassAccordion } from "@/components/admissions/ClassAccordion";
import { AdmissionEnquiryForm } from "@/components/forms/AdmissionEnquiryForm";
import { CLASS_PAGES } from "@/data/admissions";
import { buildPageMetadata } from "@/lib/seo";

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
  return buildPageMetadata({
    title: `Admission — ${detail.grade}`,
    description: `Eligibility, 2027 fee details, required documents, and online enquiry for ${detail.grade} (${detail.ageRange}) at Hira Public School, Dhantola, Islampur.`,
    path: `/admissions/${detail.slug}`,
    keywords: [`${detail.grade} admission Islampur`, `${detail.grade} Dhantola school`],
  });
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

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_19rem] lg:gap-12">
          <div className="space-y-8">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
                Class Guidelines &amp; 2027 Fee Breakdown
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#333542]">
                Everything You Need for {detail.grade}
              </h2>
              <div className="mt-2 flex items-center gap-2 text-[#0011C4]">
                <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span className="h-0.5 w-8 bg-[#0011C4]" />
              </div>
            </div>

            <ClassAccordion detail={detail} />

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#0011C4] px-6 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#000E9E]"
              >
                <span>Enquire for {detail.grade}</span>
                <ArrowRight className="h-4 w-4 text-[#FDD635]" aria-hidden="true" />
              </Link>
              <Link
                href="/admissions#downloads"
                className="text-xs font-bold text-[#0011C4] underline"
              >
                Download Prospectus &amp; 2027 Fee Brochure
              </Link>
            </div>
          </div>

          {/* KEWOL Pill-Action Class Switcher Sidebar */}
          <aside aria-label="Other Classes">
            <div
              data-kewol-card
              className="rounded-2xl border border-[#D6E4F5] bg-[#F8FAFF] p-5 lg:sticky lg:top-24"
            >
              <h3 className="font-display text-base font-extrabold text-[#0011C4]">
                All 11 Admission Levels
              </h3>
              <ul className="mt-3 space-y-2 text-xs">
                {CLASS_PAGES.map((c) => {
                  const isCurrent = c.slug === detail.slug;
                  return (
                    <li key={c.slug}>
                      <Link
                        href={`/admissions/${c.slug}`}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 font-bold transition-colors ${
                          isCurrent
                            ? "bg-[#0011C4] text-white"
                            : "bg-white text-[#333542] hover:bg-[#EAF3FF] hover:text-[#0011C4]"
                        }`}
                      >
                        <span>{c.grade}</span>
                        <span
                          className={`text-[11px] ${
                            isCurrent ? "text-[#FDD635]" : "text-[#5B6073]"
                          }`}
                        >
                          {c.ageRange}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Pre-filled Enquiry Form (Direct Helplines Box Kept Removed) */}
      <section id="enquiry-form" className="bg-[#EAF3FF]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
                Apply for {detail.grade}
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#333542]">
                Admission Enquiry Form
              </h2>
              <div className="mt-2 flex items-center gap-2 text-[#0011C4]">
                <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span className="h-0.5 w-8 bg-[#0011C4]" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5B6073]">
                Submit your child&rsquo;s details for {detail.grade}. Our admission office
                will get in touch to schedule a campus interaction.
              </p>
            </div>

            <div
              data-kewol-card
              className="rounded-2xl border border-[#D6E4F5] bg-white p-6 shadow-sm sm:p-8 lg:col-span-8"
            >
              <Suspense
                fallback={
                  <div className="py-12 text-center text-sm text-[#5B6073]">
                    Loading enquiry form...
                  </div>
                }
              >
                <AdmissionEnquiryForm defaultGrade={detail.grade} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
