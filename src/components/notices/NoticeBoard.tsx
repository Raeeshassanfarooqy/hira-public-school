"use client";

import { useMemo, useState } from "react";
import { Calendar, ExternalLink, FileText, Search } from "lucide-react";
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
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter notices by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`rounded-md px-3.5 py-2 text-xs font-bold transition-colors ${
                category === cat
                  ? "bg-navy text-white"
                  : "bg-surface-muted text-ink-muted hover:text-navy"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search school notices"
            placeholder="Search circulars..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-md border border-border bg-surface-muted py-2 pr-3 pl-9 text-sm text-ink focus:border-navy focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div role="status" className="mt-8 rounded-xl border border-border bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-navy">No matching notices found</p>
          <p className="mt-1 text-sm text-ink-muted">
            Try clearing your search filter or selecting &ldquo;All&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((notice) => (
            <article
              key={notice.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-emerald-soft px-2.5 py-0.5 font-semibold text-emerald-dark">
                    {notice.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-ink-muted">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {notice.date}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-navy">
                  {notice.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {notice.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="text-xs font-medium text-ink-muted">
                  {notice.sourceTag}
                </span>
                {notice.pdfUrl && (
                  <a
                    href={notice.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-navy px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-navy-light"
                  >
                    <FileText className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>{notice.pdfLabel || "Open PDF"}</span>
                  </a>
                )}
                {notice.externalUrl && !notice.pdfUrl && (
                  <a
                    href={notice.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-emerald/30 bg-emerald-soft px-3.5 py-2 text-xs font-bold text-emerald-dark hover:bg-emerald hover:text-white"
                  >
                    <span>{notice.externalLabel || "View Details"}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
