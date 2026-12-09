export interface NavItem {
  label: string;
  href: string;
  columns?: 1 | 2;
  children?: { label: string; href: string; description?: string }[];
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  displayText?: string;
  label: string;
  sublabel: string;
}

export interface FacilityItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface LeadershipProfile {
  id: string;
  role: string;
  designationBadge: string;
  credentials: string[];
  name: string;
  nameNote: string;
  quote: string;
  message: string[];
  image: string;
  imageAlt: string;
}

export const BRAND_KIT = {
  palette: [
    { name: "Blue Sapphire", hex: "#035B7B", usage: "Primary institutional surface, dark bands & headings" },
    { name: "Sky Blue", hex: "#62EAF9", usage: "Electric cyan highlights & dark-mode status tags" },
    { name: "Chrome Yellow", hex: "#FFAA00", usage: "Primary Apply CTAs, hero wordmark & directional accents" },
    { name: "Metallic Yellow", hex: "#FFDD15", usage: "Uniform-inspired highlights & hover fills" },
    { name: "Metallic Seaweed", hex: "#167B7B", usage: "Secondary surfaces, fee bands & action accents" },
    { name: "Vivid Lime Green", hex: "#B0D80B", usage: "Admissions-open pills & readiness indicators" },
  ],
  fonts: {
    display: "Barlow Condensed (Architectural Hero & Footer Wordmark)",
    body: "Plus Jakarta Sans (Editorial Statements & Geometric UI)",
  },
};

export const SCHOOL_INFO = {
  name: "Hira Public School",
  shortName: "HPS Islampur",
  medium: "English Medium",
  tagline: "School is not just a building, it's a pathway to the future.",
  establishedNote: "Est. 2019 (Crest) · Campus Wing Inaugurated March 2023",
  gradesRange: "Pre-KG – Class 4",
  locationShort: "Dhantola, Islampur, West Bengal",
  address:
    "Haji Nagar, Mir Basti, Dhantola, P.O. Dhantola, P.S. Islampur, Near Iwa Chowk, Dist. Uttar Dinajpur, West Bengal",
  mapQuery: "Dhantola, Islampur, Uttar Dinajpur, West Bengal",
  phones: [
    {
      label: "New Admissions & Fee Desk",
      shortLabel: "Admissions Desk",
      display: "+91 73563 54353",
      raw: "917356354353",
      whatsappPrompt:
        "Hello Hira Public School, I would like information about admissions and fees (Pre-KG to Class 4).",
    },
    {
      label: "Pre-Primary & Campus Visits",
      shortLabel: "Campus Visits",
      display: "+91 99475 65954",
      raw: "919947565954",
      whatsappPrompt:
        "Hello, we would like to visit the Hira Public School campus in Dhantola. Our preferred date is: ",
    },
    {
      label: "General Office & Transport",
      shortLabel: "General & Transport",
      display: "+91 81578 06792",
      raw: "918157806792",
      whatsappPrompt:
        "Hello Hira Public School, I have a query regarding school transport and office timings.",
    },
  ],
  whatsappNumber: "917356354353",
  email: "hirapublicschool90@gmail.com",
  emailStatusNote: "Official school office email",
  officeHours: "Monday – Saturday: 8:00 AM – 2:00 PM",
  instagram: {
    handle: "@hira__public_school",
    url: "https://www.instagram.com/hira__public_school/",
    followers: "1,493",
    posts: "147",
    bio: "School is not just a building, it's a pathway to the future · Iwa Chowk | Dhantola | West Bengal",
  },
  documents: {
    feeStructure: "/documents/Hira_Public_School_Fee_Structure_2027.pdf",
    prospectus: "/documents/Hira_Public_School_Prospectus_2027.pdf",
    academicCalendar: "/documents/Hira_Public_School_Academic_Calendar_2027.pdf",
    mandatoryDisclosure: "/documents/Hira_Public_School_Mandatory_Disclosure_Summary.pdf",
  },
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Our School",
    href: "/about",
    columns: 1,
    children: [
      {
        label: "About Us",
        href: "/about",
        description: "Our story, ethos & March 2023 campus milestone",
      },
      {
        label: "Vision & Mission",
        href: "/vision-mission",
        description: "Guiding purpose and 5 core institutional values",
      },
      {
        label: "Leadership & Governance",
        href: "/leadership",
        description: "Founder, Managing Director, Principal & SMC",
      },
      {
        label: "Facilities",
        href: "/facilities",
        description: "Smart classrooms, library, sports & martial arts",
      },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    columns: 2,
    children: [
      { label: "Admissions Overview", href: "/admissions" },
      { label: "Pre-KG", href: "/admissions/pre-kg" },
      { label: "Pre-Nursery", href: "/admissions/pre-nursery" },
      { label: "Nursery", href: "/admissions/nursery" },
      { label: "KG", href: "/admissions/kg" },
      { label: "LKG", href: "/admissions/lkg" },
      { label: "UKG", href: "/admissions/ukg" },
      { label: "Class 1", href: "/admissions/class-1" },
      { label: "Class 2", href: "/admissions/class-2" },
      { label: "Class 3", href: "/admissions/class-3" },
      { label: "Class 4", href: "/admissions/class-4" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    columns: 1,
    children: [
      {
        label: "Curriculum & Pedagogy",
        href: "/academics",
        description: "CBSE, ICSE & WBBSE aligned Pre-KG to Class 4 framework",
      },
      {
        label: "Co-Curricular & Calendar",
        href: "/academics#co-curricular",
        description: "Martial arts, Hira Olympics & annual campus schedule",
      },
    ],
  },
  { label: "Notices", href: "/notices" },
  { label: "Gallery", href: "/gallery" },
  { label: "Mandatory Disclosure", href: "/mandatory-disclosure" },
];

export const KEY_COUNTERS: StatItem[] = [
  {
    id: "grades",
    value: 10,
    suffix: " Levels",
    displayText: "Pre-KG – Cl. 4",
    label: "Classes Offered",
    sublabel: "Early Years & Primary English Medium",
  },
  {
    id: "programs",
    value: 6,
    suffix: "+",
    label: "Co-Curricular Tracks",
    sublabel: "Smart Classes, Martial Arts, Sports & Arts",
  },
  {
    id: "community",
    value: 1493,
    suffix: "+",
    label: "Instagram Community",
    sublabel: "@hira__public_school followers & families",
  },
  {
    id: "journey",
    value: 2019,
    suffix: "",
    displayText: "Since 2019",
    label: "Dedicated Legacy",
    sublabel: "Serving Dhantola & Islampur families",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Aligned Multi-Board Foundation",
    description:
      "Structured English-medium academics aligned with CBSE, ICSE, and WBBSE foundational benchmarks from Pre-KG to Class 4.",
    icon: "BookOpen",
  },
  {
    title: "Islamic Smart Classes",
    description:
      "Interactive digital classroom learning seamlessly paired with daily Sunnah etiquette, moral values, and Islamic character building.",
    icon: "MonitorPlay",
  },
  {
    title: "Trained & Caring Educators",
    description:
      "Dedicated teachers who nurture foundational literacy, joyful curiosity, and individualized attention for every child.",
    icon: "Users",
  },
  {
    title: "Martial Arts & Hira Olympics",
    description:
      "Structured martial arts training, morning assemblies, and annual Hira Olympics sports meets that build confidence and fitness.",
    icon: "Award",
  },
  {
    title: "Seasonal Fruits & Healthy Snacks",
    description:
      "Whole-child care on campus featuring nutritious seasonal fruits and healthy snacks to support growing young learners.",
    icon: "HeartHandshake",
  },
  {
    title: "Transparent, Affordable Fees",
    description:
      "Quality English-medium education in Dhantola, Islampur with an open, clearly itemized fee structure for parents.",
    icon: "ShieldCheck",
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "smart-classrooms",
    number: "01",
    title: "Islamic Smart Classrooms",
    shortDesc:
      "Bright classrooms equipped with interactive smart boards blending visual phonics, numeracy, and moral instruction.",
    fullDesc:
      "Our bright, well-ventilated classrooms bring foundational lessons to life with digital smart boards, visual storytelling, and interactive phonics—integrated with Islamic moral education and daily Sunnah values.",
    highlights: [
      "Interactive smart board visuals for Pre-KG to Class 4",
      "Child-friendly seating and bright learning displays",
      "Daily moral & Sunnah etiquette reinforcement",
    ],
    image: "/images/facilities/facility-smart-class.jpg",
    imageAlt: "Teacher guiding young Hira Public School students on an interactive smart board",
  },
  {
    id: "library-computer-lab",
    number: "02",
    title: "Library & Discovery Lab",
    shortDesc:
      "Curated children's reading corner paired with guided early computer literacy and hands-on discovery stations.",
    fullDesc:
      "Students build early reading habits with illustrated storybooks, encyclopedias, and globes while gaining age-appropriate digital familiarity at guided computer learning stations.",
    highlights: [
      "Age-graded English, vernacular & moral storybooks",
      "Guided beginner computer & digital literacy stations",
      "Hands-on models for Early Science & EVS exploration",
    ],
    image: "/images/facilities/facility-library-lab.jpg",
    imageAlt: "Primary students exploring books and educational computers in the school library corner",
  },
  {
    id: "sports-playground",
    number: "03",
    title: "Sports & Hira Olympics Ground",
    shortDesc:
      "Active outdoor play, cricket matches, musical chair races, and our flagship Hira Olympics & Little Olympians meets.",
    fullDesc:
      "Physical vitality is central to childhood at Hira Public School. Our open courtyard and playground host daily games, cricket practice, and annual Hira Olympics & Little Olympians athletic meets.",
    highlights: [
      "Annual Hira Olympics (Classes 1–4) & Little Olympians (Pre-School)",
      "Team cricket, sprint tracks, and fun relay races",
      "Daily structured outdoor recreation",
    ],
    image: "/images/facilities/facility-sports-olympics.jpg",
    imageAlt: "Students in yellow sports uniforms playing cricket and sprinting on the school ground",
  },
  {
    id: "martial-arts",
    number: "04",
    title: "Martial Arts & Morning Assembly",
    shortDesc:
      "Guided martial arts discipline and uplifting 'Warm Morning' courtyard assemblies that build posture and self-confidence.",
    fullDesc:
      "Every school day opens with a warm, disciplined courtyard assembly. Alongside regular martial arts training, students develop focus, self-defense awareness, respect, and teamwork.",
    highlights: [
      "Trained martial arts instruction for primary learners",
      "Daily 'Warm Morning' prayer & assembly routine",
      "Focus, balance, and respectful peer conduct",
    ],
    image: "/images/facilities/facility-martial-arts.jpg",
    imageAlt: "Young students practicing martial arts stances in rows on the sunlit courtyard",
  },
  {
    id: "arts-surprise-activities",
    number: "05",
    title: "Arts, Crafts & Surprise Activities",
    shortDesc:
      "Hands-on model making, drawing showcases, stage skits, and creative surprise activity days.",
    fullDesc:
      "Creativity thrives through regular craft workshops, architectural paper-house collages, stage dramas, and surprise activity sessions designed to build joyful expression and fine motor skills.",
    highlights: [
      "Weekly drawing, paper-craft & model-making sessions",
      "Stage skits, Children's Day & cultural showcases",
      "Surprise creative activities across all classes",
    ],
    image: "/images/campus/students-art-activity.jpg",
    imageAlt: "Hira Public School students joyfully displaying colorful house craft drawings",
  },
  {
    id: "campus-safety-nutrition",
    number: "06",
    title: "Safe Campus, Transport & Nutrition",
    shortDesc:
      "Supervised campus environment, optional school vehicle connectivity, and seasonal fruits & healthy snacks provided.",
    fullDesc:
      "Parents trust Hira Public School for holistic care—from a secure walled courtyard and optional monthly school vehicle routes across Dhantola & Islampur to nutritious seasonal fruits and snacks.",
    highlights: [
      "Seasonal fruits & healthy snacks provided on campus",
      "Affordable monthly vehicle transport option",
      "Supervised courtyard & attentive care for Pre-KG to Class 4",
    ],
    image: "/images/campus/campus-hero.jpg",
    imageAlt: "Hira Public School two-story building and sunlit courtyard with walking students",
  },
];

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: "founder",
    role: "Founder",
    designationBadge: "Founder · Hira Public School",
    name: "Dr. Muhammed Farooq Naeemi Al Bukhari",
    nameNote: "Verified public portrait (Wikimedia Commons)",
    credentials: [
      "Founder, Hira Public School (Dhantola, West Bengal)",
      "General Secretary, Indian Welfare Association (IWA)",
      "Director, Quadisiyya Islamic Complex & Tayba Centre (Kollam, Kerala)",
      "National President, Sunni Students' Federation (SSF) · Author & Scholar",
    ],
    quote:
      "School is not just a building, it's a pathway to the future—illuminating minds with knowledge and hearts with prophetic grace and values.",
    message: [
      "When we laid the foundation for Hira Public School in Dhantola, Islampur, our vision was to build a sanctuary of learning where rural and semi-urban families could access high-standard English-medium education enriched by moral clarity and spiritual warmth.",
      "Working hand in hand with the Indian Welfare Association (IWA), dedicated scholars, and generous community patrons—including the March 2023 inauguration of our Hira Education Centre wing—we continue to expand opportunities so every child learns with dignity, curiosity, and ethical strength.",
      "Education at its finest transforms not just one student, but an entire generation. May Hira Public School continue to nurture thoughtful, compassionate leaders for tomorrow.",
    ],
    image: "/images/leadership/founder-farooq-naeemi.jpg",
    imageAlt: "Dr. Muhammed Farooq Naeemi Al Bukhari, Founder of Hira Public School",
  },
  {
    id: "managing-director",
    role: "Managing Director",
    designationBadge: "Managing Director · Hira Public School",
    name: "Advocate Rahuf Bukhari",
    nameNote: "Representative portrait (to be replaced with actual MD photo)",
    credentials: [
      "Managing Director, Hira Public School",
      "Legal Counsel & Institutional Governance Lead",
    ],
    quote:
      "Strong governance, transparent policies, and deep care for every family ensure our school remains both trustworthy and accessible.",
    message: [
      "At Hira Public School, institutional stewardship means honoring every promise we make to parents—from transparent, clearly itemized fees and safe campus transport to dedicated educators and ethical administration.",
      "As Managing Director, my focus is ensuring that our academic vision translates into reliable day-to-day operations, compliant public disclosures, and continuous campus growth across Dhantola and Islampur.",
      "We are deeply grateful to the parents and community members who entrust their children's foundational years to our care.",
    ],
    image: "/images/leadership/leader-md-rahuf.jpg",
    imageAlt: "Representative portrait for Advocate Rahuf Bukhari, Managing Director of Hira Public School",
  },
  {
    id: "principal",
    role: "Principal",
    designationBadge: "Principal · Academic Head",
    name: "Office of the Principal",
    nameNote: "Representative portrait (actual Principal name & photo to be updated by office)",
    credentials: [
      "Academic & Campus Leadership (Pre-KG to Class 4)",
    ],
    quote:
      "Every morning assembly begins with warmth, discipline, and purpose—making every school day safe, joyful, and meaningful.",
    message: [
      "Welcome to Hira Public School. From Pre-KG and Nursery through Class 4, our trained educators focus closely on each child's foundational literacy, numeracy, creativity, and everyday manners.",
      "Whether students are exploring concepts in our Islamic Smart Classes, crafting colorful models with classmates, practicing martial arts in the courtyard, or cheering at the annual Hira Olympics, we strive to cultivate both capability and kindness.",
      "We warmly invite parents to visit our Dhantola campus near Iwa Chowk, meet our teachers, and partner with us in your child's earliest and most formative years.",
    ],
    image: "/images/leadership/leader-principal.jpg",
    imageAlt: "Representative portrait for Hira Public School Principal",
  },
];

export const INAUGURATION_PATRONS = {
  eventTitle: "Hira Education Centre Campus Wing Inauguration",
  date: "March 2023 (Sunday)",
  sourceNote: "Inscribed on the official campus wall plaque (Indian Welfare Association / Hira Education Centre)",
  inauguratedBy: "H. Izzudheen Kamil Saquafi (Kerala)",
  inPresenceOf: [
    "Dr. Muhammed Kunju Saquafi (Kerala)",
    "Sayyid Suhail Saquafi (Kerala)",
    "Dr. Muhammed Farooq Naeemi Al Bukhari",
  ],
  donatedBy: "Mansoorudheen (Kallambalam, Kerala)",
};

export const ACADEMIC_STAGES = [
  {
    stage: "Early Years / Pre-Primary",
    grades: "Pre-KG · Pre-Nursery · Nursery · KG · LKG · UKG",
    ageRange: "2.5 – 6 Years",
    summary:
      "Gentle transition from home to school through phonics, sensory crafts, moral stories, seasonal nutrition, and Little Olympians play.",
    subjects: [
      "English Phonics & Rhymes",
      "Early Numeracy & Shapes",
      "Moral Habits & Sunnah Etiquette",
      "Art, Craft & Surprise Activities",
    ],
  },
  {
    stage: "Primary Foundation Wing",
    grades: "Class 1 · Class 2 · Class 3 · Class 4",
    ageRange: "6 – 10 Years",
    summary:
      "Structured English-medium learning aligned with CBSE, ICSE, and WBBSE competencies—strengthening reading fluency, math reasoning, and digital awareness.",
    subjects: [
      "English & Grammar",
      "Mathematics & Mental Reasoning",
      "Environmental Studies (EVS)",
      "Languages, Islamic Studies & Smart Classes",
    ],
  },
];

export const CORE_VALUES = [
  {
    number: "01",
    title: "Faith & Moral Integrity",
    description: "Grounding daily speech and conduct in Sunnah manners, honesty, and respect for elders.",
  },
  {
    number: "02",
    title: "Academic Curiosity",
    description: "Building joyful reading, questioning, and problem-solving habits from the earliest years.",
  },
  {
    number: "03",
    title: "Joyful Creativity",
    description: "Celebrating arts, crafts, stage dramas, and hands-on surprise activities every week.",
  },
  {
    number: "04",
    title: "Discipline & Vitality",
    description: "Cultivating confidence and physical fitness through martial arts and Hira Olympics.",
  },
  {
    number: "05",
    title: "Community Care",
    description: "Working closely with Dhantola and Islampur families to keep quality schooling welcoming and affordable.",
  },
];
