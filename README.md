# ⚡ ElectrikFix 1.0

**Professional Electrical Services — West & North West London**

A modern, responsive website for ElectrikFix, a professional electrical services company serving London with priority rapid-response coverage in West and North West London.

---

## 🌐 Live Features

- **Rapid Response Unit** — 60-minute emergency callouts for W & NW London postcodes
- **Service Catalogue** — Residential rewiring, commercial fit-outs, EV charging, smart home, fire alarm, networking & more
- **Areas Covered** — Interactive coverage map with priority zone badges
- **Instant Quote** — Online quote request form with service selection
- **Blog** — Electrical safety tips and industry insights
- **Responsive Design** — Fully optimised for mobile, tablet, and desktop

## 🗺️ Coverage Areas

| Zone | Response | Postcodes |
|------|----------|-----------|
| **West London** (Priority) | < 60 Mins | W1–W14, UB1–UB11, TW3–TW7 |
| **NW London** (Priority) | < 60 Mins | NW1–NW11, HA1–HA9 |
| Central & East London | Same Day | WC, EC, E |
| South & North London | Scheduled | N, SW, SE |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite 7 |
| Styling | Tailwind CSS 4, Framer Motion |
| UI Components | Radix UI, shadcn/ui, Lucide Icons |
| Routing | Wouter |
| Backend | Express.js (Node) |
| Build | Vite + esbuild |

## 🚀 Getting Started

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev

# Production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
electrikfix/
├── client/
│   └── src/
│       ├── components/   # Layout, UI primitives (shadcn)
│       ├── pages/        # Home, Services, Contact, Areas, Blog, etc.
│       ├── hooks/        # Custom React hooks
│       ├── contexts/     # Theme context
│       ├── lib/          # Utilities & query client
│       └── index.css     # Global styles & design tokens
├── server/
│   └── index.ts          # Express API server
├── shared/
│   └── const.ts          # Shared constants
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## 📄 License

MIT
