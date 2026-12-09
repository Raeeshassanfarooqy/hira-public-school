export type NoticeCategory = "All" | "Admissions" | "Events & Sports" | "Circulars" | "Holidays";

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category: Exclude<NoticeCategory, "All">;
  summary: string;
  sourceTag: string;
  pdfUrl?: string;
  pdfLabel?: string;
  externalUrl?: string;
  externalLabel?: string;
  featured?: boolean;
}

export interface InstagramHighlight {
  id: string;
  title: string;
  date: string;
  tag: string;
  caption: string;
  image: string;
  url: string;
}

export const NOTICES: NoticeItem[] = [
  {
    id: "fee-structure-2027",
    title: "Official Fee Structure & Payment Details Released for Academic Year 2027",
    date: "Academic Session 2027",
    category: "Circulars",
    summary:
      "Itemized fee schedule covering the one-time New Admission Fee (₹7,000), Monthly Tuition & Vehicle Fees (Pre-KG to Class 4), Textbook/Session/Uniform Charges, and Additional Charges (₹450).",
    sourceTag: "Official PDF Circular",
    pdfUrl: "/documents/Hira_Public_School_Fee_Structure_2027.pdf",
    pdfLabel: "View Fee Structure PDF",
    featured: true,
  },
  {
    id: "admissions-open-limited-seats",
    title: "Admissions Open — Pre-KG to Grade 4 (Limited Seats Available)",
    date: "Nov 27, 2026",
    category: "Admissions",
    summary:
      "Applications and campus enquiries are open for Pre-KG through Class 4. Contact our admission helplines (+91 73563 54353 / +91 99475 65954 / +91 81578 06792) or submit the online enquiry form.",
    sourceTag: "Admission Notice & @hira__public_school",
    pdfUrl: "/documents/Hira_Public_School_Prospectus_2027.pdf",
    pdfLabel: "Download Prospectus (Template)",
    featured: true,
  },
  {
    id: "hira-olympics-2026",
    title: "Hira Olympics '26 & Little Olympians Pre-School Sports Meet",
    date: "Nov 10–12, 2026",
    category: "Events & Sports",
    summary:
      "Three-day annual sports celebration featuring Little Olympians (Nov 10) for pre-primary learners, cricket matches, sprint tracks, and musical chair races on campus.",
    sourceTag: "Instagram Campus Event",
    externalUrl: "https://www.instagram.com/hira__public_school/",
    externalLabel: "View Highlights on Instagram",
  },
  {
    id: "childrens-day-2026",
    title: "Children's Day Celebration on Campus",
    date: "Nov 13, 2026",
    category: "Events & Sports",
    summary:
      "Students celebrated Children's Day with creative classroom activities, cheerful stage moments, and special appreciation from teachers.",
    sourceTag: "Instagram Campus Event",
    externalUrl: "https://www.instagram.com/hira__public_school/",
    externalLabel: "See Post on Instagram",
  },
  {
    id: "academic-calendar-2027",
    title: "Provisional Academic Session & Holiday Calendar (2027)",
    date: "2027 Session",
    category: "Holidays",
    summary:
      "Term milestones, national observances (Republic Day, Independence Day, Gandhi Jayanti), and recurring campus events. Gazetted & lunar holiday dates will be confirmed via office circulars.",
    sourceTag: "Provisional Template PDF",
    pdfUrl: "/documents/Hira_Public_School_Academic_Calendar_2027.pdf",
    pdfLabel: "View Calendar PDF",
  },
  {
    id: "mandatory-disclosure-summary",
    title: "Institutional Mandatory Disclosure Summary Template Published",
    date: "Updated Dec 2026",
    category: "Circulars",
    summary:
      "Public transparency record detailing verified school information and clearly marking pending statutory uploads for administrative completion.",
    sourceTag: "Transparency Circular",
    pdfUrl: "/documents/Hira_Public_School_Mandatory_Disclosure_Summary.pdf",
    pdfLabel: "View Disclosure Summary PDF",
  },
];

export const INSTAGRAM_HIGHLIGHTS: InstagramHighlight[] = [
  {
    id: "ig-olympics",
    title: "Hira Olympics '26 — Cricket & Track Meet",
    date: "Nov 29, 2026",
    tag: "Sports Meet",
    caption:
      "Cricket matches, sprint events, and team spirit during Hira Olympics '26 and Little Olympians at our Dhantola campus.",
    image: "/images/facilities/facility-sports-olympics.jpg",
    url: "https://www.instagram.com/hira__public_school/",
  },
  {
    id: "ig-admissions",
    title: "Limited Seats — Admissions Outreach",
    date: "Nov 27, 2026",
    tag: "Admissions",
    caption:
      "Stage showcase & parent outreach inviting Dhantola & Islampur families to book seats for Pre-KG through Class 4.",
    image: "/images/notices/admission-poster.jpg",
    url: "https://www.instagram.com/hira__public_school/",
  },
  {
    id: "ig-assembly",
    title: "Warm Morning Courtyard Assembly",
    date: "Nov 23, 2026",
    tag: "Campus Routine",
    caption:
      "Morning lines, discipline, and joyful energy as students gather in the courtyard before heading to Islamic Smart Classes.",
    image: "/images/campus/campus-hero.jpg",
    url: "https://www.instagram.com/hira__public_school/",
  },
  {
    id: "ig-craft",
    title: "Creative House Craft & Art Showcase",
    date: "Campus Showcase",
    tag: "Arts & Crafts",
    caption:
      "Young artists proudly presenting their colorful matchstick-and-paper house collages outside the Hira Education Centre wing.",
    image: "/images/campus/campus-craft-courtyard.jpg",
    url: "https://www.instagram.com/hira__public_school/",
  },
];
