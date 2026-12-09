# Hira Public School — Official Website

A production-ready, responsive institutional website for **Hira Public School** (Haji Nagar, Mir Basti, Dhantola, Islampur, Uttar Dinajpur, West Bengal), built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`src/app/globals.css` design tokens)
- **Icons:** `lucide-react`
- **Source Data:** Structured institutional modules in `src/data/` compiled from `school-details.md`, `instagram-handle.txt`, `./assets/`, and `@hira__public_school`.

---

## Asset Mapping Directory

All static images and PDFs served by the website reside in `public/` so you can replace AI-generated visuals or template PDFs with real school photography and signed documents at any time without modifying page code:

| Public Path | Origin / Status | Used On |
| :--- | :--- | :--- |
| `public/images/logo-crest.png` | Real (`assets/IMG_0161.PNG`) | Sticky Header, Footer, Favicon / OpenGraph |
| `public/images/campus/campus-craft-courtyard.jpg` | Real (`assets/WhatsApp Image 2026-12-09 at 11.19.08 PM.jpeg`) | Home About Preview, Gallery |
| `public/images/campus/students-art-activity.jpg` | Real (`assets/WhatsApp Image 2026-12-09 at 11.19.09 PM.jpeg`) | Home Hero Slide 2, Facilities, Gallery |
| `public/images/notices/admission-poster.jpg` | Real (`assets/20251003_212200.jpg.jpeg`) | Home Instagram Buzz, Gallery |
| `public/images/campus/campus-hero.jpg` | AI Visual (`assets/generated/images/campus-hero.jpg`) | Home Hero Slide 1, About, Facilities, Gallery |
| `public/images/facilities/facility-smart-class.jpg` | AI Visual (`assets/generated/images/facility-smart-class.jpg`) | Home & `/facilities`, Gallery |
| `public/images/facilities/facility-library-lab.jpg` | AI Visual (`assets/generated/images/facility-library-lab.jpg`) | Home & `/facilities`, Gallery |
| `public/images/facilities/facility-sports-olympics.jpg` | AI Visual (`assets/generated/images/facility-sports-olympics.jpg`) | Home & `/facilities`, Gallery |
| `public/images/facilities/facility-martial-arts.jpg` | AI Visual (`assets/generated/images/facility-martial-arts.jpg`) | Home & `/facilities`, Gallery |
| `public/images/leadership/founder-farooq-naeemi.jpg` | Real Public Photo (`Wikimedia Commons`) | Home Founder Highlight, `/leadership` |
| `public/images/leadership/leader-md-rahuf.jpg` | AI Portrait (`assets/generated/images/leader-md-rahuf.jpg`) | `/leadership` (MD Advocate Rahuf Bukhari) |
| `public/images/leadership/leader-principal.jpg` | AI Portrait (`assets/generated/images/leader-principal.jpg`) | `/leadership` (Office of the Principal) |
| `public/documents/Hira_Public_School_Fee_Structure_2027.pdf` | Real (`assets/Hira_Public_School_Fee_Structure_2027.pdf`) | `/admissions`, `/notices`, `/mandatory-disclosure` |
| `public/documents/Hira_Public_School_Prospectus_2027.pdf` | AI Template (`assets/generated/pdfs/`) | `/admissions`, `/notices`, `/mandatory-disclosure` |
| `public/documents/Hira_Public_School_Academic_Calendar_2027.pdf` | AI Template (`assets/generated/pdfs/`) | `/academics`, `/notices`, `/mandatory-disclosure` |
| `public/documents/Hira_Public_School_Mandatory_Disclosure_Summary.pdf` | AI Template (`assets/generated/pdfs/`) | `/notices`, `/mandatory-disclosure` |

---

## How to Update Content in the Future

1. **Swap AI Photos / Portraits / PDFs with Real Files:**
   Simply overwrite the corresponding file in `public/images/...` or `public/documents/...` keeping the same filename—all `<Image>` components and PDF download links will update automatically.
2. **Update Notices & Circulars:**
   Edit `NOTICES` and `INSTAGRAM_HIGHLIGHTS` in `src/data/notices.ts`.
3. **Update Gallery Items:**
   Add image files to `public/images/` and append entries to `GALLERY_PHOTOS` in `src/data/gallery.ts`.
4. **Update Mandatory Disclosure & Statutory Codes:**
   Edit `GENERAL_INFO_ROWS`, `DISCLOSURE_DOCUMENTS`, `RESULT_ACADEMICS_ROWS`, and `STAFF_INFRASTRUCTURE_ROWS` in `src/data/disclosure.ts`.
5. **Update Fee Tables or Eligibility Criteria:**
   Edit `src/data/admissions.ts`.
6. **Connect Form Submissions to Google Sheets & Instant Email Alerts:**
   Set these environment variables in `.env.local` (locally) or in **Vercel → Project Settings → Environment Variables** (see `.env.example`):
   - `ADMISSION_WEBHOOK_URL` — Deploy `scripts/google-apps-script.gs` as a Google Apps Script Web App to save every admission enquiry and contact message into Google Sheets (and optionally send free Gmail confirmations).
   - `RESEND_API_KEY` — Sends formatted HTML email alerts to `hirapublicschool90@gmail.com` (`ADMISSION_NOTIFY_EMAIL`) and an instant confirmation receipt to the parent's email address when provided.

## Brand Kit
- **Brand Kit Files:** [assets/brand-kit.md](assets/brand-kit.md) & [assets/Hira_Public_School_Brand_Kit.pdf](assets/Hira_Public_School_Brand_Kit.pdf)
- **Fonts:** `Barlow Condensed` (architectural hero & footer wordmarks) + `Plus Jakarta Sans` (editorial statements & UI body)
- **Palette (Dream Colors #6):** Blue Sapphire `#035B7B`, Sky Blue `#62EAF9`, Chrome Yellow `#FFAA00`, Metallic Yellow `#FFDD15`, Metallic Seaweed `#167B7B`, Vivid Lime Green `#B0D80B`, Deep Obsidian `#041B26`

---

## Local Development & Verification

```bash
npm install
npm run dev
```

For production build verification:

```bash
npm run build
npm run start
```
