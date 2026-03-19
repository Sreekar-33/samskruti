# Samskruti — Technical Architecture

## Overview

Samskruti is a luxury Indian fashion e-commerce platform built on **Next.js 14 (App Router)** with a **MongoDB** persistence layer, **Stripe** payment integration, and a rich animation layer powered by **GSAP** and **Framer Motion**.

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Next.js 14 (App Router) | SSR, routing, API routes, image optimization |
| Language | TypeScript 5.5 | Type safety across client and server |
| UI Library | React 18.3 | Component-based UI with hooks |
| Styling | Tailwind CSS 3.4 | Utility-first CSS with custom design tokens |
| Animation | GSAP 3.14 + Framer Motion 11 | Scroll animations, transitions, micro-interactions |
| Smooth Scroll | Lenis 1.3 | Inertia-based smooth scrolling |
| Database | MongoDB (Mongoose 8.0) | Document store for products, orders, users |
| Payments | Stripe 17.0 | Checkout sessions, webhooks, INR currency |
| Auth | NextAuth 4.24 (planned) | OAuth + email authentication |
| Icons | Lucide React | Lightweight icon set |

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                        │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌───────────┐  ┌──────────────┐  │
│  │  Pages    │  │Components│  │ Providers │  │  Cart Context │  │
│  │ (SSR/CSR)│  │  (Client)│  │(GSAP,Lenis│  │ (useReducer) │  │
│  │          │  │          │  │ Framer)   │  │ +localStorage │  │
│  └────┬─────┘  └────┬─────┘  └───────────┘  └──────────────┘  │
│       │              │                                          │
│       └──────┬───────┘                                          │
│              │ fetch()                                          │
└──────────────┼──────────────────────────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────────────────────────┐
│                    NEXT.JS SERVER (Node.js)                       │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                     API Routes (/api)                      │  │
│  │                                                            │  │
│  │  GET /api/products        ── List & filter products        │  │
│  │  POST /api/products       ── Create product (admin)        │  │
│  │  GET /api/products/:slug  ── Get single product            │  │
│  │  PUT /api/products/:slug  ── Update product (admin)        │  │
│  │  DELETE /api/products/:slug── Delete product (admin)       │  │
│  │  POST /api/checkout       ── Create Stripe session         │  │
│  │  POST /api/subscribe      ── Newsletter signup             │  │
│  │  POST /api/webhooks/stripe── Handle payment events         │  │
│  │  GET/POST /api/seed       ── Seed DB (dev only)            │  │
│  └────────────┬───────────────────────────┬───────────────────┘  │
│               │                           │                      │
└───────────────┼───────────────────────────┼──────────────────────┘
                │                           │
                ▼                           ▼
┌───────────────────────┐    ┌──────────────────────────┐
│     MongoDB Atlas      │    │      Stripe API          │
│                        │    │                          │
│  ┌──────────────────┐  │    │  - Checkout Sessions     │
│  │ Products         │  │    │  - Payment Intents       │
│  │ Orders           │  │    │  - Webhook Events        │
│  │ Users            │  │    │  - Shipping Rates        │
│  │ Subscribers      │  │    │                          │
│  └──────────────────┘  │    └──────────────────────────┘
└────────────────────────┘
```

---

## Directory Structure

```
samskruti/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout (fonts, providers, navbar, footer)
│   │   ├── page.tsx                  # Home page
│   │   ├── not-found.tsx             # Custom 404 page
│   │   ├── about/page.tsx            # About page
│   │   ├── shop/page.tsx             # Shop page (server component)
│   │   ├── product/[slug]/page.tsx   # Product detail (dynamic route)
│   │   └── api/                      # REST API endpoints
│   │       ├── products/             # Product CRUD
│   │       ├── checkout/             # Stripe checkout session
│   │       ├── subscribe/            # Newsletter subscription
│   │       ├── seed/                 # Database seeding (dev)
│   │       └── webhooks/stripe/      # Stripe webhook handler
│   │
│   ├── components/
│   │   ├── home/                     # Homepage sections
│   │   │   ├── hero.tsx              # Full-screen hero with GSAP animations
│   │   │   ├── brand-story.tsx       # Brand narrative section
│   │   │   ├── featured-collections.tsx
│   │   │   ├── product-showcase.tsx
│   │   │   └── launch-signup.tsx     # Email capture form
│   │   ├── layout/                   # Persistent layout components
│   │   │   ├── navbar.tsx            # Fixed header with mobile menu
│   │   │   ├── footer.tsx            # Site footer with newsletter
│   │   │   └── cart-drawer.tsx       # Slide-out shopping bag
│   │   ├── shop/                     # Shop page components
│   │   │   ├── shop-content.tsx      # Filter + grid orchestrator
│   │   │   ├── product-filters.tsx   # Category/type/price/sort controls
│   │   │   ├── product-grid.tsx      # Responsive product grid
│   │   │   └── product-card.tsx      # Individual product card
│   │   ├── product/                  # Product detail components
│   │   │   ├── product-detail.tsx    # Gallery + selectors + add-to-cart
│   │   │   └── size-guide.tsx        # Size chart modal
│   │   ├── animations/              # Reusable animation wrappers
│   │   │   ├── scroll-reveal.tsx     # Fade/slide on scroll
│   │   │   ├── text-split.tsx        # Character-level animation
│   │   │   ├── parallax.tsx          # Parallax scroll effect
│   │   │   ├── horizontal-scroll.tsx # Horizontal scroll section
│   │   │   └── magnetic-button.tsx   # Cursor-following button
│   │   ├── providers/               # Context/animation providers
│   │   │   ├── index.tsx             # Combined provider tree
│   │   │   ├── gsap-provider.tsx     # GSAP + ScrollTrigger init
│   │   │   ├── smooth-scroll-provider.tsx  # Lenis integration
│   │   │   └── page-transition-provider.tsx # Framer Motion transitions
│   │   └── ui/                      # Base UI primitives
│   │       ├── button.tsx            # Button (primary/outline/ghost)
│   │       ├── input.tsx             # Form input
│   │       ├── modal.tsx             # Modal dialog
│   │       └── custom-cursor.tsx     # Gold dot + ring cursor
│   │
│   ├── lib/                         # Shared utilities
│   │   ├── cart-context.tsx          # Cart state (useReducer + localStorage)
│   │   ├── db.ts                    # MongoDB connection pooling
│   │   ├── stripe.ts               # Stripe client/server instances
│   │   └── utils.ts                # formatPrice, cn, slugify, generateOrderId
│   │
│   ├── models/                      # Mongoose schemas
│   │   ├── Product.ts              # Products with sizes, colors, variants
│   │   ├── Order.ts                # Orders with status lifecycle
│   │   ├── User.ts                 # Users with wishlist
│   │   └── Subscriber.ts           # Newsletter subscribers
│   │
│   └── styles/
│       └── globals.css              # Tailwind base + custom scrollbar, cursor
│
├── public/                          # Static assets
├── tailwind.config.ts               # Custom colors (gold, surface, maroon, cream)
├── next.config.js                   # Remote image domains
├── tsconfig.json                    # Path aliases (@/*)
└── package.json                     # Dependencies & scripts
```

---

## Data Flow

### Checkout Flow

```
┌────────┐     ┌───────────┐     ┌─────────────┐     ┌────────────┐
│  User  │────▶│ Cart Drawer│────▶│POST /api/   │────▶│  Stripe    │
│ browses│     │ (client)  │     │  checkout   │     │  Checkout  │
│ & adds │     │           │     │             │     │  Session   │
│ to cart│     │ items in  │     │ validates   │     │            │
│        │     │ localStorage    │ IDs, builds │     │ redirects  │
│        │     │           │     │ line items  │     │ to payment │
└────────┘     └───────────┘     └─────────────┘     └─────┬──────┘
                                                           │
                                                           ▼
┌────────┐     ┌───────────┐     ┌─────────────┐     ┌────────────┐
│ Order  │◀────│  Webhook  │◀────│   Stripe    │◀────│   User     │
│ created│     │  handler  │     │   event:    │     │  completes │
│ in DB  │     │ POST /api/│     │  checkout.  │     │  payment   │
│        │     │ webhooks/ │     │  session.   │     │            │
│        │     │ stripe    │     │  completed  │     │            │
└────────┘     └───────────┘     └─────────────┘     └────────────┘
```

### Product Filtering Pipeline

```
┌──────────────┐     ┌──────────────┐     ┌───────────────────────┐
│ ProductFilters│────▶│ ShopContent  │────▶│ GET /api/products     │
│ (UI controls)│     │ buildQuery() │     │                       │
│              │     │              │     │ ?category=men         │
│ category     │     │ updates URL  │     │ &type=kurta&type=shirt│
│ types[]      │     │ & fetches    │     │ &minPrice=1500        │
│ priceRange   │     │              │     │ &maxPrice=3000        │
│ sort         │     │              │     │ &sort=price_asc       │
└──────────────┘     └──────────────┘     └───────────┬───────────┘
                                                      │
                                                      ▼
                                          ┌───────────────────────┐
                                          │ MongoDB Query         │
                                          │                       │
                                          │ Product.find({        │
                                          │   category: "men",    │
                                          │   type: {$in: [...]}, │
                                          │   price: {            │
                                          │     $gte: 1500,       │
                                          │     $lte: 3000        │
                                          │   }                   │
                                          │ }).sort({price: 1})   │
                                          └───────────────────────┘
```

### Cart State Management

```
┌─────────────────────────────────────────────────────────┐
│                    CartProvider                          │
│                                                         │
│  useReducer(cartReducer, initialState)                  │
│                                                         │
│  Actions:                                               │
│  ├── ADD_ITEM      → dedupe by id__size__color key      │
│  ├── REMOVE_ITEM   → filter by composite key            │
│  ├── UPDATE_QTY    → find & update quantity             │
│  ├── CLEAR_CART    → reset to empty                     │
│  ├── OPEN_CART     → toggle drawer visibility           │
│  └── CLOSE_CART    → toggle drawer visibility           │
│                                                         │
│  Persistence: localStorage.setItem('samskruti-cart')    │
│  Hydration:   useEffect on mount reads localStorage     │
│                                                         │
│  Derived:                                               │
│  ├── totalItems  = useMemo(sum of quantities)           │
│  └── subtotal    = useMemo(sum of price * quantity)     │
└─────────────────────────────────────────────────────────┘
```

---

## Animation Architecture

```
RootLayout
└── Providers
    ├── GSAPProvider          ← registers ScrollTrigger globally
    │   └── useGSAP()        ← scoped GSAP context per component
    │
    ├── SmoothScrollProvider  ← Lenis instance
    │   └── GSAP ticker sync ← lenis.raf() on gsap.ticker
    │
    └── PageTransitionProvider ← Framer Motion AnimatePresence
        └── motion.div        ← fade/slide on route change

Component-level animations:
├── ScrollReveal    → GSAP ScrollTrigger (fade + translate)
├── TextSplit       → GSAP stagger on individual characters
├── Parallax        → GSAP ScrollTrigger (y-axis shift)
├── MagneticButton  → GSAP quickTo (cursor follow)
├── CustomCursor    → GSAP quickTo (dot + ring, MutationObserver)
└── Hero particles  → Canvas API (40 gold particles, requestAnimationFrame)
```

---

## Database Schema

### Product
```
{
  name:           String (required)
  slug:           String (unique index)
  description:    String
  price:          Number (required, min: 0)
  compareAtPrice: Number (optional — strike-through price)
  category:       Enum ["men", "women"]
  type:           Enum ["top", "kurta", "shirt", "pant", "tshirt", "hoodie"]
  images:         [String] (URLs)
  sizes:          [{ size: String, stock: Number }]
  colors:         [{ name: String, hex: String, images: [String] }]
  featured:       Boolean (default: false)
  comingSoon:     Boolean (default: false)
  timestamps:     createdAt, updatedAt
}
```

### Order
```
{
  orderId:          String (SAM-XXXXXXXX format)
  userId:           ObjectId → User
  items:            [{ product: ObjectId, name, price, quantity, size, color }]
  shippingAddress:  { name, line1, line2, city, state, postalCode, country, phone }
  status:           Enum ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"]
  stripePaymentId:  String
  subtotal:         Number
  shipping:         Number
  tax:              Number
  total:            Number
  timestamps:       createdAt, updatedAt
}
```

### User
```
{
  name:           String
  email:          String (unique index)
  image:          String
  emailVerified:  Date
  wishlist:       [ObjectId → Product]
}
```

### Subscriber
```
{
  email:        String (unique index)
  source:       Enum ["homepage", "product", "footer"]
  subscribedAt: Date (default: now)
}
```

---

## Security

| Concern | Implementation |
|---------|---------------|
| Admin API routes | Protected via `x-admin-key` header checked against `ADMIN_API_KEY` env var |
| Seed endpoint | Blocked in production (`NODE_ENV === 'production'` returns 403) |
| Stripe webhooks | Signature verification via `STRIPE_WEBHOOK_SECRET` |
| Checkout validation | Product IDs validated with `mongoose.Types.ObjectId.isValid()` |
| Stripe metadata | Truncated to 500 chars to respect Stripe limits |
| Price integrity | Prices fetched server-side from DB, never trusted from client |
| CORS | Next.js default same-origin policy |

---

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `gold-500` | `#D4AF37` | Primary accent, CTAs, highlights |
| `surface` | `#0A0A0A` | Page background |
| `cream` | `#F5F0E8` | Primary text color |
| `maroon-500` | `#6B1D2A` | Sale badges |
| `font-serif` | Cormorant Garamond | Headings, brand wordmark |
| `font-sans` | DM Sans | Body text, UI labels |
