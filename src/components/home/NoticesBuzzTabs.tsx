"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, Calendar, ExternalLink, FileText, Instagram } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { INSTAGRAM_HIGHLIGHTS, NOTICES } from "@/data/notices";
import { SCHOOL_INFO } from "@/data/school";

export function NoticesBuzzTabs() {
  const [activeTab, setActiveTab] = useState<"instagram" | "notices">("instagram");

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D6E4F5] pb-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#0011C4] uppercase">
              Campus Updates &amp; Circulars
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#333542] sm:text-4xl">
              Instagram Buzz &amp; Latest Notices
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Campus update views"
            className="inline-flex rounded-full border border-[#D6E4F5] bg-[#F0F6FF] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "instagram"}
              onClick={() => setActiveTab("instagram")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === "instagram"
                  ? "bg-[#0011C4] text-white"
                  : "text-[#5B6073] hover:text-[#333542]"
              }`}
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Instagram Buzz</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "notices"}
              onClick={() => setActiveTab("notices")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === "notices"
                  ? "bg-[#333542] text-[#FDD635]"
                  : "text-[#5B6073] hover:text-[#333542]"
              }`}
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              <span>Official Notices</span>
            </button>
          </div>
        </div>

        {activeTab === "instagram" ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INSTAGRAM_HIGHLIGHTS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-xl border border-[#D6E4F5] bg-white shadow-xs transition-transform hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F0F6FF]">
                  <SmoothImage
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between text-xs text-[#5B6073]">
                    <span className="font-bold text-[#0011C4]">{item.tag}</span>
                    <span>{item.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#333542] group-hover:text-[#0011C4]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#5B6073]">
                    {item.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {NOTICES.slice(0, 4).map((notice) => (
              <article
                key={notice.id}
                className="flex flex-col justify-between rounded-xl border border-[#D6E4F5] bg-[#F0F6FF]/50 p-6 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[#AAD2FF]/45 px-2.5 py-0.5 font-bold text-[#0011C4]">
                      {notice.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#5B6073]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {notice.date}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#333542]">
                    {notice.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6073]">
                    {notice.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6E4F5] pt-4">
                  <span className="text-xs font-medium text-[#5B6073]">
                    {notice.sourceTag}
                  </span>
                  {notice.pdfUrl ? (
                    <a
                      href={notice.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0011C4] hover:underline"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>{notice.pdfLabel}</span>
                    </a>
                  ) : (
                    notice.externalUrl && (
                      <a
                        href={notice.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0011C4] hover:underline"
                      >
                        <span>{notice.externalLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/notices"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0011C4] hover:underline"
          >
            <span>Browse All Notices &amp; Circulars</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={SCHOOL_INFO.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#FDD635] px-4 py-2 text-xs font-bold text-[#333542] hover:bg-[#E8BE14]"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>Follow {SCHOOL_INFO.instagram.handle} ({SCHOOL_INFO.instagram.followers} Followers)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
