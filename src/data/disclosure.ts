export interface DisclosureRow {
  sl: number;
  label: string;
  value: string;
  verified: boolean;
}

export interface DisclosureDocumentRow {
  sl: number;
  title: string;
  status: "Available" | "Template Available" | "Pending Office Upload";
  pdfUrl?: string;
  notes: string;
}

export const GENERAL_INFO_ROWS: DisclosureRow[] = [
  {
    sl: 1,
    label: "Name of the School",
    value: "Hira Public School (English Medium)",
    verified: true,
  },
  {
    sl: 2,
    label: "Affiliation / State Registration No.",
    value: "Pending Office Entry (Do not assume unverified affiliation number)",
    verified: false,
  },
  {
    sl: 3,
    label: "UDISE / School Code",
    value: "Pending Office Entry",
    verified: false,
  },
  {
    sl: 4,
    label: "Complete Campus Address",
    value:
      "Haji Nagar, Mir Basti, Dhantola, P.O. Dhantola, P.S. Islampur, Near Iwa Chowk, Dist. Uttar Dinajpur, West Bengal",
    verified: true,
  },
  {
    sl: 5,
    label: "Founder & Managing Director",
    value:
      "Founder: Dr. Muhammed Farooq Naeemi Al Bukhari · Managing Director: Advocate Rahuf Bukhari",
    verified: true,
  },
  {
    sl: 6,
    label: "School Contact Numbers",
    value: "Office: +91 81578 06792 · School Phone: +91 98834 11597",
    verified: true,
  },
  {
    sl: 7,
    label: "Official Email",
    value: "hirapublicschool90@gmail.com",
    verified: true,
  },
];

export const DISCLOSURE_DOCUMENTS: DisclosureDocumentRow[] = [
  {
    sl: 1,
    title: "Official Fee Structure & Payment Details Form (Academic Year 2027)",
    status: "Available",
    pdfUrl: "/documents/Hira_Public_School_Fee_Structure_2027.pdf",
    notes: "Official 3-page document supplied in ./assets/",
  },
  {
    sl: 2,
    title: "Mandatory Public Disclosure Summary (Template)",
    status: "Template Available",
    pdfUrl: "/documents/Hira_Public_School_Mandatory_Disclosure_Summary.pdf",
    notes: "Structured institutional template ready for signed office entry",
  },
  {
    sl: 3,
    title: "School Prospectus & Admission Guide (Template · 2027)",
    status: "Template Available",
    pdfUrl: "/documents/Hira_Public_School_Prospectus_2027.pdf",
    notes: "Compiled from verified school details; replace with final print prospectus",
  },
  {
    sl: 4,
    title: "Academic Session Calendar (Provisional Template · 2027)",
    status: "Template Available",
    pdfUrl: "/documents/Hira_Public_School_Academic_Calendar_2027.pdf",
    notes: "Includes verified campus events; holiday dates subject to office circular",
  },
  {
    sl: 5,
    title: "Trust / Society Registration & NOC / Recognition Certificate",
    status: "Pending Office Upload",
    notes: "To be uploaded by school office once scanned PDF is provided",
  },
  {
    sl: 6,
    title: "Building Safety, Fire Safety & Drinking Water/Sanitation Certificates",
    status: "Pending Office Upload",
    notes: "To be uploaded by school office upon statutory verification",
  },
];

export const RESULT_ACADEMICS_ROWS: DisclosureRow[] = [
  {
    sl: 1,
    label: "Classes Offered",
    value: "Pre-KG / Pre-Nursery, Nursery, KG, LKG, UKG, and Class 1 to Class 5 (5th Standard)",
    verified: true,
  },
  {
    sl: 2,
    label: "Curriculum Frameworks",
    value: "Foundational curriculum aligned with CBSE, ICSE & WBBSE + Islamic Smart Classes",
    verified: true,
  },
  {
    sl: 3,
    label: "Academic Calendar & Co-Curriculars",
    value: "Provisional 2027 Calendar available; features Hira Olympics & Little Olympians",
    verified: true,
  },
  {
    sl: 4,
    label: "School Management Committee (SMC) & PTA List",
    value: "Pending Office Upload (Inauguration patrons recorded on campus plaque)",
    verified: false,
  },
];

export const STAFF_INFRASTRUCTURE_ROWS: DisclosureRow[] = [
  {
    sl: 1,
    label: "Teaching & Support Staff Count",
    value: "Trained Educators (Exact headcount & qualification matrix pending office entry)",
    verified: false,
  },
  {
    sl: 2,
    label: "Campus Facilities",
    value:
      "Two-story campus wing (Hira Education Centre), Islamic Smart Classrooms, Library & Discovery Lab, Martial Arts Courtyard, Playground",
    verified: true,
  },
  {
    sl: 3,
    label: "Total Campus Area & Classroom Dimensions",
    value: "Pending Office Measurement Entry",
    verified: false,
  },
  {
    sl: 4,
    label: "Student Wellness & Transport",
    value: "Seasonal fruits & healthy snacks provided; monthly school vehicle facility available",
    verified: true,
  },
];
