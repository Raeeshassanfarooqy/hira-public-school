import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <div className="mx-auto max-w-xl px-4">
        <p className="text-xs font-bold tracking-widest text-emerald uppercase">404 Error</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-navy">Page Not Found</h1>
        <p className="mt-3 text-base text-ink-muted">
          The page you are looking for may have moved. Please return to the Hira Public
          School homepage or contact our office.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-navy-light"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-bold text-navy hover:bg-surface-muted"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
