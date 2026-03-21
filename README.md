# Al-Safar Travel ✈️🕌

**Al-Safar Travel** is a professional web platform for booking **Umrah & Hajj packages**. Built with a modern tech stack and connected to Supabase for backend services.

---

## Features

- 🕌 Browse curated **Umrah & Hajj packages** (Economy, Standard, VIP, Ramadan)
- 📅 **Online booking form** with package pre-selection
- 📖 Step-by-step **Umrah Guide**
- 💬 **Contact form** with office info and Google Maps
- 📱 Fully **responsive** across all devices
- 🌙 Consistent Islamic-inspired design (gold, green, cream)
- ⚡ **WhatsApp** quick-contact button

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [React 18](https://react.dev) + [Vite](https://vitejs.dev) |
| Language | TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com) + shadcn/ui |
| Routing | React Router v6 |
| Animations | Framer Motion |
| Backend / DB | [Supabase](https://supabase.com) |
| Forms | React Hook Form + Zod |
| Testing | Vitest + Testing Library |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) ≥ 18 or [Bun](https://bun.sh)
- A [Supabase](https://supabase.com) project

### 1. Clone the repository

```bash
git clone https://github.com/your-username/al-safar-travel.git
cd al-safar-travel
```

### 2. Install dependencies

```bash
npm install
# or
bun install
```

### 3. Configure environment variables

Copy the example file and fill in your Supabase credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-public-key
```

You can find these values in your [Supabase Dashboard](https://app.supabase.com) → Project Settings → API.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests |

---

## Project Structure

```
src/
├── assets/          # Images (hero, medina)
├── components/      # Reusable UI components (Navbar, Footer, PackageCard, …)
├── data/            # Static data (packages list)
├── hooks/           # Custom React hooks
├── integrations/
│   └── supabase/    # Supabase client & type definitions
├── lib/             # Utility functions
├── pages/           # Route-level pages (Index, Packages, Booking, …)
└── test/            # Unit tests
supabase/            # Supabase project config
```

---

## Deployment

Build the production bundle:

```bash
npm run build
```

The output is in the `dist/` folder. Deploy to any static hosting:

- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [Cloudflare Pages](https://pages.cloudflare.com)

> Make sure to set your environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`) in your hosting platform's dashboard.

---

## License

© 2026 Al-Safar Travel. All rights reserved.
