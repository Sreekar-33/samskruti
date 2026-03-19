# Samskruti Website Design Spec

## Overview

Samskruti is a clothing brand fusing Indian cultural heritage with modern fashion. The website serves as both an immersive brand experience and a full e-commerce platform. Pre-launch phase — no catalog yet, so the site launches with placeholder products and an email capture system to build audience.

## Brand Identity

- **Positioning:** Luxury Indian culture + modern fashion
- **Products:** Women's (tops, kurtas) and Men's (shirts, pants, t-shirts, hoodies)
- **Aesthetic:** Dark, premium, cinematic — think Balmain meets Indian heritage

## Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary BG | Deep black | #0A0A0A |
| Secondary BG | Rich charcoal | #1A1A1A |
| Card/Surface BG | Dark gray | #252525 |
| Primary accent | Antique gold | #C9A84C |
| Hover accent | Warm gold | #D4AF37 |
| Heritage accent | Deep maroon | #6B1D2A |
| Primary text | Off-white | #F5F0E8 |
| Heading text | White | #FFFFFF |
| Muted text | Gray | #8A8A8A |

## Typography

- **Headings:** Cormorant Garamond (serif, elegant, luxury)
- **Body:** DM Sans (clean, modern, readable)
- **Brand wordmark:** Cormorant Garamond, uppercase, letter-spaced

## Tech Stack

- **Framework:** Next.js 14 (App Router) — monolith architecture
- **Styling:** Tailwind CSS 3
- **Animations:** GSAP (ScrollTrigger for scroll animations, parallax) + Framer Motion (component transitions, hover effects)
- **Database:** MongoDB via Mongoose
- **Payments:** Stripe
- **Auth:** NextAuth.js (email + Google OAuth)
- **Hosting:** Vercel (single deployment)

## Pages

### 1. Homepage

Full cinematic experience, each section is full-viewport height:

- **Hero:** Full-screen dark background with video/animated gradient. "SAMSKRUTI" wordmark animates in with gold shimmer. Tagline: "Where Heritage Meets the Future." CTA button with magnetic hover effect. Subtle scroll indicator at bottom.
- **Brand Story Section:** Parallax background with abstract Indian motifs (paisley patterns, subtle mandalas in gold outline on dark bg). Text reveals on scroll — story of blending tradition with modern fashion.
- **Featured Collections:** Two large cards (Men / Women) with image hover distortion effect. Each card reveals on scroll with staggered animation.
- **Product Showcase:** Horizontal scroll section showing 4-6 featured products. Cards tilt on mouse move (3D perspective). Gold border glow on hover.
- **Coming Soon / Launch Signup:** Full-screen section. Countdown timer (optional). Email capture form with gold-accented input. "Be the first to wear the future" messaging.
- **Footer:** Minimal. Social links, copyright, newsletter repeat. Gold line separator.

### 2. About / Our Story

- **Hero:** Full-screen with large typography "Our Story" revealing on scroll
- **Timeline/Journey:** Vertical scroll-driven narrative. Each milestone animates in alternating left/right. Indian heritage imagery parallax backgrounds.
- **Values Section:** Three pillars (Heritage, Innovation, Craftsmanship) with icon animations on scroll
- **Vision Statement:** Large quote-style typography, gold accents

### 3. Shop

- **Layout:** Product grid (3 columns desktop, 2 tablet, 1 mobile)
- **Filters:** Sidebar — category (Men/Women), type (Tops, Kurtas, Shirts, Pants, T-shirts, Hoodies), price range, size
- **Product Cards:** Image with subtle zoom on hover, quick-view overlay, gold "Add to Cart" button
- **Sort:** Price, newest, popularity
- **Pagination:** Infinite scroll with loading animation
- **Pre-launch:** Populated with 8-12 placeholder products with "Coming Soon" badges

### 4. Product Detail Page

- **Image Gallery:** Large hero image with thumbnail strip. Image zoom on hover. Swipe on mobile.
- **Product Info:** Name, price, description, size selector, color variants, "Add to Cart" with micro-animation
- **Size Guide:** Modal with size chart
- **Related Products:** Horizontal scroll carousel at bottom
- **Pre-launch:** "Notify Me" button instead of "Add to Cart" for placeholder products

### 5. Cart & Checkout

- **Cart:** Slide-in drawer from right with smooth animation. Product thumbnails, quantity controls, subtotal. Gold CTA for checkout.
- **Checkout:** Multi-step form — Shipping → Payment → Confirmation. Progress bar with gold fill. Stripe Elements for payment. Order confirmation with animation.

## Animation Strategy

### GSAP (Global Scroll Animations)

- **ScrollTrigger** on every section for reveal animations
- **Parallax** on background images/patterns (0.3-0.5x scroll speed)
- **Text split animations** — headings split into characters, animate in with stagger
- **Horizontal scroll** section for product showcase
- **Pinned sections** for full-screen transitions
- **Smooth scrolling** via Lenis

### Framer Motion (Component Level)

- **Page transitions** — fade + subtle slide between routes
- **Hover effects** — scale, glow, tilt on product cards
- **Magnetic buttons** — buttons subtly follow cursor on hover
- **Modal/drawer animations** — cart drawer, quick view, size guide
- **Loading states** — skeleton screens with shimmer

### Cursor Effects

- Custom cursor — small gold dot with larger trailing circle
- Cursor scales up on hoverable elements
- Blend mode difference on certain sections for contrast

## Data Models

### Product
```
{
  name, slug, description, price, compareAtPrice,
  category: "men" | "women",
  type: "top" | "kurta" | "shirt" | "pant" | "tshirt" | "hoodie",
  images: [url],
  sizes: [{ size, stock }],
  colors: [{ name, hex, images }],
  featured: boolean,
  comingSoon: boolean,
  createdAt, updatedAt
}
```

### Order
```
{
  userId, items: [{ productId, size, color, quantity, price }],
  shippingAddress, status, stripePaymentId,
  subtotal, shipping, tax, total,
  createdAt
}
```

### User
```
{
  name, email, passwordHash,
  addresses: [], orders: [],
  wishlist: [productId],
  createdAt
}
```

### Subscriber (launch emails)
```
{
  email, subscribedAt, source: "homepage" | "product" | "footer"
}
```

## API Routes (Next.js API)

- `POST /api/auth/[...nextauth]` — authentication
- `GET/POST /api/products` — list/create products
- `GET /api/products/[slug]` — single product
- `GET/POST /api/cart` — cart operations
- `POST /api/checkout` — create Stripe session
- `POST /api/webhooks/stripe` — payment confirmation
- `POST /api/subscribe` — email signup
- `GET/POST /api/orders` — order management
- `GET/PUT /api/admin/products` — admin product CRUD

## Responsive Design

- **Desktop:** Full animation experience, 3-column grids, hover effects
- **Tablet:** Reduced animations, 2-column grids, touch-friendly
- **Mobile:** Essential animations only (reveals, no parallax), single column, hamburger nav, swipe gestures

## Performance

- Images: Next.js Image component with WebP, lazy loading, blur placeholders
- Fonts: Preloaded, font-display: swap
- Animations: GPU-accelerated (transform/opacity only), reduced motion media query support
- Code splitting: Dynamic imports for GSAP, per-page bundles
- Target: Lighthouse 90+ on all metrics

## Project Structure

```
samskruti/
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── layout.tsx        # Root layout, fonts, providers
│   │   ├── page.tsx          # Homepage
│   │   ├── about/
│   │   ├── shop/
│   │   ├── product/[slug]/
│   │   ├── cart/
│   │   ├── checkout/
│   │   └── api/
│   ├── components/
│   │   ├── layout/           # Navbar, Footer, CartDrawer
│   │   ├── home/             # Hero, BrandStory, Collections, ProductShowcase, LaunchSignup
│   │   ├── shop/             # ProductGrid, ProductCard, Filters
│   │   ├── product/          # ImageGallery, ProductInfo, SizeGuide
│   │   ├── checkout/         # CheckoutForm, OrderSummary
│   │   ├── ui/               # Button, Input, Modal, Cursor
│   │   └── animations/       # ScrollReveal, Parallax, TextSplit, MagneticButton
│   ├── lib/
│   │   ├── db.ts             # MongoDB connection
│   │   ├── stripe.ts         # Stripe config
│   │   └── utils.ts
│   ├── models/               # Mongoose models
│   ├── hooks/                # Custom React hooks
│   └── styles/
│       └── globals.css       # Tailwind + custom CSS
├── public/
│   ├── images/
│   ├── videos/
│   └── fonts/
├── docs/
├── next.config.js
├── tailwind.config.ts
├── package.json
└── tsconfig.json
```
