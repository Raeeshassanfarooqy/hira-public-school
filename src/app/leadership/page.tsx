import type { Metadata } from "next";
import Image from "next/image";
import { Award, CheckCircle2, Quote, Users } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { INAUGURATION_PATRONS, LEADERSHIP_PROFILES } from "@/data/school";

export const metadata: Metadata = {
  title: "Leadership & Governance",
  description:
    "Leadership of Hira Public School: Founder Dr. Muhammed Farooq Naeemi Al Bukhari, Managing Director Advocate Rahuf Bukhari, Principal, and School Management Committee.",
};

export default function LeadershipPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our School"
        title="Leadership & Governance"
        subtitle="Guided by Founder Dr. Muhammed Farooq Naeemi Al Bukhari, Managing Director Advocate Rahuf Bukhari, dedicated educators, and community patrons."
        breadcrumb="Leadership & Governance"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          {LEADERSHIP_PROFILES.map((leader, idx) => (
            <RevealOnScroll key={leader.id} delayMs={idx * 80}>
              <article className="grid grid-cols-1 items-start gap-8 rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
                <div className={`lg:col-span-4 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative mx-auto aspect-[3/4] max-w-xs overflow-hidden rounded-xl border-2 border-gold/40 bg-navy-dark shadow-sm">
                    <Image
                      src={leader.image}
                      alt={leader.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 320px, 360px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3 py-1 text-[11px] font-bold tracking-wide text-gold uppercase">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {leader.designationBadge}
                    </span>
                    <h2 className="mt-2.5 font-display text-xl font-bold text-navy">
                      {leader.name}
                    </h2>
                    <p className="mt-1 text-[11px] text-ink-muted">{leader.nameNote}</p>
                  </div>
                </div>

                <div className={`lg:col-span-8 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <Quote className="h-8 w-8 text-gold" aria-hidden="true" />
                  <blockquote className="mt-3 font-display text-xl font-bold leading-snug text-navy sm:text-2xl">
                    &ldquo;{leader.quote}&rdquo;
                  </blockquote>

                  {/* Designations & Credentials */}
                  <ul className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-border bg-surface-muted p-4 sm:grid-cols-2">
                    {leader.credentials.map((cred) => (
                      <li key={cred} className="flex items-start gap-2 text-xs font-semibold text-navy">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" aria-hidden="true" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
                    {leader.message.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}

          {/* School Management Committee & Patronage */}
          <RevealOnScroll>
            <div className="rounded-2xl border border-border bg-surface-warm p-8">
              <div className="flex items-center gap-2.5 text-navy">
                <Users className="h-6 w-6 text-emerald" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  School Management Committee (SMC) &amp; Founding Patrons
                </h2>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
                Led under the vision of Founder{" "}
                <strong>Dr. Muhammed Farooq Naeemi Al Bukhari</strong> and Managing
                Director <strong>Advocate Rahuf Bukhari</strong>, our campus governance
                ensures transparent administration. Below are the verified inauguration
                and patronage records inscribed on our campus wall plaque:
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-lg border border-border bg-white p-4">
                  <p className="text-xs font-bold text-emerald uppercase">Inaugurated By</p>
                  <p className="mt-1 font-display text-lg font-bold text-navy">
                    {INAUGURATION_PATRONS.inauguratedBy}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">{INAUGURATION_PATRONS.date}</p>
                </div>
                <div className="rounded-lg border border-border bg-white p-4">
                  <p className="text-xs font-bold text-emerald uppercase">Distinguished Presence</p>
                  <ul className="mt-1 space-y-1 text-sm font-medium text-navy">
                    {INAUGURATION_PATRONS.inPresenceOf.map((person) => (
                      <li key={person}>{person}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-white p-4">
                  <p className="text-xs font-bold text-emerald uppercase">Campus Wing Patron</p>
                  <p className="mt-1 font-display text-lg font-bold text-navy">
                    {INAUGURATION_PATRONS.donatedBy}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Indian Welfare Association (IWA) · Hira Education Centre
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
