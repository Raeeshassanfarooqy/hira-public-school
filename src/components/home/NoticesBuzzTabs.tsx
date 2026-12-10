"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, ChevronUp, ExternalLink, FileText, Instagram, Plus } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { INSTAGRAM_HIGHLIGHTS, NOTICES } from "@/data/notices";
import { SCHOOL_INFO } from "@/data/school";

export function NoticesBuzzTabs() {
  const [activeTab, setActiveTab] = useState<"instagram" | "notices">("instagram");

  return (
    <section
      aria-label="Campus News Center and Official Circulars"
      className="bg-[#F8FAFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* KEWOL Board 1 Third Section Header: Title + Chevron + Pill Tab Switch */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#D6E4F5] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#0011C4] uppercase">
              News Center · Campus Circulars
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#333542] sm:text-4xl">
              Official Notices &amp; Instagram Buzz
            </h2>
            <div className="mt-2 flex items-center gap-2 text-[#0011C4]">
              <ChevronUp className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span className="h-0.5 w-8 bg-[#0011C4]" />
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Campus update views"
            className="inline-flex rounded-full border border-[#D6E4F5] bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "instagram"}
              onClick={() => setActiveTab("instagram")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                activeTab === "instagram"
                  ? "bg-[#0011C4] text-white"
                  : "text-[#5B6073] hover:text-[#333542]"
              }`}
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Instagram Buzz</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "notices"}
              onClick={() => setActiveTab("notices")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                activeTab === "notices"
                  ? "bg-[#0011C4] text-white"
                  : "text-[#5B6073] hover:text-[#333542]"
              }`}
            >
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Official Notices</span>
            </button>
          </div>
        </div>

        {/* KEWOL Board 1 Signature 4-Column Vertical Accent Hairline Grid */}
        {activeTab === "notices" ? (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {NOTICES.slice(0, 4).map((notice) => (
              <article
                key={notice.id}
                data-kewol-card
                className="flex flex-col justify-between border-l-2 border-[#0011C4] bg-white py-4 pr-4 pl-5 shadow-2xs transition-colors hover:bg-[#F0F6FF]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#0011C4]">
                    <span>{notice.category}</span>
                    <span className="text-[#5B6073]">{notice.date}</span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold leading-snug text-[#333542]">
                    {notice.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5B6073]">
                    {notice.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between pt-2">
                  {notice.pdfUrl ? (
                    <a
                      href={notice.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#0011C4] hover:underline"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0011C4] text-white">
                        <FileText className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{notice.pdfLabel}</span>
                    </a>
                  ) : notice.externalUrl ? (
                    <a
                      href={notice.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#0011C4] hover:underline"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0011C4] text-white">
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{notice.externalLabel}</span>
                    </a>
                  ) : (
                    <Link
                      href="/notices"
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#0011C4] hover:underline"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0011C4] text-white">
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>Read Circular</span>
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {INSTAGRAM_HIGHLIGHTS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                data-kewol-card
                className="group flex flex-col justify-between border-l-2 border-[#0011C4] bg-white py-4 pr-4 pl-5 shadow-2xs transition-colors hover:bg-[#F0F6FF]/60"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#EAF3FF]">
                    <SmoothImage
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] font-bold">
                    <span className="text-[#0011C4]">{item.tag}</span>
                    <span className="text-[#5B6073]">{item.date}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-[#333542] group-hover:text-[#0011C4]">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5B6073]">
                    {item.caption}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#0011C4]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0011C4] text-white">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>View on Instagram</span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Bottom Action Row */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6E4F5] pt-6">
          <Link
            href="/notices"
            className="inline-flex items-center gap-2 rounded-full bg-[#0011C4] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#000E9E]"
          >
            <span>Browse All Circulars</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
          </Link>
          <a
            href={SCHOOL_INFO.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#FDD635] px-4 py-2 text-xs font-bold text-[#333542] hover:bg-[#E8BE14]"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>
              Follow {SCHOOL_INFO.instagram.handle} ({SCHOOL_INFO.instagram.followers} Followers)
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
