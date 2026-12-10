import type { Metadata } from "next";

const FALLBACK_SITE_URL =
  "https://ais-pre-lffevnxjo7iquxxxjuicox-285656281837.asia-east1.run.app";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.APP_URL ||
  FALLBACK_SITE_URL
).replace(/\/+$/, "");

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-whatsapp-preview.jpg",
  width: 1200,
  height: 630,
  alt: "Hira Public School Dhantola Islampur — English Medium Pre-KG to 5th Standard Admissions 2027–28",
  type: "image/jpeg",
};

export const LOCAL_SEO_KEYWORDS = [
  "Hira Public School",
  "Hira Public School Dhantola",
  "Hira Public School Islampur",
  "best English medium school in Islampur",
  "English medium school in Dhantola",
  "primary school in Islampur West Bengal",
  "school near Iwa Chowk Dhantola",
  "Pre-KG to Class 5 school Islampur",
  "5th standard admission Islampur",
  "Nursery LKG UKG admission Dhantola",
  "Uttar Dinajpur English medium school",
  "CBSE ICSE WBBSE pattern school Islampur",
  "Islamic Smart Classes school West Bengal",
  "affordable English medium school Uttar Dinajpur",
];

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetaOptions): Metadata {
  const fullTitle = `${title} | Hira Public School`;
  return {
    title,
    description,
    keywords: [...LOCAL_SEO_KEYWORDS, ...keywords],
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "Hira Public School",
      locale: "en_IN",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
