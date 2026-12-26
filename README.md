# OM SAKTHI LOAN CONSULTING — Bilingual Web Application

Production React + TypeScript + Vite web application for **OM SAKTHI LOAN CONSULTING**, a loan consultancy managed by **Mr. R. Rajesh** in **Neyveli Township, Tamil Nadu, India**.

Supports full **English (`en`)** and **Tamil (`ta` Unicode)** switching across all pages, routes, service categories, validation messages, and SEO metadata.

---

## Tech Stack

- **Framework:** React 19 + TypeScript (strict mode)
- **Bundler:** Vite 6
- **Routing:** React Router v7
- **Styling:** Tailwind CSS 3 + custom golden-yellow & warm-white theme tokens (`src/styles/theme.css`)
- **Icons:** Lucide React
- **Fonts:** Inter + Noto Sans Tamil

---

## Project Structure

```text
├── Assets/                          # Original client-provided assets (preserved untouched)
│   ├── OM_SAKTHI_INTRO.mp4          # Original 9:16 portrait intro video (1080x1920, ~5s)
│   ├── OM_SAkTHI_LOGO.png           # Original OM Sakthi Loan Consulting logo (1350x1165)
│   └── OM_SAKTHI_1.jpeg             # Original promotional flyer reference
├── public/
│   ├── assets/
│   │   ├── intro/OM_SAKTHI_INTRO.mp4
│   │   ├── logo/OM_SAkTHI_LOGO.png
│   │   └── services/*.webp          # 10 landscape 4:3 (960x720) service images
│   ├── favicon-32x32.png
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── App.tsx                  # Root shell, intro overlay, header, mobile nav, floating WhatsApp
│   │   └── router.tsx               # Client routes (/, /services, /manager, /contact, /enquiry, *)
│   ├── components/                  # Reusable UI components (Header, IntroVideo, EnquiryForm, etc.)
│   ├── data/
│   │   ├── districts.ts             # All 38 Tamil Nadu districts (EN & TA)
│   │   └── services.ts              # 10 deduplicated service definitions & verified contact config
│   ├── hooks/
│   │   └── useLanguage.tsx          # Bilingual state, localStorage persistence, <html lang> sync
│   ├── i18n/
│   │   ├── en.ts                    # Complete English dictionary
│   │   ├── ta.ts                    # Complete Tamil Unicode dictionary
│   │   └── types.ts
│   ├── pages/                       # HomePage, ServicesPage, ManagerPage, ContactPage, EnquiryPage, NotFoundPage
│   ├── services/
│   │   └── enquiryService.ts        # Modular API submission + URL-encoded WhatsApp fallback
│   └── styles/
├── .env.example
└── package.json
```

---

## Setup & Local Development

### Prerequisites

- Node.js 18+ (tested with Node 22)
- npm 9+

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### TypeScript Check & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Configuration & Optional Environment Variables

Copy `.env.example` to `.env` if deploying with custom environment settings:

- `VITE_ENQUIRY_API_URL`: Optional HTTPS backend endpoint (`POST` JSON) to store/forward enquiries.
  - When left blank, `src/services/enquiryService.ts` automatically prepares a structured, URL-encoded WhatsApp message to **`+91 94888 49029`** (`https://wa.me/919488849029`) and informs the user that confirmation in WhatsApp is required.
- `VITE_SITE_URL`: Optional canonical domain (e.g., `https://yourdomain.in`) used by `src/components/SEO.tsx` to inject `<link rel="canonical">`.

---

## Contact Details Configured

- **Phone (Click-to-Call):** `63698 97475` (`tel:+916369897475`)
- **Optional Alternate Phone:** `94428 12481` (`tel:+919442812481`)
- **WhatsApp:** `94888 49029` (`https://wa.me/919488849029`)
- **Office Location:** Neyveli Township, Tamil Nadu, India
- **Manager:** Mr. R. Rajesh

---

## Deployment Guidance

1. Build the static bundle with `npm run build` (outputs to `dist/`).
2. Deploy `dist/` to any static hosting provider (Cloudflare Pages, Vercel, Netlify, Nginx, or Apache).
3. Configure SPA fallback routing so all client routes (`/services`, `/manager`, `/contact`, `/enquiry`) rewrite to `/index.html`.
4. Once an official domain is attached, set `VITE_SITE_URL` and update `public/sitemap.xml` URLs with the full domain origin.
