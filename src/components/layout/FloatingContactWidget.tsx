"use client";

import { useEffect, useState } from "react";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";

type DialogMode = "call" | "whatsapp" | null;

export function FloatingContactWidget() {
  const [mode, setMode] = useState<DialogMode>(null);

  useEffect(() => {
    if (!mode) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMode(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode]);

  return (
    <>
      {/* Fixed Bottom-Right Floating Call & WhatsApp Buttons (modeled on bcareexc.com) */}
      <div
        role="group"
        aria-label="Contact admissions"
        className="fixed right-4 bottom-4 z-40 flex flex-col gap-2.5 sm:right-6 sm:bottom-6"
      >
        <button
          type="button"
          aria-label="Call Hira Public School admissions"
          aria-haspopup="dialog"
          onClick={() => setMode("call")}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-lg ring-2 ring-gold/70 transition-transform hover:scale-105 hover:bg-navy-light focus:outline-none focus-visible:ring-4 focus-visible:ring-gold"
        >
          <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-label="WhatsApp Hira Public School admissions"
          aria-haspopup="dialog"
          onClick={() => setMode("whatsapp")}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105 hover:bg-emerald-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-gold"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Department-Routing Modal */}
      {mode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="floating-contact-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-navy-dark/70 p-4 backdrop-blur-xs sm:items-center"
          onClick={() => setMode(null)}
        >
          <div
            className="dropdown-animate w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-widest text-emerald uppercase">
                  {mode === "call" ? "Direct Phone Desk" : "Instant WhatsApp Desk"}
                </p>
                <h2
                  id="floating-contact-title"
                  className="mt-1 font-display text-xl font-bold text-navy"
                >
                  {mode === "call"
                    ? "Call Hira Public School For"
                    : "WhatsApp Hira Public School For"}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close contact dialog"
                onClick={() => setMode(null)}
                className="rounded-md p-1.5 text-ink-muted hover:bg-surface-muted hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              {SCHOOL_INFO.phones.map((desk) => {
                const href =
                  mode === "call"
                    ? `tel:+${desk.raw}`
                    : `https://wa.me/${desk.raw}?text=${encodeURIComponent(
                        desk.whatsappPrompt
                      )}`;
                return (
                  <a
                    key={desk.raw}
                    href={href}
                    target={mode === "whatsapp" ? "_blank" : undefined}
                    rel={mode === "whatsapp" ? "noopener noreferrer" : undefined}
                    onClick={() => setMode(null)}
                    className="flex items-center justify-between rounded-xl border border-border bg-surface-muted px-4 py-3.5 transition-colors hover:border-emerald hover:bg-emerald-soft"
                  >
                    <div>
                      <p className="text-sm font-bold text-navy">{desk.label}</p>
                      <p className="text-xs text-ink-muted">{desk.display}</p>
                    </div>
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white ${
                        mode === "call" ? "bg-navy" : "bg-emerald"
                      }`}
                    >
                      {mode === "call" ? (
                        <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                      ) : (
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </a>
                );
              })}

              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                onClick={() => setMode(null)}
                className="flex items-center justify-between rounded-xl border border-border bg-white px-4 py-3 transition-colors hover:border-navy hover:bg-surface-muted"
              >
                <div>
                  <p className="text-xs font-bold text-navy uppercase">Official Email</p>
                  <p className="text-sm font-medium text-emerald-dark">{SCHOOL_INFO.email}</p>
                </div>
                <Mail className="h-4 w-4 text-navy" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMode(null)}
              className="mt-5 w-full rounded-md border border-border py-2.5 text-xs font-bold text-ink-muted hover:bg-surface-muted hover:text-navy"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
