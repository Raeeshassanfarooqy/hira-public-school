"use client";

import { useState } from "react";
import { ChevronDown, FileCheck2 } from "lucide-react";
import { ELIGIBILITY_MATRIX } from "@/data/admissions";

export function EligibilityMatrix() {
  const [openSlug, setOpenSlug] = useState<string>(ELIGIBILITY_MATRIX[0].slug);

  return (
    <div>
      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-border bg-white shadow-xs md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-navy text-white">
              <th className="px-5 py-3.5 font-semibold">Grade / Class</th>
              <th className="px-5 py-3.5 font-semibold">Stage</th>
              <th className="px-5 py-3.5 font-semibold">Age Guideline</th>
              <th className="px-5 py-3.5 font-semibold">Previous Class Requirement</th>
              <th className="px-5 py-3.5 font-semibold">Required Documents</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {ELIGIBILITY_MATRIX.map((row) => (
              <tr key={row.slug} className="hover:bg-surface-muted">
                <td className="px-5 py-4 font-bold text-navy">{row.grade}</td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      row.stage === "Pre-Primary"
                        ? "bg-gold-soft text-amber-900"
                        : "bg-emerald-soft text-emerald-dark"
                    }`}
                  >
                    {row.stage}
                  </span>
                </td>
                <td className="px-5 py-4 text-ink-muted">{row.minAge}</td>
                <td className="px-5 py-4 text-ink-muted">{row.previousRequirement}</td>
                <td className="px-5 py-4">
                  <ul className="space-y-1 text-xs text-ink">
                    {row.documents.map((doc) => (
                      <li key={doc} className="flex items-center gap-1.5">
                        <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-emerald" aria-hidden="true" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Accordions */}
      <div className="space-y-3 md:hidden">
        {ELIGIBILITY_MATRIX.map((row) => {
          const isOpen = openSlug === row.slug;
          return (
            <div key={row.slug} className="overflow-hidden rounded-lg border border-border bg-white">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenSlug(isOpen ? "" : row.slug)}
                className="flex w-full items-center justify-between px-4 py-3.5 text-left"
              >
                <div>
                  <p className="font-bold text-navy">{row.grade}</p>
                  <p className="text-xs text-ink-muted">
                    {row.stage} · {row.minAge}
                  </p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-navy transition-transform ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="space-y-2 border-t border-border bg-surface-muted px-4 py-3 text-sm">
                  <p>
                    <strong className="text-navy">Prerequisite:</strong>{" "}
                    <span className="text-ink-muted">{row.previousRequirement}</span>
                  </p>
                  <div>
                    <p className="font-semibold text-navy">Required Documents:</p>
                    <ul className="mt-1 space-y-1 text-xs text-ink-muted">
                      {row.documents.map((doc) => (
                        <li key={doc} className="flex items-center gap-1.5">
                          <FileCheck2 className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
