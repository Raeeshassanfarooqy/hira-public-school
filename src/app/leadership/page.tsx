import type { Metadata } from "next";
import { Award, CheckCircle2, ChevronUp } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { PageBanner } from "@/components/ui/PageBanner";
import { INAUGURATION_PATRONS, LEADERSHIP_PROFILES } from "@/data/school";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Leadership & Governance",
  description:
    "Leadership of Hira Public School, Dhantola, Islampur: Founder Dr. Muhammed Farooq Naeemi Al Bukhari, Managing Director Advocate Rahuf Bukhari, Principal, and School Management Committee.",
  path: "/leadership",
});

export default function LeadershipPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our School · Institutional Governance"
        title="Leadership & Governance"
        subtitle="Founder Dr. Muhammed Farooq Naeemi Al Bukhari, Managing Director Advocate Rahuf Bukhari, and our Principal lead Hira Public School."
        breadcrumb="Leadership & Governance"
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          {LEADERSHIP_PROFILES.map((leader, idx) => (
            <article
              key={leader.id}
              data-kewol-card
              className="grid grid-cols-1 items-start gap-8 rounded-2xl border border-[#D6E4F5] bg-[#F8FAFF] p-6 shadow-xs sm:p-10 lg:grid-cols-12"
            >
              <div className={`lg:col-span-4 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="kewol-chamfer-tr relative mx-auto aspect-[3/4] max-w-xs overflow-hidden rounded-tl-2xl rounded-bl-2xl border border-[#D6E4F5] bg-[#EAF3FF] shadow-md">
                  {leader.image ? (
                    <SmoothImage
                      src={leader.image}
                      alt={leader.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 320px, 360px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div
                      aria-label="Principal portrait blank"
                      className="h-full w-full bg-gradient-to-b from-[#EDF3FB] to-[#DDE8F6]"
                    />
                  )}
                </div>
                <div className="mt-4 text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0011C4] px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#FDD635] uppercase">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {leader.designationBadge}
                  </span>
                  <h2 className="mt-2.5 font-display text-xl font-extrabold text-[#333542]">
                    {leader.name}
                  </h2>
                  <p className="mt-1 text-[11px] text-[#5B6073]">{leader.nameNote}</p>
                </div>
              </div>

              <div className={`lg:col-span-8 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="font-display text-xl font-extrabold leading-snug text-[#0011C4] sm:text-2xl">
                  {leader.summary}
                </p>
                <div className="mt-2 flex items-center gap-2 text-[#0011C4]">
                  <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                  <span className="h-0.5 w-8 bg-[#0011C4]" />
                </div>

                {/* Designations & Credentials */}
                <ul className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-[#D6E4F5] bg-white p-4 sm:grid-cols-2">
                  {leader.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-start gap-2 text-xs font-semibold text-[#333542]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0011C4]"
                        aria-hidden="true"
                      />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#5B6073] sm:text-base">
                  {leader.message.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}

          {/* KEWOL Board 2 Bracketed [ ] School Management Committee & Patronage Cards */}
          <div className="rounded-2xl bg-[#EAF3FF] p-8 sm:p-10">
            <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
              Verified Campus Plaque Records · {INAUGURATION_PATRONS.date}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#333542] sm:text-3xl">
              School Management Committee (SMC) &amp; Founding Patrons
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div
                data-kewol-card
                className="rounded-xl border border-[#D6E4F5] bg-white p-6 text-center shadow-xs"
              >
                <p className="text-xs font-extrabold tracking-wider text-[#0011C4] uppercase">
                  [ Inaugurated By ]
                </p>
                <p className="mt-3 font-display text-base font-bold text-[#333542]">
                  {INAUGURATION_PATRONS.inauguratedBy}
                </p>
                <p className="mt-1 text-xs text-[#5B6073]">{INAUGURATION_PATRONS.date}</p>
              </div>

              <div
                data-kewol-card
                className="rounded-xl bg-[#0011C4] p-6 text-center text-white shadow-md"
              >
                <p className="text-xs font-extrabold tracking-wider text-[#FDD635] uppercase">
                  [ Distinguished Presence ]
                </p>
                <ul className="mt-3 space-y-1 text-xs font-semibold text-white">
                  {INAUGURATION_PATRONS.inPresenceOf.map((person) => (
                    <li key={person}>{person}</li>
                  ))}
                </ul>
              </div>

              <div
                data-kewol-card
                className="rounded-xl border border-[#D6E4F5] bg-white p-6 text-center shadow-xs"
              >
                <p className="text-xs font-extrabold tracking-wider text-[#0011C4] uppercase">
                  [ Campus Wing Patron ]
                </p>
                <p className="mt-3 font-display text-base font-bold text-[#333542]">
                  {INAUGURATION_PATRONS.donatedBy}
                </p>
                <p className="mt-1 text-xs text-[#5B6073]">
                  Indian Welfare Association (IWA) · Hira Education Centre
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
