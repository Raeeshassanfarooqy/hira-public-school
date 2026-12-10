export interface MonthlyFeeRow {
  grade: string;
  tuition: number;
  vehicle: number;
  totalMonthly: number;
}

export interface SessionChargeRow {
  grade: string;
  textbook: number;
  session: number;
  uniform: number;
  subtotal: number;
}

export interface EligibilityRow {
  slug: string;
  grade: string;
  stage: "Pre-Primary" | "Primary";
  minAge: string;
  previousRequirement: string;
  documents: string[];
}

export interface ClassDetail {
  slug: string;
  grade: string;
  stage: "Pre-Primary" | "Primary";
  ageRange: string;
  overview: string;
  eligibilityCriteria: string[];
  documentsRequired: string[];
  monthlyFee?: MonthlyFeeRow;
  sessionCharge?: SessionChargeRow;
  importantDates: string[];
}

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Online Enquiry or Visit",
    description:
      "Submit the admission enquiry form below or call our helplines (+91 81578 06792 / +91 98834 11597) to book a visit to our Dhantola campus.",
  },
  {
    step: "02",
    title: "Campus Tour & Interaction",
    description:
      "Meet our educators, explore the Islamic Smart Classrooms, and complete an informal, child-friendly readiness interaction.",
  },
  {
    step: "03",
    title: "Document Verification",
    description:
      "Submit the child's Birth Certificate, photographs, guardian ID proof, and Transfer Certificate / report card (for Classes 1–5).",
  },
  {
    step: "04",
    title: "Fee Payment & Enrollment",
    description:
      "Complete the one-time New Admission Fee (₹7,000) and session formalities at the school office to confirm your child's seat.",
  },
];

export const ONE_TIME_ADMISSION_FEE = 7000;

export const MONTHLY_FEE_TABLE: MonthlyFeeRow[] = [
  { grade: "Pre-KG", tuition: 600, vehicle: 500, totalMonthly: 1100 },
  { grade: "KG", tuition: 650, vehicle: 500, totalMonthly: 1150 },
  { grade: "LKG", tuition: 700, vehicle: 500, totalMonthly: 1200 },
  { grade: "UKG", tuition: 750, vehicle: 500, totalMonthly: 1250 },
  { grade: "Class 1", tuition: 800, vehicle: 500, totalMonthly: 1300 },
  { grade: "Class 2", tuition: 800, vehicle: 550, totalMonthly: 1350 },
  { grade: "Class 3", tuition: 800, vehicle: 600, totalMonthly: 1400 },
  { grade: "Class 4", tuition: 850, vehicle: 600, totalMonthly: 1450 },
];

export const SESSION_CHARGES_TABLE: SessionChargeRow[] = [
  { grade: "Pre-Nursery", textbook: 1325, session: 2175, uniform: 1500, subtotal: 5000 },
  { grade: "Nursery", textbook: 1675, session: 1825, uniform: 1500, subtotal: 5000 },
  { grade: "LKG", textbook: 1699, session: 1801, uniform: 1500, subtotal: 5000 },
  { grade: "UKG", textbook: 1884, session: 1616, uniform: 1500, subtotal: 5000 },
  { grade: "Class 1", textbook: 1575, session: 1925, uniform: 1000, subtotal: 4500 },
  { grade: "Class 2", textbook: 1700, session: 1800, uniform: 1000, subtotal: 4500 },
  { grade: "Class 3", textbook: 1790, session: 1710, uniform: 1000, subtotal: 4500 },
  { grade: "Class 4", textbook: 1860, session: 1640, uniform: 1000, subtotal: 4500 },
];

export const ADDITIONAL_CHARGES = [
  { item: "ID Card", amount: 100 },
  { item: "School Diary", amount: 150 },
  { item: "Sports Charges", amount: 100 },
  { item: "Arts Charges", amount: 100 },
];

export const ADDITIONAL_CHARGES_TOTAL = 450;

export const ELIGIBILITY_MATRIX: EligibilityRow[] = [
  {
    slug: "pre-kg",
    grade: "Pre-KG / Pre-Nursery",
    stage: "Pre-Primary",
    minAge: "2.5 – 3+ Years (Office confirmation)",
    previousRequirement: "First formal entry — no prior schooling required",
    documents: ["Birth Certificate copy", "2 Passport-size photos", "Parent/Guardian Aadhaar/ID"],
  },
  {
    slug: "nursery",
    grade: "Nursery / KG",
    stage: "Pre-Primary",
    minAge: "3+ – 4 Years",
    previousRequirement: "Play-readiness interaction",
    documents: ["Birth Certificate copy", "2 Passport-size photos", "Parent/Guardian Aadhaar/ID"],
  },
  {
    slug: "lkg",
    grade: "LKG",
    stage: "Pre-Primary",
    minAge: "4+ Years",
    previousRequirement: "Pre-KG / Nursery readiness or interaction",
    documents: ["Birth Certificate copy", "2 Passport-size photos", "Parent/Guardian Aadhaar/ID"],
  },
  {
    slug: "ukg",
    grade: "UKG",
    stage: "Pre-Primary",
    minAge: "5+ Years",
    previousRequirement: "LKG completion / basic phonics & number readiness",
    documents: ["Birth Certificate copy", "Previous progress record (if any)", "2 Photos & Parent ID"],
  },
  {
    slug: "class-1",
    grade: "Class 1",
    stage: "Primary",
    minAge: "6+ Years",
    previousRequirement: "UKG completion & foundational readiness interaction",
    documents: ["Birth Certificate copy", "UKG Report Card / TC (if applicable)", "2 Photos & Parent ID"],
  },
  {
    slug: "class-2",
    grade: "Class 2",
    stage: "Primary",
    minAge: "7+ Years",
    previousRequirement: "Passed Class 1 from a recognized school",
    documents: ["Birth Certificate copy", "Class 1 Report Card & Transfer Certificate", "2 Photos & Parent ID"],
  },
  {
    slug: "class-3",
    grade: "Class 3",
    stage: "Primary",
    minAge: "8+ Years",
    previousRequirement: "Passed Class 2 from a recognized school",
    documents: ["Birth Certificate copy", "Class 2 Report Card & Transfer Certificate", "2 Photos & Parent ID"],
  },
  {
    slug: "class-4",
    grade: "Class 4",
    stage: "Primary",
    minAge: "9+ Years",
    previousRequirement: "Passed Class 3 from a recognized school",
    documents: ["Birth Certificate copy", "Class 3 Report Card & Transfer Certificate", "2 Photos & Parent ID"],
  },
  {
    slug: "class-5",
    grade: "Class 5 (5th Standard)",
    stage: "Primary",
    minAge: "10+ Years",
    previousRequirement: "Passed Class 4 from a recognized school",
    documents: ["Birth Certificate copy", "Class 4 Report Card & Transfer Certificate", "2 Photos & Parent ID"],
  },
];

export const CLASS_PAGES: ClassDetail[] = [
  {
    slug: "pre-kg",
    grade: "Pre-KG",
    stage: "Pre-Primary",
    ageRange: "2.5 – 3+ Years",
    overview:
      "Pre-KG introduces children to group activities through rhymes, crafts, stories, and outdoor play.",
    eligibilityCriteria: [
      "Minimum age guideline: 2.5 to 3+ years (exact cut-off confirmed by school office).",
      "No prior formal schooling required; informal parent-child welcome interaction.",
    ],
    documentsRequired: [
      "Copy of Birth Certificate",
      "2 Passport-size photographs of the child",
      "Parent / Guardian Aadhaar or valid Photo ID proof",
    ],
    monthlyFee: MONTHLY_FEE_TABLE[0],
    importantDates: [
      "Admission enquiries open from November onwards (Limited seats).",
      "Parent-child campus visit and interaction scheduled upon enquiry.",
    ],
  },
  {
    slug: "pre-nursery",
    grade: "Pre-Nursery",
    stage: "Pre-Primary",
    ageRange: "2.5 – 3.5 Years",
    overview:
      "Play-based classes introduce speech, movement, Sunnah greetings, and group play.",
    eligibilityCriteria: [
      "Age guideline: 2.5 – 3.5 years (applicability vs Pre-KG confirmed by school office).",
      "Friendly introductory meeting with parents and early-years teacher.",
    ],
    documentsRequired: [
      "Copy of Birth Certificate",
      "2 Passport-size photographs of the child",
      "Parent / Guardian ID proof",
    ],
    sessionCharge: SESSION_CHARGES_TABLE[0],
    importantDates: [
      "Admission enquiries open now for the upcoming academic session.",
      "Book & uniform kits distributed prior to session start.",
    ],
  },
  {
    slug: "nursery",
    grade: "Nursery",
    stage: "Pre-Primary",
    ageRange: "3+ – 4 Years",
    overview:
      "Nursery classes cover English phonics, early counting, drawing, crafts, and group activities.",
    eligibilityCriteria: [
      "Minimum age guideline: 3+ to 4 years.",
      "Play-readiness interaction with our early-years educators.",
    ],
    documentsRequired: [
      "Copy of Birth Certificate",
      "2 Passport-size photographs of the child",
      "Parent / Guardian Aadhaar / Photo ID proof",
    ],
    sessionCharge: SESSION_CHARGES_TABLE[1],
    importantDates: [
      "Admissions open for limited seats; early campus visits encouraged.",
      "Little Olympians Pre-School Sports Meet held every November.",
    ],
  },
  {
    slug: "kg",
    grade: "KG",
    stage: "Pre-Primary",
    ageRange: "3.5 – 4.5 Years",
    overview:
      "Structured Kindergarten readiness blending letter recognition, number sense, Islamic Smart Class storytelling, and healthy campus routines.",
    eligibilityCriteria: [
      "Age guideline: 3.5 – 4.5 years (applicability vs Nursery confirmed by school office).",
      "Informal readiness interaction.",
    ],
    documentsRequired: [
      "Copy of Birth Certificate",
      "2 Passport-size photographs",
      "Parent / Guardian ID proof",
    ],
    monthlyFee: MONTHLY_FEE_TABLE[1],
    importantDates: [
      "Enquiries open year-round subject to seat availability.",
      "Fee payment & enrollment completed at the Dhantola school office.",
    ],
  },
  {
    slug: "lkg",
    grade: "LKG",
    stage: "Pre-Primary",
    ageRange: "4+ Years",
    overview:
      "Lower Kindergarten strengthens phonetic blending, two-digit number concepts, handwriting readiness, and disciplined morning assemblies.",
    eligibilityCriteria: [
      "Minimum age guideline: 4+ years.",
      "Pre-KG / Nursery readiness or informal observation.",
    ],
    documentsRequired: [
      "Copy of Birth Certificate",
      "Previous school progress card (if transferring)",
      "2 Passport-size photos & Parent ID",
    ],
    monthlyFee: MONTHLY_FEE_TABLE[2],
    sessionCharge: SESSION_CHARGES_TABLE[2],
    importantDates: [
      "Admissions open for the 2027 academic session.",
      "Textbooks & uniforms issued ahead of term commencement.",
    ],
  },
  {
    slug: "ukg",
    grade: "UKG",
    stage: "Pre-Primary",
    ageRange: "5+ Years",
    overview:
      "Upper Kindergarten bridges early play-way learning into Primary school readiness—developing sentence reading, addition/subtraction, and martial arts poise.",
    eligibilityCriteria: [
      "Minimum age guideline: 5+ years.",
      "LKG completion or foundational phonics & numeracy readiness.",
    ],
    documentsRequired: [
      "Copy of Birth Certificate",
      "LKG Progress Report / Transfer Record (if applicable)",
      "2 Passport-size photos & Parent ID",
    ],
    monthlyFee: MONTHLY_FEE_TABLE[3],
    sessionCharge: SESSION_CHARGES_TABLE[3],
    importantDates: [
      "Campus interaction scheduled within 2–3 days of enquiry.",
      "Seat confirmed upon one-time admission fee (₹7,000) and document check.",
    ],
  },
  {
    slug: "class-1",
    grade: "Class 1",
    stage: "Primary",
    ageRange: "6+ Years",
    overview:
      "Entry into our Primary Wing aligned with CBSE, ICSE, and WBBSE competencies—covering English, Mathematics, EVS, Languages, and Islamic Smart Classes.",
    eligibilityCriteria: [
      "Minimum age guideline: 6+ years.",
      "UKG completion and foundational reading/numeracy readiness check.",
    ],
    documentsRequired: [
      "Birth Certificate copy",
      "UKG Report Card / Transfer Certificate (if from another school)",
      "2 Passport-size photos & Guardian ID proof",
    ],
    monthlyFee: MONTHLY_FEE_TABLE[4],
    sessionCharge: SESSION_CHARGES_TABLE[4],
    importantDates: [
      "Admissions open for limited seats.",
      "Eligible to participate in Hira Olympics Sports Meet (Nov).",
    ],
  },
  {
    slug: "class-2",
    grade: "Class 2",
    stage: "Primary",
    ageRange: "7+ Years",
    overview:
      "Strengthening English reading comprehension, arithmetic operations, environmental awareness, digital literacy, and martial arts discipline.",
    eligibilityCriteria: [
      "Minimum age guideline: 7+ years.",
      "Passed Class 1 from a recognized school.",
    ],
    documentsRequired: [
      "Birth Certificate copy",
      "Class 1 Report Card & Transfer Certificate (TC)",
      "2 Passport-size photos & Guardian ID proof",
    ],
    monthlyFee: MONTHLY_FEE_TABLE[5],
    sessionCharge: SESSION_CHARGES_TABLE[5],
    importantDates: [
      "Document verification and readiness interaction at campus.",
      "School vehicle transport routes available across Dhantola & Islampur.",
    ],
  },
  {
    slug: "class-3",
    grade: "Class 3",
    stage: "Primary",
    ageRange: "8+ Years",
    overview:
      "Class 3 includes problem-solving, creative writing, discovery lab projects, Islamic Studies, and morning assembly.",
    eligibilityCriteria: [
      "Minimum age guideline: 8+ years.",
      "Passed Class 2 from a recognized school.",
    ],
    documentsRequired: [
      "Birth Certificate copy",
      "Class 2 Report Card & Transfer Certificate (TC)",
      "2 Passport-size photos & Guardian ID proof",
    ],
    monthlyFee: MONTHLY_FEE_TABLE[6],
    sessionCharge: SESSION_CHARGES_TABLE[6],
    importantDates: [
      "Limited seats available; apply online or call +91 81578 06792.",
      "Session details confirmed at office enrollment.",
    ],
  },
  {
    slug: "class-4",
    grade: "Class 4",
    stage: "Primary",
    ageRange: "9+ Years",
    overview:
      "Senior primary preparation equipping students with strong CBSE/ICSE/WBBSE-aligned foundations, confident speaking, athletics, and moral character.",
    eligibilityCriteria: [
      "Minimum age guideline: 9+ years.",
      "Passed Class 3 from a recognized school.",
    ],
    documentsRequired: [
      "Birth Certificate copy",
      "Class 3 Report Card & Transfer Certificate (TC)",
      "2 Passport-size photos & Guardian ID proof",
    ],
    monthlyFee: MONTHLY_FEE_TABLE[7],
    sessionCharge: SESSION_CHARGES_TABLE[7],
    importantDates: [
      "Admissions open for 2027 academic session.",
      "Includes participation in Hira Olympics, Cricket & Cultural showcases.",
    ],
  },
  {
    slug: "class-5",
    grade: "Class 5 (5th Standard)",
    stage: "Primary",
    ageRange: "10+ Years",
    overview:
      "Upper primary 5th standard bridge equipping students with strong CBSE/ICSE/WBBSE-aligned mastery in English, Mathematics, Science, Social Studies, Islamic Studies, and confident leadership.",
    eligibilityCriteria: [
      "Minimum age guideline: 10+ years.",
      "Passed Class 4 from a recognized school.",
    ],
    documentsRequired: [
      "Birth Certificate copy",
      "Class 4 Report Card & Transfer Certificate (TC)",
      "2 Passport-size photos & Guardian ID proof",
    ],
    importantDates: [
      "Admissions open for 2027 academic session (limited seats).",
      "Class 5 (5th Standard) fee details confirmed by the school office (+91 81578 06792).",
    ],
  },
];

export const GRADE_OPTIONS = [
  "Pre-KG",
  "Pre-Nursery",
  "Nursery",
  "KG",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5 (5th Standard)",
];
