"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Calendar, ExternalLink, FileText, Plus, Search } from "lucide-react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { NOTICES, NoticeCategory } from "@/data/notices";

const CATEGORIES: NoticeCategory[] = [
  "All",
  "Admissions",
  "Events & Sports",
  "Circulars",
  "Holidays",
];

export function NoticeBoard() {
  const [category, setCategory] = useState<NoticeCategory>("All");
  const [query, setQuery] = useState("");

  const featuredNotice = NOTICES[0];

  const filtered = useMemo(() => {
    return NOTICES.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      {/* KEWOL Board 4 Top Featured Notice Split Banner: Left 2/3 Campus Photo + Right 1/3 Solid Deep Blue Card */}
      {featuredNotice && (
        <div
          data-kewol-card
          className="mb-10 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch"
        >
          <div className="relative min-h-[240px] overflow-hidden rounded-2xl bg-[#061539] sm:min-h-[300px] lg:col-span-8">
            <SmoothImage
              src="/images/campus/campus-hero.jpg"
              alt="Hira Public School Dhantola Campus Featured Notice"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061539]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 text-xs font-bold text-white">
              <span className="rounded-full bg-[#FDD635] px-3 py-1 text-[#333542]">
                Featured Circular · {featuredNotice.date}
              </span>
            </div>
          </div>

          <div className="kewol-chamfer-tr flex flex-col justify-between rounded-tl-2xl rounded-bl-2xl bg-[#0011C4] p-6 text-white shadow-lg sm:p-8 lg:col-span-4">
            <div>
              <span className="text-[11px] font-bold tracking-wider text-[#FDD635] uppercase">
                {featuredNotice.category}
              </span>
              <h2 className="mt-2 font-display text-xl font-extrabold leading-snug text-white sm:text-2xl">
                {featuredNotice.title}
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#E2ECFF] sm:text-sm">
                {featuredNotice.summary}
              </p>
            </div>

            <div className="mt-6">
              {featuredNotice.pdfUrl ? (
                <a
                  href={featuredNotice.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#0011C4] transition-colors hover:bg-[#FDD635] hover:text-[#333542]"
                >
                  <span>{featuredNotice.pdfLabel || "Download Official PDF"}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#0011C4]">
                  <span>Official Circular</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* KEWOL Board 4 Filter & Search Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#D6E4F5] pb-5 sm:flex-row sm:items-center">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter notices by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                category === cat
                  ? "bg-[#0011C4] text-white"
                  : "bg-white text-[#5B6073] hover:text-[#0011C4]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5B6073]"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search school notices"
            placeholder="Search circulars..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full border border-[#D6E4F5] bg-white py-2 pr-4 pl-9 text-xs text-[#333542] focus:border-[#0011C4] focus:outline-none"
          />
        </div>
      </div>

      {/* KEWOL Board 4 3-Column Vertical Accent Hairline Notice Grid */}
      {filtered.length === 0 ? (
        <div
          role="status"
          className="mt-8 rounded-xl border border-[#D6E4F5] bg-white p-12 text-center"
        >
          <p className="font-display text-lg font-bold text-[#0011C4]">
            No matching notices found
          </p>
          <p className="mt-1 text-sm text-[#5B6073]">
            Try clearing your search filter or selecting &ldquo;All&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((notice) => (
            <article
              key={notice.id}
              data-kewol-card
              className="flex flex-col justify-between border-l-2 border-[#0011C4] bg-white p-5 shadow-2xs transition-colors hover:bg-[#F0F6FF]/50"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#0011C4]">{notice.category}</span>
                  <span className="inline-flex items-center gap-1 text-[#5B6073]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {notice.date}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-base font-bold text-[#333542] sm:text-lg">
                  {notice.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#5B6073]">
                  {notice.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EEF9] pt-4">
                <span className="text-[11px] font-medium text-[#5B6073]">
                  {notice.sourceTag}
                </span>
                {notice.pdfUrl ? (
                  <a
                    href={notice.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0011C4] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#000E9E]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#FDD635]" aria-hidden="true" />
                    <span>{notice.pdfLabel || "Open PDF"}</span>
                  </a>
                ) : notice.externalUrl ? (
                  <a
                    href={notice.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0011C4]/30 bg-[#EAF3FF] px-3.5 py-1.5 text-xs font-bold text-[#0011C4] hover:bg-[#0011C4] hover:text-white"
                  >
                    <span>{notice.externalLabel || "View Details"}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0011C4] text-white">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
