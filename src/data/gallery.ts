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
    title: "Joyful Young Artists Showcase",
    caption:
      "Smiling primary students in Hira Public School uniforms proudly holding their colorful creative craft work.",
    category: "Events & Celebrations",
    src: "/images/campus/students-art-activity.jpg",
    alt: "Smiling Hira Public School students holding colorful house drawings",
    sourceLabel: "Official Campus Photo",
  },
  {
    id: "campus-hero-building",
    title: "Hira Public School Campus & Courtyard",
    caption:
      "Morning arrival across the sunlit arched veranda courtyard in Dhantola, Islampur.",
    category: "Campus",
    src: "/images/campus/campus-hero.jpg",
    alt: "Students walking across the sunlit courtyard of Hira Public School",
    sourceLabel: "AI Campus Visual (Swap with Real Photo)",
  },
  {
    id: "smart-classroom",
    title: "Interactive Islamic Smart Classroom",
    caption:
      "Guided phonics, shapes, and foundational learning on our digital smart board.",
    category: "Academics & Labs",
    src: "/images/facilities/facility-smart-class.jpg",
    alt: "Teacher and students engaging with an interactive smart board in the classroom",
    sourceLabel: "AI Facility Visual (Swap with Real Photo)",
  },
  {
    id: "library-discovery-lab",
    title: "School Library & Computer Discovery Corner",
    caption:
      "Storybooks, globes, and guided computer literacy stations for primary students.",
    category: "Academics & Labs",
    src: "/images/facilities/facility-library-lab.jpg",
    alt: "Students reading books and using educational computers in the library corner",
    sourceLabel: "AI Facility Visual (Swap with Real Photo)",
  },
  {
    id: "hira-olympics",
    title: "Hira Olympics — Cricket & Track Athletics",
    caption:
      "Celebrating teamwork, sprints, and cricket matches inspired by Hira Olympics '26.",
    category: "Sports",
    src: "/images/facilities/facility-sports-olympics.jpg",
    alt: "Primary school students playing cricket and sprinting on the sports ground",
    sourceLabel: "AI Sports Visual (Swap with Real Photo)",
  },
  {
    id: "martial-arts-courtyard",
    title: "Martial Arts & Morning Discipline",
    caption:
      "Structured beginner karate training on the school courtyard for balance and confidence.",
    category: "Sports",
    src: "/images/facilities/facility-martial-arts.jpg",
    alt: "Students practicing martial arts stances in rows with an instructor",
    sourceLabel: "AI Sports Visual (Swap with Real Photo)",
  },
  {
    id: "admission-drive-poster",
    title: "Pre-KG to Grade 4 Admissions Banner",
    caption:
      "Official admission highlight poster featuring curriculum tracks, martial arts, and seasonal healthy snacks.",
    category: "Campus",
    src: "/images/notices/admission-poster.jpg",
    alt: "Hira Public School Admission Open poster for Pre-KG to Grade 4",
    sourceLabel: "Official Admission Poster",
  },
];
