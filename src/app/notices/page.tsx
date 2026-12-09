import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { NoticeBoard } from "@/components/notices/NoticeBoard";

export const metadata: Metadata = {
  title: "Notices & Circulars",
  description:
    "Official circulars, admission updates, 2027 fee schedule PDF, Hira Olympics highlights, and provisional academic calendar from Hira Public School.",
};

export default function NoticesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Announcements & Circulars"
        title="Notices & School Updates"
        subtitle="Stay informed with official fee circulars, admission announcements, annual sports meets, and downloadable institutional PDFs."
        breadcrumb="Notices"
      />
      <section className="bg-surface-muted py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <NoticeBoard />
        </div>
      </section>
    </>
  );
}
