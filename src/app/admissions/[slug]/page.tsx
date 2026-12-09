import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, PhoneCall } from "lucide-react";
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
              <p className="text-xs font-bold tracking-widest text-[#167B7B] uppercase">
                Class Guidelines &amp; Fee Breakdown
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#035B7B]">
                Everything You Need for {detail.grade}
              </h2>
            </div>

            <ClassAccordion detail={detail} />

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#enquiry-form"
                className="btn-sweep btn-sweep-gold inline-flex items-center gap-2 rounded-md bg-[#FFAA00] px-5 py-3 text-xs font-bold text-[#041B26]"
              >
                <span>Enquire for {detail.grade}</span>
                <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/admissions#downloads"
                className="text-xs font-bold text-[#035B7B] underline hover:text-[#167B7B]"
              >
                Download Prospectus &amp; Fee Brochure
              </Link>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside aria-label="Other Classes">
            <div className="rounded-xl border border-[#D7E6EC] bg-[#F3F9FB] p-5 lg:sticky lg:top-28">
              <h3 className="font-display text-base font-bold text-[#035B7B]">Other Classes</h3>
              <ul className="mt-3 divide-y divide-[#D7E6EC] text-sm">
                {CLASS_PAGES.map((c) => {
                  const isCurrent = c.slug === detail.slug;
                  return (
                    <li key={c.slug}>
                      <Link
                        href={`/admissions/${c.slug}`}
                        className={`flex items-center justify-between py-2.5 transition-colors duration-200 ${
                          isCurrent
                            ? "font-bold text-[#167B7B]"
                            : "text-[#486575] hover:text-[#035B7B]"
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
      <section id="enquiry-form" className="bg-[#ECF7F7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-widest text-[#167B7B] uppercase">
                Apply for {detail.grade}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#035B7B]">
                Admission Enquiry Form
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#486575]">
                Submit your child&rsquo;s details for {detail.grade}. Our admission office
                will get in touch to schedule a campus interaction.
              </p>
              <div className="mt-6 space-y-2 rounded-xl border border-[#D7E6EC] bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#035B7B]">
                  <PhoneCall className="h-4 w-4 text-[#167B7B]" aria-hidden="true" />
                  <span>Direct Helplines</span>
                </div>
                {SCHOOL_INFO.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:+${p.raw}`}
                    className="block text-sm font-medium text-[#167B7B] hover:underline"
                  >
                    {p.display}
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
