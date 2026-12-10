"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ClassDetail, ONE_TIME_ADMISSION_FEE, ADDITIONAL_CHARGES_TOTAL } from "@/data/admissions";

interface ClassAccordionProps {
  detail: ClassDetail;
}

export function ClassAccordion({ detail }: ClassAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = [
    {
      title: "Eligibility Criteria & Documents",
      content: (
        <div className="space-y-4 text-sm text-ink-muted">
          <div>
            <p className="font-bold text-navy">Eligibility</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5">
              {detail.eligibilityCriteria.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-navy">Required Documents</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5">
              {detail.documentsRequired.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: "2027 Fee Structure Breakdown",
      content: (
        <div className="space-y-3 text-sm text-ink-muted">
          <div className="flex items-center justify-between rounded-md bg-surface-muted px-3.5 py-2.5">
            <span className="font-semibold text-navy">New Admission Fee (One-Time)</span>
            <span className="font-bold text-emerald-dark">
              ₹{ONE_TIME_ADMISSION_FEE.toLocaleString("en-IN")}
            </span>
          </div>

          {detail.monthlyFee ? (
            <div className="rounded-md border border-border p-3.5">
              <p className="font-bold text-navy">Monthly Fees ({detail.monthlyFee.grade})</p>
              <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <span className="block text-ink-muted">Tuition</span>
                  <strong className="text-navy">₹{detail.monthlyFee.tuition}</strong>
                </div>
                <div>
                  <span className="block text-ink-muted">Vehicle</span>
                  <strong className="text-navy">₹{detail.monthlyFee.vehicle}</strong>
                </div>
                <div>
                  <span className="block text-ink-muted">Total / Month</span>
                  <strong className="text-emerald-dark">₹{detail.monthlyFee.totalMonthly}</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-md border border-border bg-surface-muted p-3.5 text-xs">
              <p className="font-bold text-navy">Monthly Tuition &amp; Vehicle Fees</p>
              <p className="mt-1 text-ink-muted">
                {detail.slug === "class-5"
                  ? "Class 5 (5th Standard) monthly tuition and optional vehicle fee details are confirmed directly by the school office (+91 81578 06792)."
                  : "Monthly schedule is listed under Pre-KG (₹1,100/mo) and KG (₹1,150/mo) in the 2027 Fee Structure; exact applicability is confirmed by the school office."}
              </p>
            </div>
          )}

          {detail.sessionCharge ? (
            <div className="rounded-md border border-border p-3.5">
              <p className="font-bold text-navy">
                Textbook, Session &amp; Uniform ({detail.sessionCharge.grade})
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                <div>
                  <span className="block text-ink-muted">Textbooks</span>
                  <strong className="text-navy">₹{detail.sessionCharge.textbook}</strong>
                </div>
                <div>
                  <span className="block text-ink-muted">Session</span>
                  <strong className="text-navy">₹{detail.sessionCharge.session}</strong>
                </div>
                <div>
                  <span className="block text-ink-muted">Uniform</span>
                  <strong className="text-navy">₹{detail.sessionCharge.uniform}</strong>
                </div>
                <div>
                  <span className="block text-ink-muted">Subtotal</span>
                  <strong className="text-emerald-dark">₹{detail.sessionCharge.subtotal}</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-md border border-border bg-surface-muted p-3.5 text-xs">
              <p className="font-bold text-navy">Textbook, Session &amp; Uniform Charges</p>
              <p className="mt-1 text-ink-muted">
                {detail.slug === "class-5"
                  ? "Class 5 (5th Standard) textbook, session, and uniform kit charges are confirmed directly by the school office (+91 81578 06792)."
                  : "Annual kit charges are listed under Pre-Nursery / Nursery (Subtotal ₹5,000) in Part D; exact applicability is confirmed by the school office."}
              </p>
            </div>
          )}

          <p className="text-xs">
            Additional Charges (ID Card, Diary, Sports, Arts):{" "}
            <strong>₹{ADDITIONAL_CHARGES_TOTAL}</strong>. Applicability and payment frequency
            are confirmed by the school office.
          </p>
        </div>
      ),
    },
    {
      title: "Age Criteria & Important Dates",
      content: (
        <div className="space-y-3 text-sm text-ink-muted">
          <p>
            <strong className="text-navy">Recommended Age Window:</strong> {detail.ageRange}
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            {detail.importantDates.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.title}
            style={isOpen ? { boxShadow: "var(--shadow-raised)" } : undefined}
            className="rounded-xl border border-border border-l-[3px] border-l-navy bg-white transition-shadow duration-300 hover:shadow-[var(--shadow-raised)]"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span
                className={`font-display text-base font-bold transition-colors duration-300 sm:text-lg ${
                  isOpen ? "text-navy" : "text-ink group-hover:text-navy"
                }`}
              >
                {item.title}
              </span>
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#FDD635] bg-[#FFF8D6] text-[#333542]"
                    : "border-border text-ink-muted group-hover:border-[#FDD635] group-hover:text-[#333542]"
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>

            <div className="accordion-panel" data-open={isOpen ? "true" : "false"}>
              <div>
                <div className="border-t border-border/70 px-5 pt-4 pb-5">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
