import type { Metadata } from "next";
import { Barlow_Condensed, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingContactWidget } from "@/components/layout/FloatingContactWidget";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { ScrollIntroObserver } from "@/components/ui/ScrollIntroObserver";
import { SCHOOL_INFO } from "@/data/school";
import { DEFAULT_OG_IMAGE, LOCAL_SEO_KEYWORDS, SITE_URL } from "@/lib/seo";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Hira Public School | Best English Medium School in Dhantola, Islampur (Pre-KG to 5th Standard)",
    template: "%s | Hira Public School",
  },
  description:
    "Hira Public School in Dhantola, Islampur, Uttar Dinajpur, West Bengal offers English-medium Pre-KG to Class 5 (5th Standard) education aligned with CBSE, ICSE & WBBSE, Islamic Smart Classes, martial arts, and transparent fees.",
  keywords: LOCAL_SEO_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Hira Public School — English Medium (Pre-KG to 5th Standard) | Dhantola, Islampur",
    description:
      "2027–28 Admissions Open for Pre-KG to Class 5 (5th Standard). CBSE, ICSE & WBBSE aligned English-medium learning with Islamic Smart Classrooms in Dhantola, Islampur, West Bengal.",
    url: "/",
    siteName: "Hira Public School",
    type: "website",
    locale: "en_IN",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hira Public School — Pre-KG to 5th Standard | Dhantola, Islampur",
    description:
      "2027–28 Admissions Open for Pre-KG to Class 5 (5th Standard) in Dhantola, Islampur, Uttar Dinajpur.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  icons: {
    icon: "/images/logo-crest.png",
    apple: "/images/logo-crest.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schoolJsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: SCHOOL_INFO.name,
    alternateName: "HPS Dhantola Islampur",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-crest.png`,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
    email: SCHOOL_INFO.email,
    foundingDate: "2019",
    description:
      "English-medium primary and pre-primary school in Dhantola, Islampur, Uttar Dinajpur, West Bengal offering Pre-KG through Class 5 (5th Standard) aligned with CBSE, ICSE & WBBSE patterns.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Haji Nagar, Mir Basti, Dhantola, Near Iwa Chowk",
      addressLocality: "Islampur",
      addressRegion: "West Bengal",
      postalCode: "733202",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.265,
      longitude: 88.19,
    },
    areaServed: [
      { "@type": "Place", name: "Dhantola, Islampur" },
      { "@type": "Place", name: "Iwa Chowk, Islampur" },
      { "@type": "City", name: "Islampur" },
      { "@type": "AdministrativeArea", name: "Uttar Dinajpur, West Bengal" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "14:00",
      },
    ],
    telephone: SCHOOL_INFO.phones.map((p) => p.display),
    sameAs: [SCHOOL_INFO.instagram.url],
  };

  const fetchGuardScript = `
    (function() {
      try {
        window.addEventListener('error', function(e) {
          var msg = (e && e.message) ? String(e.message) : '';
          var file = (e && e.filename) ? String(e.filename) : '';
          if (
            msg.indexOf('Cannot set property fetch') !== -1 ||
            file.indexOf('chrome-extension://') === 0
          ) {
            e.preventDefault();
            e.stopImmediatePropagation();
            return false;
          }
        }, true);

        var origDefineProperty = Object.defineProperty;
        function makeWritableFetchDescriptor(desc) {
          if (!desc || !desc.get || desc.set) return desc;
          var getter = desc.get;
          var currentOverride = undefined;
          return {
            configurable: true,
            enumerable: desc.enumerable !== false,
            get: function() {
              return currentOverride !== undefined ? currentOverride : getter.call(this);
            },
            set: function(v) {
              if (typeof v === 'function') {
                currentOverride = v;
              }
            }
          };
        }

        function patchTarget(t) {
          if (!t) return;
          var desc = Object.getOwnPropertyDescriptor(t, 'fetch');
          if (desc && desc.get && !desc.set && desc.configurable !== false) {
            origDefineProperty.call(Object, t, 'fetch', makeWritableFetchDescriptor(desc));
          }
        }

        var proto = Object.getPrototypeOf(window);
        patchTarget(window);
        patchTarget(proto);
        if (typeof Window !== 'undefined') patchTarget(Window.prototype);

        Object.defineProperty = function(target, prop, descriptor) {
          if (
            prop === 'fetch' &&
            (target === window || target === proto || (typeof Window !== 'undefined' && target === Window.prototype))
          ) {
            descriptor = makeWritableFetchDescriptor(descriptor);
          }
          return origDefineProperty.call(Object, target, prop, descriptor);
        };
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${barlow.variable} ${playfair.variable} ${jakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: fetchGuardScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-surface text-ink"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <ScrollProgressBar />
        <ScrollIntroObserver />
        <SiteHeader />
        <main id="main-content" className="flex-1" suppressHydrationWarning>
          {children}
        </main>
        <SiteFooter />
        <FloatingContactWidget />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd) }}
        />
      </body>
    </html>
  );
}
