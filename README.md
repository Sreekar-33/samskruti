# SAMSKRUTI

**Where Heritage Meets the Future**

A luxury Indian fashion e-commerce website blending centuries of cultural heritage with modern streetwear aesthetics. Built with Next.js 14, GSAP animations, and a dark/gold premium design system.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![GSAP](https://img.shields.io/badge/GSAP-3.14-88CE02?style=flat-square)

---

## Features

- **Cinematic Homepage** — Full-screen hero with letter-by-letter GSAP animation, gold shimmer effects, and animated gradient background
- **Scroll Animations** — Parallax backgrounds, scroll-triggered reveals, text split animations, horizontal scroll sections
- **Custom Cursor** — Gold dot + trailing ring that scales on interactive elements
- **Smooth Scrolling** — Lenis smooth scroll synced with GSAP ScrollTrigger
- **Page Transitions** — Framer Motion fade/slide transitions between routes
- **Magnetic Buttons** — Buttons that subtly follow the cursor on hover
- **Full E-commerce** — Product grid, filters, cart drawer, Stripe checkout
- **Responsive** — Optimized for desktop, tablet, and mobile
- **Dark/Gold Theme** — Premium luxury aesthetic throughout

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Hero, brand story, collections, product showcase, email signup |
| About | `/about` | Brand timeline, values, vision statement |
| Shop | `/shop` | Product grid with category/type/price filters and sorting |
| Product Detail | `/product/[slug]` | Image gallery, size/color selection, add to cart |

---

## Quick Start

### Prerequisites

- **Node.js 18+** or **Bun 1.0+** (recommended)
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier)
- **Stripe Account** (for payments — [sign up free](https://dashboard.stripe.com/register))

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/samskruti.git
cd samskruti
```

### 2. Install dependencies

```bash
# Using Bun (recommended — faster)
bun install

# Or using npm
npm install

# Or using pnpm
pnpm install
```

### 3. Set up environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

```env
# MongoDB — get a free cluster at https://www.mongodb.com/atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/samskruti

# NextAuth — generate a secret with: openssl rand -base64 32
NEXTAUTH_SECRET=your-generated-secret-here
NEXTAUTH_URL=http://localhost:3000

# Stripe — get keys from https://dashboard.stripe.com/test/apikeys
STRIPE_SECRET_KEY=sk_test_your_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Admin — used to protect product CRUD endpoints
ADMIN_API_KEY=choose-a-secure-admin-key
```

> **Note:** The frontend works fully without these env vars — animations, navigation, and UI are all functional. You only need the env vars for database features (products from DB, email signup) and payments.

### 4. Start the development server

```bash
# Using Bun
bun dev

# Or using npm
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Seed the database (optional)

Once your MongoDB is connected, seed it with 12 placeholder products:

```bash
# POST request to the seed endpoint
curl -X POST http://localhost:3000/api/seed
```

This populates the shop with placeholder products (6 men's, 6 women's) marked as "Coming Soon."

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Next.js 14 (App Router) | SSR, routing, API routes |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS 3.4 | Utility-first CSS |
| Scroll Animations | GSAP + ScrollTrigger | Parallax, reveals, horizontal scroll |
| Component Animations | Framer Motion | Page transitions, hover effects, modals |
| Smooth Scroll | Lenis | Buttery smooth scrolling |
| Database | MongoDB + Mongoose | Product, order, user data |
| Payments | Stripe | Checkout sessions, webhooks |
| Auth | NextAuth.js | Authentication (email + OAuth) |
| Icons | Lucide React | UI icons |

## Project Structure

```
samskruti/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Homepage
│   │   ├── layout.tsx          # Root layout (fonts, providers, nav, footer)
│   │   ├── about/              # About/Our Story page
│   │   ├── shop/               # Shop page with filters
│   │   ├── product/[slug]/     # Product detail page
│   │   └── api/                # API routes
│   │       ├── products/       # CRUD products
│   │       ├── subscribe/      # Email signup
│   │       ├── checkout/       # Stripe checkout
│   │       ├── webhooks/       # Stripe webhooks
│   │       └── seed/           # Database seeding
│   ├── components/
│   │   ├── animations/         # ScrollReveal, TextSplit, Parallax, MagneticButton, HorizontalScroll
│   │   ├── home/               # Hero, BrandStory, FeaturedCollections, ProductShowcase, LaunchSignup
│   │   ├── layout/             # Navbar, Footer, CartDrawer
│   │   ├── providers/          # GSAP, SmoothScroll, PageTransition providers
│   │   ├── shop/               # ProductGrid, ProductCard, ProductFilters
│   │   ├── product/            # ProductDetail, SizeGuide
│   │   └── ui/                 # Button, Input, Modal, CustomCursor
│   ├── lib/                    # DB connection, Stripe config, utilities
│   └── models/                 # Mongoose models (Product, Order, User, Subscriber)
├── public/                     # Static assets
├── tailwind.config.ts          # Dark/gold theme configuration
└── package.json
```

## Design System

### Colors

| Role | Hex | Usage |
|------|-----|-------|
| Primary Background | `#0A0A0A` | Page backgrounds |
| Secondary Background | `#1A1A1A` | Cards, sections |
| Gold Accent | `#D4AF37` | CTAs, highlights, hover states |
| Antique Gold | `#C9A84C` | Icons, decorative elements |
| Deep Maroon | `#6B1D2A` | Heritage accent |
| Primary Text | `#F5F0E8` | Body text |
| Muted Text | `#8A8A8A` | Secondary text |

### Typography

- **Headings:** Cormorant Garamond (serif) — elegant, luxury feel
- **Body:** DM Sans (sans-serif) — clean, modern, readable

## Available Scripts

```bash
bun dev        # Start development server on port 3000
bun run build  # Create production build
bun start      # Start production server
bun run lint   # Run ESLint
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List products (supports ?category, ?type, ?featured, ?sort, ?page, ?limit) |
| POST | `/api/products` | Create a product |
| GET | `/api/products/[slug]` | Get product by slug |
| PUT | `/api/products/[slug]` | Update product |
| DELETE | `/api/products/[slug]` | Delete product |
| POST | `/api/subscribe` | Subscribe email for launch notification |
| POST | `/api/checkout` | Create Stripe checkout session |
| POST | `/api/webhooks/stripe` | Handle Stripe payment webhooks |
| GET/POST | `/api/seed` | Seed database with placeholder products |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Add your environment variables in Vercel project settings
4. Deploy — Vercel auto-detects Next.js

### Environment Variables for Production

Set these in your hosting provider's dashboard:

- `MONGODB_URI` — Your production MongoDB connection string
- `NEXTAUTH_SECRET` — A strong random secret
- `NEXTAUTH_URL` — Your production URL (e.g., https://samskruti.com)
- `STRIPE_SECRET_KEY` — Your Stripe **live** secret key
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — Your Stripe **live** publishable key
- `STRIPE_WEBHOOK_SECRET` — Your production webhook signing secret

---

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full technical architecture documentation, including:

- System architecture diagram
- Data flow diagrams (checkout, filtering, cart state)
- Animation architecture
- Database schemas
- Security model
- Design system tokens

## License

This project is proprietary. All rights reserved.

---

Built with intention. Designed with heritage. **SAMSKRUTI**.
