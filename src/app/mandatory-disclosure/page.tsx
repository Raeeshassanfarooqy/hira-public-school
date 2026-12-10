import type { Metadata } from "next";
import { AlertCircle, CheckCircle2, FileDown } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import {
  DISCLOSURE_DOCUMENTS,
  GENERAL_INFO_ROWS,
  RESULT_ACADEMICS_ROWS,
  STAFF_INFRASTRUCTURE_ROWS,
} from "@/data/disclosure";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Mandatory Public Disclosure",
  description:
    "Institutional transparency and mandatory public disclosure record for Hira Public School (Pre-KG to Class 5 / 5th Standard), Dhantola, Islampur, West Bengal.",
  path: "/mandatory-disclosure",
});

export default function MandatoryDisclosurePage() {
  return (
    <>
      <PageBanner
        eyebrow="Institutional Transparency"
        title="Mandatory Public Disclosure"
        subtitle="Structured public disclosure record for Hira Public School. Verified records and official PDFs are linked directly; unsubmitted statutory records are transparently marked pending."
        breadcrumb="Mandatory Disclosure"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
          <div
            data-kewol-card
            className="flex items-start gap-3 rounded-xl border border-[#FDD635]/60 bg-[#FFF8D6] p-5 text-sm text-amber-950"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
            <div>
              <p className="font-bold">Verification Notice</p>
              <p className="mt-1">
                Only information directly verified from supplied school documents and official
                channels is published as confirmed. Statutory codes (UDISE, Affiliation/Registration
                No., and Safety Certificate PDFs) marked <strong>Pending Office Entry</strong>{" "}
                will be updated as soon as the school office uploads scanned originals.
              </p>
            </div>
          </div>

          {/* Section A */}
          <div
            data-kewol-card
            className="overflow-hidden rounded-xl border border-[#D6E4F5] bg-white shadow-xs"
          >
            <div className="border-b border-[#D6E4F5] bg-[#0011C4] px-6 py-4 text-white">
              <h2 className="font-display text-lg font-extrabold sm:text-xl">
                A. General Information
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D6E4F5] bg-[#EAF3FF] text-[#0011C4]">
                    <th className="w-16 px-5 py-3 font-bold">Sl.</th>
                    <th className="px-5 py-3 font-bold">Information</th>
                    <th className="px-5 py-3 font-bold">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D6E4F5]">
                  {GENERAL_INFO_ROWS.map((row) => (
                    <tr key={row.sl} className="hover:bg-[#F8FAFF]">
                      <td className="px-5 py-3.5 font-semibold text-[#5B6073]">{row.sl}</td>
                      <td className="px-5 py-3.5 font-semibold text-[#0011C4]">{row.label}</td>
                      <td className="px-5 py-3.5">
                        {row.verified ? (
                          <span className="text-[#333542]">{row.value}</span>
                        ) : (
                          <span className="inline-block rounded-full bg-[#FFF8D6] px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                            {row.value}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section B */}
          <div
            data-kewol-card
            className="overflow-hidden rounded-xl border border-[#D6E4F5] bg-white shadow-xs"
          >
            <div className="border-b border-[#D6E4F5] bg-[#0011C4] px-6 py-4 text-white">
              <h2 className="font-display text-lg font-extrabold sm:text-xl">
                B. Documents &amp; Information
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D6E4F5] bg-[#EAF3FF] text-[#0011C4]">
                    <th className="w-16 px-5 py-3 font-bold">Sl.</th>
                    <th className="px-5 py-3 font-bold">Document / Certificate</th>
                    <th className="px-5 py-3 font-bold">Status</th>
                    <th className="px-5 py-3 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D6E4F5]">
                  {DISCLOSURE_DOCUMENTS.map((doc) => (
                    <tr key={doc.sl} className="hover:bg-[#F8FAFF]">
                      <td className="px-5 py-4 font-semibold text-[#5B6073]">{doc.sl}</td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#333542]">{doc.title}</p>
                        <p className="mt-0.5 text-xs text-[#5B6073]">{doc.notes}</p>
                      </td>
                      <td className="px-5 py-4">
                        {doc.status === "Available" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF3FF] px-2.5 py-0.5 text-xs font-bold text-[#0011C4]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Verified PDF
                          </span>
                        )}
                        {doc.status === "Template Available" && (
                          <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-[#0011C4]">
                            Template PDF
                          </span>
                        )}
                        {doc.status === "Pending Office Upload" && (
                          <span className="inline-block rounded-full bg-[#FFF8D6] px-2.5 py-0.5 text-xs font-bold text-amber-900">
                            Pending Office Upload
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        {doc.pdfUrl ? (
                          <a
                            href={doc.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#0011C4] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#000E9E]"
                          >
                            <FileDown className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
                            <span>View / Download PDF</span>
                          </a>
                        ) : (
                          <span className="text-xs text-[#5B6073]">Awaiting office file</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section C & D */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div
              data-kewol-card
              className="overflow-hidden rounded-xl border border-[#D6E4F5] bg-white shadow-xs"
            >
              <div className="border-b border-[#D6E4F5] bg-[#0011C4] px-6 py-4 text-white">
                <h2 className="font-display text-lg font-extrabold">
                  C. Result &amp; Academics
                </h2>
              </div>
              <table className="w-full border-collapse text-left text-sm">
                <tbody className="divide-y divide-[#D6E4F5]">
                  {RESULT_ACADEMICS_ROWS.map((row) => (
                    <tr key={row.sl}>
                      <td className="px-5 py-3.5 font-semibold text-[#0011C4]">{row.label}</td>
                      <td className="px-5 py-3.5 text-[#5B6073]">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              data-kewol-card
              className="overflow-hidden rounded-xl border border-[#D6E4F5] bg-white shadow-xs"
            >
              <div className="border-b border-[#D6E4F5] bg-[#0011C4] px-6 py-4 text-white">
                <h2 className="font-display text-lg font-extrabold">
                  D. Staff &amp; Infrastructure
                </h2>
              </div>
              <table className="w-full border-collapse text-left text-sm">
                <tbody className="divide-y divide-[#D6E4F5]">
                  {STAFF_INFRASTRUCTURE_ROWS.map((row) => (
                    <tr key={row.sl}>
                      <td className="px-5 py-3.5 font-semibold text-[#0011C4]">{row.label}</td>
                      <td className="px-5 py-3.5 text-[#5B6073]">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
