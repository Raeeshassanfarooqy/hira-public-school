import Link from "next/link";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { SCHOOL_INFO } from "@/data/school";

export function PillStatementBand() {
  return (
    <section className="bg-[#F3F9FB] py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <p className="font-display text-2xl leading-[1.32] font-semibold tracking-tight text-[#041B26] sm:text-4xl lg:text-[2.75rem]">
          Nurturing the future of{" "}
          <span className="mx-1 inline-flex h-8 w-16 align-middle overflow-hidden rounded-full border-2 border-[#62EAF9] bg-[#035B7B] shadow-xs sm:h-10 sm:w-20">
            <SmoothImage
              src="/images/facilities/facility-smart-class.jpg"
              alt="Islamic Smart Classrooms"
              width={80}
              height={40}
              className="h-full w-full object-cover"
            />
          </span>{" "}
          primary education with{" "}
          <span className="mx-1 inline-flex h-8 w-16 align-middle overflow-hidden rounded-full border-2 border-[#B0D80B] bg-[#167B7B] shadow-xs sm:h-10 sm:w-20">
            <SmoothImage
              src="/images/campus/students-art-activity.jpg"
              alt="Student creative crafts"
              width={80}
              height={40}
              className="h-full w-full object-cover"
            />
          </span>{" "}
          Islamic smart classes,{" "}
          <span className="mx-1 inline-flex h-8 w-16 align-middle overflow-hidden rounded-full border-2 border-[#FFDD15] bg-[#FFAA00] shadow-xs sm:h-10 sm:w-20">
            <SmoothImage
              src="/images/facilities/facility-martial-arts.jpg"
              alt="Martial arts discipline"
              width={80}
              height={40}
              className="h-full w-full object-cover"
            />
          </span>{" "}
          moral discipline, and{" "}
          <span className="mx-1 inline-flex h-8 w-16 align-middle overflow-hidden rounded-full border-2 border-[#035B7B] bg-[#041B26] shadow-xs sm:h-10 sm:w-20">
            <SmoothImage
              src="/images/facilities/facility-sports-olympics.jpg"
              alt="Hira Olympics sports"
              width={80}
              height={40}
              className="h-full w-full object-cover"
            />
          </span>{" "}
          joyful growth.
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-xs font-medium text-[#486575] sm:text-sm">
          {SCHOOL_INFO.medium} · Pre-KG to Class 4 · Aligned with CBSE, ICSE &amp; WBBSE ·{" "}
          <Link href="/about" className="font-bold text-[#035B7B] underline hover:text-[#167B7B]">
            Read our school story
          </Link>
        </p>
      </div>
    </section>
  );
}
