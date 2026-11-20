<div align="center">

# 🕌 Al-Safar Travel (السفر للسياحة)
### Modern, High-Performance Umrah & Hajj Travel Platform

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![i18next](https://img.shields.io/badge/i18n-EN_|_FR_|_AR-26A69A?style=for-the-badge&logo=i18next&logoColor=white)](https://www.i18next.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Vitest](https://img.shields.io/badge/Tested_with-Vitest-FCC72B?style=for-the-badge&logo=vitest&logoColor=black)](https://vitest.dev/)

<p align="center">
  A production-ready web platform for religious tourism and Umrah/Hajj pilgrimage booking. Built with an elegant Islamic-inspired aesthetic, full bi-directional (LTR & RTL) multilingual support, dark/light theme switching, and instant, zero-lag page navigation.
</p>

[✨ Live Demo](https://al-safar-travel-sigma.vercel.app) • [📖 Documentation](#table-of-contents) • [💼 Hire the Developer](#author--freelance-contact)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Front-End Engineering Highlights](#front-end-engineering-highlights)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Getting Started](#getting-started)
- [Database & Backend Integration (Supabase)](#database--backend-integration-supabase)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Author & Freelance Contact](#author--freelance-contact)

---

## 🌟 Overview

**Al-Safar Travel** is a bespoke front-end web application crafted for travel agencies specializing in sacred journeys (Umrah and Hajj). Designed to bridge the gap between luxury hospitality and spiritual clarity, it offers:

- **Instant, responsive browsing** with zero perceived latency across devices.
- **Multilingual localization** supporting Arabic (العربية), French (Français), and English with automatic layout inversion (`dir="rtl"`).
- **Streamlined conversion flow** allowing pilgrims to explore tailored packages, pre-fill booking forms with a single click, or initiate instant WhatsApp discussions.

This project was built to demonstrate **high-standard commercial front-end development**, clean architectural patterns, responsive design, and robust UX/UI principles.

---

## 🚀 Key Features

### 🌍 Multilingual & Bi-Directional (LTR / RTL)
- Seamless real-time language switcher supporting **English**, **French**, and **Arabic**.
- Automatic dynamic direction switching (`document.documentElement.dir = 'rtl' | 'ltr'`) ensuring authentic typography, reversed icons, and culturally attuned reading flow.

### 🌓 Dark / Light Theme Engine
- Custom-tailored dark and light palettes featuring Islamic-inspired emerald greens, radiant golds, and soft creams.
- Persistent user theme preference powered by `next-themes` and CSS custom variables.

### 🕌 Curated Package Catalog
- Structured packages (**Economy**, **Standard**, **VIP**, and **Ramadan**) highlighting hotel distance from the Haram, duration, transportation, and comprehensive included services.
- Visual badges for "Most Popular", "Premium", and "Limited" packages.

### 📅 Seamless Booking & Inquiry Flow
- **One-Click Pre-Selection**: Clicking "Book This Package" on any card dynamically pre-selects the package on the booking page via URL search parameters (`/booking?package=vip`).
- Comprehensive form validation with field requirement indicators and responsive user feedback via Sonner toast notifications.
- Ready for Supabase data persistence with zero-configuration fallback for demonstration environments.

### 📖 Step-by-Step Umrah Guide & Tips
- Educational interactive guide breaking down the rituals of Umrah:
  1. **Ihram (Intention)**
  2. **Tawaf (Circumambulation)**
  3. **Sa'i (Walking between Safa & Marwah)**
  4. **Halq / Taqsir (Shaving / Trimming)**
- Practical preparation advice on packing, hydration, health precautions, and Miqat guidelines.

### 💬 Instant Contact & Location Map
- Office information, working hours, and integrated Google Maps embed.
- Floating quick-action **WhatsApp consultation button** with direct international dialing format.
- Interactive contact form with automated confirmation state.

### ⚡ Performance & Zero-Lag Routing
- **Instant route transitions**: Cleaned of heavy delayed staggers and jarring entrance delays for an immediate, responsive feel.
- **Automatic scroll restoration**: `ScrollToTop` hook ensures every route change brings the user cleanly to the top of the viewport.

---

## 💡 Front-End Engineering Highlights

| Practice | Implementation |
| :--- | :--- |
| **Component Architecture** | Modular, reusable UI components built with Radix UI primitives and Tailwind CSS. |
| **Strict Type Safety** | 100% TypeScript with comprehensive interfaces for packages, forms, and database schemas. |
| **Code Splitting & Optimization** | Rollup manual chunking dividing vendor, icons, Supabase, and application code to optimize load times. |
| **Bi-Directional RTL Support** | True CSS logical properties and Tailwind `rtl:` modifiers for seamless Arabic mirroring. |
| **Responsive Design** | Fluid layouts optimized across mobile phones, tablets, laptops, and ultra-wide displays. |
| **SEO & Accessibility** | Semantic HTML5 structure, descriptive ARIA attributes, meta tags, and open graph markup. |

---

## 🛠️ Tech Stack

| Domain | Technology | Description |
| :--- | :--- | :--- |
| **Core Framework** | [React 18](https://react.dev/) | Modern UI library with concurrent features |
| **Build Tool** | [Vite 5](https://vitejs.dev/) | Ultra-fast development server & Rollup bundler |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | End-to-end type safety & developer ergonomics |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first CSS framework with custom theme tokens |
| **UI Primitives** | [Radix UI](https://www.radix-ui.com/) / [shadcn/ui](https://ui.shadcn.com/) | Accessible, unstyled UI primitives |
| **Icons** | [Lucide React](https://lucide.dev/) | Consistent, lightweight vector icons |
| **Internationalization** | [i18next](https://www.i18next.com/) + `react-i18next` | Industry-standard localization framework |
| **Routing** | [React Router v6](https://reactrouter.com/) | Client-side routing with nested navigation |
| **Backend & DB** | [Supabase](https://supabase.com/) | PostgreSQL backend for bookings & inquiries |
| **Testing** | [Vitest](https://vitest.dev/) + React Testing Library | Fast unit and integration testing suite |

---

## 📁 Project Architecture

```
al-safar-travel/
├── public/                     # Static assets (logo.svg, robots.txt)
├── src/
│   ├── assets/                 # High-resolution optimized images
│   ├── components/             # Reusable UI & Layout components
│   │   ├── ui/                 # Accessible primitives (shadcn / Radix)
│   │   ├── Navbar.tsx          # Navigation bar with language & theme switch
│   │   ├── Footer.tsx          # Comprehensive footer with quick links
│   │   ├── PackageCard.tsx     # Reusable pricing & package card
│   │   ├── SectionHeading.tsx  # Styled section header with gold accent
│   │   ├── ScrollToTop.tsx     # Route change scroll position restoration
│   │   ├── ThemeToggle.tsx     # Dark / Light mode toggle button
│   │   └── WhatsAppButton.tsx  # Floating WhatsApp direct-dial CTA
│   ├── data/
│   │   └── packages.ts         # Static fallback package definitions & types
│   ├── hooks/                  # Custom React hooks (use-mobile, use-toast)
│   ├── integrations/
│   │   └── supabase/           # Supabase client & auto-generated schema types
│   ├── locales/                # Translation dictionary files
│   │   ├── en.json             # English translations
│   │   ├── fr.json             # French translations
│   │   └── ar.json             # Arabic translations (RTL)
│   ├── pages/                  # Route-level view components
│   │   ├── Index.tsx           # Landing page (Hero, Features, Testimonials, CTA)
│   │   ├── Packages.tsx        # All packages listing
│   │   ├── Booking.tsx         # Booking form with package pre-selection
│   │   ├── Guide.tsx           # Step-by-step Umrah rituals & tips
│   │   ├── About.tsx           # Agency story, mission & core values
│   │   ├── Contact.tsx         # Contact form, details & Google Maps
│   │   └── NotFound.tsx        # Styled, translated 404 error page
│   ├── test/                   # Vitest unit & integration test suites
│   ├── App.tsx                 # Root application component & route configuration
│   ├── i18n.ts                 # i18next configuration & language detection
│   ├── index.css               # Global CSS, theme colors, and utility classes
│   └── main.tsx                # Application entry point
├── supabase/                   # Supabase configuration & migrations
├── tailwind.config.ts          # Tailwind styling configuration
├── vite.config.ts              # Vite configuration with Rollup code-splitting
└── package.json                # Project dependencies and npm scripts
```

---

## 🏁 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (version 18.0 or higher)
- [npm](https://www.npmjs.com/) (version 9.0 or higher) or [bun](https://bun.sh/)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/al-safar-travel.git
cd al-safar-travel
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables (Optional)

Copy the `.env.example` file to create `.env`:

```bash
cp .env.example .env
```

Open `.env` and fill in your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-public-key
```

> **Note**: The frontend is fully functional without Supabase credentials. If `.env` is omitted or empty, all forms will execute graceful fallback handling with interactive success confirmations.

### 4. Start the development server

```bash
npm run dev
```

The application will be available at `http://localhost:8080` (or the port specified in terminal output).

---

## 🗄️ Database & Backend Integration (Supabase)

If you wish to link the project to a live Supabase backend, run the following SQL queries in your [Supabase SQL Editor](https://app.supabase.com):

```sql
-- 1. Create Bookings table
CREATE TABLE public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    package_id TEXT,
    travel_date DATE NOT NULL,
    travelers INTEGER DEFAULT 1 NOT NULL,
    notes TEXT
);

-- 2. Create Contact Submissions table
CREATE TABLE public.contact_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- 4. Create Policies to allow public guest submissions
CREATE POLICY "Allow public insert on bookings"
ON public.bookings FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Allow public insert on contact_submissions"
ON public.contact_submissions FOR INSERT TO public WITH CHECK (true);
```

---

## 📜 Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server with Hot Module Replacement (HMR) |
| `npm run build` | Compiles and builds optimized static assets into `dist/` |
| `npm run preview` | Serves the production build locally for verification |
| `npm run test` | Executes unit tests via Vitest in single-run mode |
| `npm run test:watch`| Runs Vitest in interactive watch mode |
| `npm run lint` | Runs ESLint to check for code quality and syntax issues |

---

## 🚢 Deployment

The project builds standard static HTML/JS/CSS assets ready for immediate deployment to any modern edge hosting platform:

### Deploying to Vercel
1. Push your repository to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. Set Framework Preset to **Vite**.
4. Add your Environment Variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`) under Project Settings.
5. Click **Deploy**.

### Deploying to Netlify
1. Connect your repository to [Netlify](https://netlify.com).
2. Set Build command to `npm run build` and Publish directory to `dist`.
3. Add a `_redirects` rule in `public/_redirects`: `/* /index.html 200` to support SPA routing.
4. Click **Deploy Site**.

---

## 👨‍💻 Author & Freelance Contact

**Front-End Web Developer** specializing in modern React, responsive design systems, and internationalized web applications.

- **Available for**: Freelance projects, contract work, front-end development, UI/UX implementation.
- **Core Skills**: React.js, Next.js, TypeScript, Tailwind CSS, REST / GraphQL / Supabase APIs, Bi-directional (RTL/LTR) internationalization, Performance optimization.
- **Inquiries**: Reach out via [GitHub Issues](https://github.com/soummarin/al-safar-travel/issues) or direct email.

---

<div align="center">
  <sub>Built with care, precision, and dedication. © 2026 Al-Safar Travel.</sub>
</div>
