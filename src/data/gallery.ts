export type GalleryCategory =
  | "All"
  | "Campus"
  | "Academics & Labs"
  | "Events & Celebrations"
  | "Sports";

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  src: string;
  alt: string;
  sourceLabel: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Campus",
  "Academics & Labs",
  "Events & Celebrations",
  "Sports",
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "craft-courtyard",
    title: "Courtyard Craft Exhibition & Inauguration Wing",
    caption:
      "Students displaying handmade house collages beside the March 2023 Hira Education Centre inauguration plaque.",
    category: "Events & Celebrations",
    src: "/images/campus/campus-craft-courtyard.jpg",
    alt: "Hira Public School students holding craft drawings beside the campus inauguration plaque",
    sourceLabel: "Official Campus Photo",
  },
  {
    id: "students-art-closeup",
    title: "Student Craft Projects",
    caption:
      "Students display paper house models made during a school activity.",
    category: "Events & Celebrations",
    src: "/images/campus/students-art-activity.jpg",
    alt: "Smiling Hira Public School students holding colorful house drawings",
    sourceLabel: "Official Campus Photo",
  },
  {
    id: "campus-hero-building",
    title: "Campus and Courtyard Illustration",
    caption:
      "Illustration of a school building and courtyard. Contact the school to arrange a campus visit.",
    category: "Campus",
    src: "/images/campus/campus-hero.jpg",
    alt: "Students walking across the sunlit courtyard of Hira Public School",
    sourceLabel: "Illustration",
  },
  {
    id: "smart-classroom",
    title: "Smart Classroom Illustration",
    caption:
      "Illustration of a teacher using a digital smart board during a lesson.",
    category: "Academics & Labs",
    src: "/images/facilities/facility-smart-class.jpg",
    alt: "Teacher and students engaging with an interactive smart board in the classroom",
    sourceLabel: "Illustration",
  },
  {
    id: "library-discovery-lab",
    title: "Library and Computer Corner Illustration",
    caption:
      "Illustration of pupils reading and using computers in a school library corner.",
    category: "Academics & Labs",
    src: "/images/facilities/facility-library-lab.jpg",
    alt: "Students reading books and using educational computers in the library corner",
    sourceLabel: "Illustration",
  },
  {
    id: "hira-olympics",
    title: "Sports Day Illustration",
    caption:
      "Illustration of pupils taking part in cricket and track events.",
    category: "Sports",
    src: "/images/facilities/facility-sports-olympics.jpg",
    alt: "Primary school students playing cricket and sprinting on the sports ground",
    sourceLabel: "Illustration",
  },
  {
    id: "martial-arts-courtyard",
    title: "Martial Arts Illustration",
    caption:
      "Illustration of a martial arts class practicing in a school courtyard.",
    category: "Sports",
    src: "/images/facilities/facility-martial-arts.jpg",
    alt: "Students practicing martial arts stances in rows with an instructor",
    sourceLabel: "Illustration",
  },
  {
    id: "admission-drive-poster",
    title: "Admissions Drive Poster (Now Extended Through 5th Standard)",
    caption:
      "Official admission highlight poster featuring curriculum tracks, martial arts, and seasonal healthy snacks—now welcoming admissions from Pre-KG through Class 5 (5th Standard).",
    category: "Campus",
    src: "/images/notices/admission-poster.jpg",
    alt: "Hira Public School Admission Open poster highlighting curriculum and activities",
    sourceLabel: "Official Admission Poster",
  },
];
