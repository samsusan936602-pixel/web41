# Sövla Wellness — Project Handover Document

## Project Overview

**Name:** Sövla Wellness LLC  
**Domain:** https://sovla.com (not yet deployed)  
**Niche:** Sauna & Cold Plunge Accessories — "Build Your Home Recovery Space"  
**Tech Stack:** Next.js 16.3.0 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand + lucide-react  
**Location:** `E:\web\web41`  
**Build Status:** ✅ `npx next build` passes — 100 static pages, 0 errors, 0 warnings  

---

## Design System

### Color Palette: "Nordic Cedar"
| Variable | Hex | Usage |
|---|---|---|
| `--color-primary` | `#2D4A3E` | Nordic Pine — buttons, CTA, header text |
| `--color-primary-light` | `#7BA890` | Sage Mist — hover, secondary |
| `--color-primary-dark` | `#1B2D26` | Onyx Forest — dark sections, footer |
| `--color-accent` | `#C8915A` | Cedar Warmth — prices, tags, highlights |
| `--color-accent-light` | `#D4A574` | Light accent gradient |
| `--color-accent-dark` | `#B07A42` | Hover accent |
| `--color-background` | `#FAF7F2` | Linen White — page background |
| `--color-surface` | `#FFFFFF` | Card/panel background |
| `--color-text` | `#1A1A1A` | Body text |
| `--color-text-secondary` | `#6B6B6B` | Secondary text |
| `--color-border` | `#E8E2D9` | Borders, dividers |
| `--color-error` | `#C45A3F` | Errors |
| `--color-glacier` | `#5B9BAE` | Cold blue accent |

### Fonts
- **Display/Heading:** Familjen Grotesk (Google Fonts, weights 400-700)
- **Body:** Manrope (Google Fonts, weights 300-800)
- Loaded via `next/font/google` in `src/app/layout.tsx`
- CSS variables: `--font-familjen-grotesk`, `--font-manrope`
- Referenced in `globals.css` as `--font-display` / `--font-body`

### Utility Classes (globals.css)
- `.gradient-hero` — animated gradient background (Onyx→Pine→Onyx)
- `.gradient-accent` — cedar gradient
- `.text-gradient` — accent→sage text gradient
- `.shadow-warm` / `.shadow-warm-lg` — warm-tinted shadows
- `.glass` — frosted glass effect
- `.animate-float` — floating animation
- Keyframes: fadeInUp, fadeIn, scaleIn, slideInRight, shimmer, float, pulse, gradientShift

---

## Product Data

### Categories (4)
| Slug | Name | Icon (lucide) | Products |
|---|---|---|---|
| `sauna-textiles` | Sauna Textiles | Sparkles | 18 |
| `sauna-accessories` | Sauna Accessories | LayoutGrid | 18 |
| `cold-plunge` | Cold Plunge Essentials | Footprints | 18 |
| `organizers` | Storage & Organizers | Plane | 18 |

**Total: 72 products**

### Data Source
- Scraped from Shopify stores: saunaspace.com, salussaunas.com, thecoldlife.com, plunge.com, almostheaven.com, saunatent.com, parachutehome.com
- Method: `https://[store].com/products.json?limit=250`
- Script: `scripts/fetch-products.mjs` (initial), `scripts/final-fix.mjs` (final)
- All images from `cdn.shopify.com` (real product images, no placeholders)
- 0 duplicate images across products
- Every product has ≥2 unique images
- Every product has 3 variants (2 available, 1 sold out)

### Removed Product
- **Sauna Thermometer Mini Dial** was removed because its image URLs were unavailable and no verifiable replacement product imagery was found.

### Price Range
- Min: $4.99 (SaunaSpace Wash Cloth, image-backed entry product)
- Max: $1,490
- Free shipping threshold: $75

### Product Data File
- `src/lib/data/products.ts` — auto-generated, contains `productCategories[]` and `products[]`
- Types defined in `src/lib/types.ts`

---

## File Structure

```
web41/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout — fonts, Header, Footer, CartDrawer, CookieBanner, ToastProvider
│   │   ├── page.tsx            # Homepage — 8 sections
│   │   ├── globals.css         # Design system — CSS vars, keyframes, utility classes
│   │   ├── favicon.ico         # Favicon (25KB)
│   │   ├── shop/
│   │   │   ├── page.tsx        # All products page
│   │   │   └── [category]/page.tsx  # Category filter page (SSG)
│   │   ├── product/
│   │   │   └── [slug]/page.tsx # Product detail page (SSG, generateStaticParams)
│   │   ├── cart/page.tsx       # Full cart page (client)
│   │   ├── checkout/
│   │   │   ├── page.tsx        # 3-step checkout (client)
│   │   │   └── confirmation/page.tsx  # Order confirmation (SSG)
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   ├── page.tsx    # Server component (metadata)
│   │   │   │   └── LoginForm.tsx  # Client component
│   │   │   └── register/
│   │   │       ├── page.tsx    # Server component (metadata)
│   │   │       └── RegisterForm.tsx  # Client component
│   │   ├── policies/
│   │   │   ├── shipping/page.tsx
│   │   │   ├── returns/page.tsx
│   │   │   ├── refund/page.tsx
│   │   │   ├── privacy/page.tsx
│   │   │   ├── terms/page.tsx
│   │   │   ├── warranty/page.tsx
│   │   │   ├── cookies/page.tsx
│   │   │   ├── prop-65/page.tsx
│   │   │   └── accessibility/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── faq/page.tsx
│   │   └── sitemap.ts          # Auto-generates all URLs
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx      # Sticky, scroll-hide, mobile menu, cart badge
│   │   │   ├── Footer.tsx      # 4-column, 9 policy links, payment icons
│   │   │   └── CookieBanner.tsx # "Got it" single button
│   │   ├── product/
│   │   │   ├── ProductCard.tsx  # Hover image swap, Quick Add button
│   │   │   └── ProductDetail.tsx # Gallery, variants, quantity, related
│   │   ├── cart/
│   │   │   └── CartDrawer.tsx   # Right-side drawer, free shipping progress
│   │   ├── payment/
│   │   │   └── PaymentIcons.tsx # 7 SVG icons (Visa/MC/AmEx/Discover/PayPal/ApplePay/GooglePay)
│   │   ├── animations/
│   │   │   └── FadeIn.tsx       # FadeIn, StaggerContainer, StaggerItem
│   │   └── ui/
│   │       └── ToastProvider.tsx # Context + AnimatePresence toasts
│   ├── config/
│   │   └── site.ts              # Site config, navLinks, categories, company info
│   ├── lib/
│   │   ├── types.ts             # Product, ProductVariant, ProductCategory, CartItem, SiteConfig
│   │   ├── store.ts             # Zustand store (persist) + useCartCount, useCartTotal
│   │   ├── utils.ts             # formatPrice, slugify, getProductsByCategory, etc.
│   │   └── data/
│   │       └── products.ts      # 72 products + 4 categories (auto-generated)
│   └── app/favicon.ico
├── public/
│   ├── robots.txt               # Points to sitemap.xml
│   └── icon.svg                 # SVG favicon (Nordic Pine + Cedar)
├── scripts/
│   ├── fetch-products.mjs       # Initial Shopify scraper
│   ├── fetch-final.mjs          # Final balanced scraper
│   ├── fetch-targeted.mjs       # Targeted category scraper
│   ├── fetch-flooring.mjs       # Flooring-specific scraper
│   ├── fix-flooring.mjs         # Flooring cleanup script
│   ├── cleanup.mjs              # Remove duplicates/irrelevant products
│   ├── audit.mjs                # Product audit script
│   └── process-products.mjs     # Initial product processor
├── next.config.ts               # images.remotePatterns for cdn.shopify.com + images.unsplash.com
├── tsconfig.json                # Standard Next.js config, @/* → ./src/*
├── package.json                 # next 16.3.0, react 19.2.8, framer-motion, zustand, lucide-react
└── postcss.config.mjs           # @tailwindcss/postcss
```

---

## Homepage Sections (8)

1. **Hero** — Full-screen gradient, "Build Your Home Recovery Space", dual CTA, floating quality badge
2. **Trust Bar** — Free shipping / 7-day returns / Quality guaranteed / Wellness experts
3. **Category Tiles** — 4 category cards with hover zoom
4. **Featured Products** — 8 product cards with stagger animation
5. **Content Guide** — "Sauna & Cold Plunge: Your Recovery Ritual"
6. **Brand Proof** — Stats: 72+ products, 4 categories, 7-day returns, 100% quality
7. **Brand Story** — "Built for Recovery" narrative
8. **Newsletter** — Email subscription form

---

## Compliance Checklist (18 items)

| # | Item | Status |
|---|---|---|
| 1 | 7-day return window (not 30-day) | ✅ |
| 2 | Warranty: electronic 1yr / non-electronic 90 days | ✅ |
| 3 | 9 policy pages exist | ✅ |
| 4 | Footer: Do Not Sell My Info / Prop 65 / Cookie / Accessibility | ✅ |
| 5 | Company name/address/contact consistent across all pages | ✅ |
| 6 | No "30-day" in product descriptions | ✅ |
| 7 | No demo/development/preview text in checkout/login/register | ✅ |
| 8 | No fabricated EIN/registration numbers | ✅ |
| 9 | Prop 65 chemical list included | ✅ |
| 10 | Terms: JAMS arbitration + class action waiver + Delaware law | ✅ |
| 11 | Privacy: CCPA/CPRA compliant (13 sections) | ✅ |
| 12 | Accessibility: WCAG 2.1 AA statement | ✅ |
| 13 | Payment icons as SVG (not text) | ✅ |
| 14 | No social media buttons | ✅ |
| 15 | Category icons not duplicated | ✅ |
| 16 | sitemap.ts + robots.txt | ✅ |
| 17 | next.config images.remotePatterns | ✅ |
| 18 | favicon.ico + icon.svg exist | ✅ |

---

## API Endpoints (Prepared, Not Implemented)

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/auth/login` | POST | User login (LoginForm.tsx) |
| `/api/auth/register` | POST | User registration (RegisterForm.tsx) |
| `/api/contact` | POST | Contact form submission |
| `/api/checkout` | POST | Order processing |
| `/api/newsletter` | POST | Newsletter subscription |

---

## Company Info (Placeholder — Replace Before Deployment)

```
Sövla Wellness LLC
1209 Orange Street
Wilmington, DE 19801
United States
Email: support@sovla.com
Phone: +1 (302) 555-0142
```

**Note:** All company info is placeholder. Replace with real values before going live.

---

## Pending Deployment Tasks

- [ ] Replace company legal name and address with real values
- [ ] Set up payment gateway (Stripe/PayPal) API keys
- [ ] Configure email service (SMTP/SendGrid)
- [ ] Set up Google Analytics ID
- [ ] Set up Facebook Pixel ID
- [ ] Point domain DNS to hosting (Vercel/self-hosted)
- [ ] Install SSL certificate
- [ ] Replace placeholder customer service phone/email
- [ ] Implement actual API endpoints listed above
- [ ] Set up database for users, orders, products
- [ ] Configure CDN for product images (or keep using Shopify CDN)

---

## Key Rules for Future Development

1. **Every website must include a $3.99-$6.99 entry product** related to the product niche
2. **No social media buttons** — this is a firm rule for all sites
3. **Return window is 7 days** (never 30 days)
4. **Product images must be highly relevant** to the product — no generic/stock images
5. **No SVG placeholder images** for product display — use real high-res images
6. **Minimum 70 products** per site, distributed evenly across categories
7. **Payment icons must be SVG**, not text
8. **All policies must meet US compliance requirements** (CCPA, Prop 65, WCAG 2.1 AA, JAMS arbitration)

---

## Build & Run Commands

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npx next build

# Lint
npm run lint
```

---

## Dependencies

```json
{
  "dependencies": {
    "next": "16.3.0",
    "react": "19.2.8",
    "react-dom": "19.2.8",
    "framer-motion": "latest",
    "zustand": "latest",
    "lucide-react": "latest"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "tailwindcss": "^4",
    "typescript": "^5",
    "eslint": "^9",
    "eslint-config-next": "16.3.0"
  }
}
```
