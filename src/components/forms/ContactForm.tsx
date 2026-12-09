"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please complete all required fields.");
      } else {
        setReferenceId(data.referenceId);
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setError("Network error while sending message.");
    } finally {
      setSubmitting(false);
    }
  }

  if (referenceId) {
    return (
      <div role="status" className="rounded-xl border border-emerald/30 bg-emerald-soft p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald" aria-hidden="true" />
        <h3 className="mt-3 font-display text-xl font-bold text-navy">
          Message Sent ({referenceId})
        </h3>
        <p className="mt-2 text-sm text-ink-muted">
          Thank you for reaching out to Hira Public School. Our office team will connect with you shortly.
        </p>
        <button
          type="button"
          onClick={() => setReferenceId(null)}
          className="mt-4 rounded-md bg-navy px-4 py-2 text-xs font-bold text-white"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-2.5 text-sm text-red-800">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold text-navy uppercase">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-bold text-navy uppercase">
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold text-navy uppercase">
            Email (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className="block text-xs font-bold text-navy uppercase">
            Subject
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          >
            <option>General Enquiry</option>
            <option>Admissions &amp; Fee Structure</option>
            <option>Campus Visit Request</option>
            <option>Transport / Vehicle Route</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-bold text-navy uppercase">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-light disabled:opacity-60"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{submitting ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
