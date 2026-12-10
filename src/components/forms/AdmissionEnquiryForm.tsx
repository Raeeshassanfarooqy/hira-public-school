"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CalendarCheck, CheckCircle2, Loader2 } from "lucide-react";
import { GRADE_OPTIONS } from "@/data/admissions";
import { SCHOOL_INFO } from "@/data/school";

interface EnquiryState {
  enquiryType: "Admission Enquiry" | "Campus Visit Request";
  academicYear: string;
  grade: string;
  studentName: string;
  dob: string;
  parentName: string;
  phone: string;
  email: string;
  city: string;
  message: string;
}

interface AdmissionEnquiryFormProps {
  defaultGrade?: string;
}

export function AdmissionEnquiryForm({ defaultGrade = "Pre-KG" }: AdmissionEnquiryFormProps) {
  const searchParams = useSearchParams();
  const isVisitQuery = searchParams.get("visit") === "1";

  const makeInitial = (visitMode: boolean): EnquiryState => ({
    enquiryType: visitMode ? "Campus Visit Request" : "Admission Enquiry",
    academicYear: "2027-2028",
    grade: GRADE_OPTIONS.includes(defaultGrade) ? defaultGrade : "Pre-KG",
    studentName: "",
    dob: "",
    parentName: "",
    phone: "",
    email: "",
    city: "",
    message: visitMode ? "Preferred campus visit date: " : "",
  });

  const [form, setForm] = useState<EnquiryState>(() => makeInitial(isVisitQuery));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    studentName: string;
    grade: string;
    academicYear: string;
    parentName: string;
    phone: string;
    dob: string;
    city: string;
    applicantEmail: string;
    enquiryType: string;
    applicantEmailSent: boolean;
  } | null>(null);

  useEffect(() => {
    if (isVisitQuery) {
      setForm((prev) => ({
        ...prev,
        enquiryType: "Campus Visit Request",
        message: prev.message || "Preferred campus visit date: ",
      }));
    }
  }, [isVisitQuery]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your enquiry.");
      } else {
        setReceipt({
          referenceId: data.referenceId,
          studentName: form.studentName,
          grade: form.grade,
          academicYear: form.academicYear,
          parentName: form.parentName,
          phone: form.phone,
          dob: form.dob,
          city: form.city,
          applicantEmail: form.email.trim(),
          enquiryType: form.enquiryType,
          applicantEmailSent: Boolean(data.notifications?.applicantEmailSent),
        });
        setForm(makeInitial(false));
      }
    } catch {
      setError("Network error while submitting. Please call our admission helpline directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    const mailtoSubject = encodeURIComponent(
      `[${receipt.referenceId}] ${receipt.enquiryType} — ${receipt.studentName} (${receipt.grade})`
    );
    const mailtoBody = encodeURIComponent(
      [
        `Reference ID: ${receipt.referenceId}`,
        `Academic Year: ${receipt.academicYear}`,
        `Grade: ${receipt.grade}`,
        `Student Name: ${receipt.studentName}`,
        `Date of Birth: ${receipt.dob}`,
        `Parent / Guardian: ${receipt.parentName}`,
        `Phone: ${receipt.phone}`,
        `Email: ${receipt.applicantEmail || "Not provided"}`,
        `Address: ${receipt.city}`,
      ].join("\n")
    );

    return (
      <div
        role="status"
        className="rounded-xl border border-emerald/30 bg-emerald-soft p-6 text-center sm:p-8"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl font-bold text-navy">
          Enquiry Received — {receipt.referenceId}
        </h3>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink">
          Thank you for submitting an enquiry for <strong>{receipt.studentName}</strong> ({receipt.grade}, {receipt.academicYear}).
          {receipt.applicantEmail ? (
            <>
              {" "}
              {receipt.applicantEmailSent
                ? "An auto-reply confirmation has been sent to "
                : "A confirmation copy has been queued for "}
              <strong>{receipt.applicantEmail}</strong>.
            </>
          ) : null}
        </p>

        <dl className="mx-auto mt-5 grid max-w-md grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-border bg-white p-4 text-left text-xs">
          <div>
            <dt className="font-semibold text-ink-muted">Parent / Guardian</dt>
            <dd className="font-bold text-ink">{receipt.parentName}</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-muted">Phone</dt>
            <dd className="font-bold text-ink">{receipt.phone}</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-muted">Class</dt>
            <dd className="font-bold text-ink">{receipt.grade}</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-muted">Address</dt>
            <dd className="font-bold text-ink">{receipt.city}</dd>
          </div>
        </dl>

        <p className="mx-auto mt-4 max-w-lg text-xs text-ink-muted">
          For immediate campus visit scheduling, call{" "}
          <a href={`tel:+${SCHOOL_INFO.phones[0].raw}`} className="font-bold text-emerald underline">
            {SCHOOL_INFO.phones[0].display}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${SCHOOL_INFO.email}`} className="font-bold text-navy underline">
            {SCHOOL_INFO.email}
          </a>
          .
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-light"
          >
            Submit Another Enquiry
          </button>
          <a
            href={`mailto:${SCHOOL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
            className="rounded-md border border-navy/30 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-surface-muted"
          >
            Email Copy to School
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {error}
        </div>
      )}

      {/* Enquiry Purpose Toggle */}
      <div className="flex flex-wrap gap-2">
        {(["Admission Enquiry", "Campus Visit Request"] as const).map((kind) => (
          <button
            key={kind}
            type="button"
            onClick={() => setForm({ ...form, enquiryType: kind })}
            aria-pressed={form.enquiryType === kind}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition-colors ${
              form.enquiryType === kind
                ? "bg-navy text-white"
                : "border border-border bg-surface-muted text-ink-muted hover:text-navy"
            }`}
          >
            {kind === "Campus Visit Request" && (
              <CalendarCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            )}
            <span>{kind}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="academicYear" className="block text-xs font-bold text-navy uppercase">
            Academic Year *
          </label>
          <select
            id="academicYear"
            required
            value={form.academicYear}
            onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          >
            <option value="2026-2027">2026–2027</option>
            <option value="2027-2028">2027–2028</option>
          </select>
        </div>

        <div>
          <label htmlFor="grade" className="block text-xs font-bold text-navy uppercase">
            Grade Applying For *
          </label>
          <select
            id="grade"
            required
            value={form.grade}
            onChange={(e) => setForm({ ...form, grade: e.target.value })}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          >
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="studentName" className="block text-xs font-bold text-navy uppercase">
            Student Full Name *
          </label>
          <input
            id="studentName"
            type="text"
            required
            placeholder="e.g. Ayaan Rahman"
            value={form.studentName}
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="dob" className="block text-xs font-bold text-navy uppercase">
            Date of Birth *
          </label>
          <input
            id="dob"
            type="date"
            required
            value={form.dob}
            onChange={(e) => setForm({ ...form, dob: e.target.value })}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="parentName" className="block text-xs font-bold text-navy uppercase">
            Parent / Guardian Name *
          </label>
          <input
            id="parentName"
            type="text"
            required
            placeholder="Full name of parent or guardian"
            value={form.parentName}
            onChange={(e) => setForm({ ...form, parentName: e.target.value })}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-bold text-navy uppercase">
            Mobile / WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            placeholder="+91 98XXXXXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-xs font-bold text-navy uppercase">
            Email for Instant Confirmation (Optional)
          </label>
          <input
            id="email"
            type="email"
            placeholder="parent@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="city" className="block text-xs font-bold text-navy uppercase">
            Village / Town / Address *
          </label>
          <input
            id="city"
            type="text"
            required
            placeholder="e.g. Dhantola, Islampur"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-bold text-navy uppercase">
          Preferred Visit Date / Transport Note (Optional)
        </label>
        <textarea
          id="message"
          rows={3}
          placeholder="Let us know if you need school transport details or would like to book a campus visit."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-sweep btn-sweep-emerald inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald px-6 py-3.5 text-sm font-bold text-white disabled:opacity-60 sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <span>Submit Admission Enquiry</span>
            <ArrowRight className="icon-glide h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
