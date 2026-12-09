import type { Metadata } from "next";
import { AlertCircle, CheckCircle2, FileDown } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import {
  DISCLOSURE_DOCUMENTS,
  GENERAL_INFO_ROWS,
  RESULT_ACADEMICS_ROWS,
  STAFF_INFRASTRUCTURE_ROWS,
} from "@/data/disclosure";

export const metadata: Metadata = {
  title: "Mandatory Public Disclosure",
  description:
    "Institutional transparency and mandatory public disclosure record for Hira Public School, Dhantola, Islampur, West Bengal.",
};

export default function MandatoryDisclosurePage() {
  return (
    <>
      <PageBanner
        eyebrow="Institutional Transparency"
        title="Mandatory Public Disclosure"
        subtitle="Structured public disclosure record for Hira Public School. Verified records and official PDFs are linked directly; unsubmitted statutory records are transparently marked pending."
        breadcrumb="Mandatory Disclosure"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          <div className="flex items-start gap-3 rounded-xl border border-gold/40 bg-gold-soft p-5 text-sm text-amber-950">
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
          <div className="overflow-hidden rounded-xl border border-border bg-white shadow-xs">
            <div className="border-b border-border bg-navy px-6 py-4 text-white">
              <h2 className="font-display text-xl font-bold">A. General Information</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-muted text-navy">
                    <th className="w-16 px-5 py-3 font-bold">Sl.</th>
                    <th className="px-5 py-3 font-bold">Information</th>
                    <th className="px-5 py-3 font-bold">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {GENERAL_INFO_ROWS.map((row) => (
                    <tr key={row.sl} className="hover:bg-surface-muted/60">
                      <td className="px-5 py-3.5 font-semibold text-ink-muted">{row.sl}</td>
                      <td className="px-5 py-3.5 font-semibold text-navy">{row.label}</td>
                      <td className="px-5 py-3.5">
                        {row.verified ? (
                          <span className="text-ink">{row.value}</span>
                        ) : (
                          <span className="inline-block rounded bg-gold-soft px-2.5 py-0.5 text-xs font-semibold text-amber-900">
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
          <div className="overflow-hidden rounded-xl border border-border bg-white shadow-xs">
            <div className="border-b border-border bg-navy px-6 py-4 text-white">
              <h2 className="font-display text-xl font-bold">B. Documents &amp; Information</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-muted text-navy">
                    <th className="w-16 px-5 py-3 font-bold">Sl.</th>
                    <th className="px-5 py-3 font-bold">Document / Certificate</th>
                    <th className="px-5 py-3 font-bold">Status</th>
                    <th className="px-5 py-3 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {DISCLOSURE_DOCUMENTS.map((doc) => (
                    <tr key={doc.sl} className="hover:bg-surface-muted/60">
                      <td className="px-5 py-4 font-semibold text-ink-muted">{doc.sl}</td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-navy">{doc.title}</p>
                        <p className="mt-0.5 text-xs text-ink-muted">{doc.notes}</p>
                      </td>
                      <td className="px-5 py-4">
                        {doc.status === "Available" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-0.5 text-xs font-bold text-emerald-dark">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Verified PDF
                          </span>
                        )}
                        {doc.status === "Template Available" && (
                          <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-navy">
                            Template PDF
                          </span>
                        )}
                        {doc.status === "Pending Office Upload" && (
                          <span className="inline-block rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold text-amber-900">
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
                            className="inline-flex items-center gap-1.5 rounded-md bg-navy px-3.5 py-2 text-xs font-bold text-white hover:bg-navy-light"
                          >
                            <FileDown className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                            <span>View / Download PDF</span>
                          </a>
                        ) : (
                          <span className="text-xs text-ink-muted">Awaiting office file</span>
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
            <div className="overflow-hidden rounded-xl border border-border bg-white shadow-xs">
              <div className="border-b border-border bg-navy px-6 py-4 text-white">
                <h2 className="font-display text-xl font-bold">C. Result &amp; Academics</h2>
              </div>
              <table className="w-full border-collapse text-left text-sm">
                <tbody className="divide-y divide-border">
                  {RESULT_ACADEMICS_ROWS.map((row) => (
                    <tr key={row.sl}>
                      <td className="px-5 py-3.5 font-semibold text-navy">{row.label}</td>
                      <td className="px-5 py-3.5 text-ink-muted">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-white shadow-xs">
              <div className="border-b border-border bg-navy px-6 py-4 text-white">
                <h2 className="font-display text-xl font-bold">D. Staff &amp; Infrastructure</h2>
              </div>
              <table className="w-full border-collapse text-left text-sm">
                <tbody className="divide-y divide-border">
                  {STAFF_INFRASTRUCTURE_ROWS.map((row) => (
                    <tr key={row.sl}>
                      <td className="px-5 py-3.5 font-semibold text-navy">{row.label}</td>
                      <td className="px-5 py-3.5 text-ink-muted">{row.value}</td>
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
