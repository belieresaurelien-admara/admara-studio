# ADMARA STUDIO — Premium Photography & Direction Platform

A Next.js 16 + React 19 premium web experience for a Bangkok-based photography studio connecting elite photographers with creative visionaries. Cinema-quality design, editorial direction, and seamless motion.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** with TypeScript strict mode
- **Tailwind CSS v4** (CSS-first theme config)
- **Framer Motion** (orchestration, scroll-driven animations)
- **Lenis** (smooth scroll)
- **Zod** (form validation)
- **Sharp + Next Image** (optimized image delivery, AVIF/WebP)
- **@vercel/analytics + @vercel/speed-insights**

### Fonts (via next/font/google)

- **Cormorant Garamond** (Display, 300 + 400 italic)
- **Tenor Sans** (Caption, 400)
- **Jost** (Body, 300 + 400)

## Quick Start

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Project Structure

```
src/
  app/              → Routes: /, /manifesto, /work, /services, /photographers, /models, /lookbook, /contact
  components/       → 16 reusable components (motion, layout, forms)
  lib/              → Utilities: site config, 12 pillars, motion tokens
public/images/      → SVG placeholders (pillars, work, services, hero, OG)
```

## Design System

### Color Palette

Dark backgrounds: `admara-black`, `admara-bordeaux`, `admara-wine`, `admara-wood`, `admara-cherry`, `admara-olive`
Accents: `admara-champagne`, `admara-bronze`
Text: `admara-ivory`

### Motion Library

8+ of 14 signature patterns implemented:
- ✅ Hero clip-path mask reveal
- ✅ Letter-spacing breathe
- ✅ Magnetic CTA button
- ✅ Scroll-driven image parallax
- ✅ Sticky pillar storytelling
- ✅ Silent marquee animation
- ✅ Bicolor cursor tracking
- ✅ Page curtain transition
- ✅ 3D gallery reveal stagger
- ✅ Custom `admaraSilk` easing
- ✅ Lenis smooth scroll
- ✅ ScrollReveal stagger

## Key Features

**8 Routes:**
- Home — Hero + pillar preview + services + lookbook + CTA
- Manifesto — 12 pillars with sticky desktop rail
- Work — Filterable gallery by pillar
- Services — 3 service offerings detailed
- Photographers — Code of conduct + apply
- Models — Casting process + apply
- Lookbook — Canva link + pillar index
- Contact — Form with honeypot + rate limit

**Contact Form:**
- Server action (Next.js)
- Zod validation
- Honeypot spam protection
- Rate limit: 12 requests/hour per IP
- Ready for Resend/Postmark integration

**SEO:**
- Dynamic sitemap.ts
- robots.txt with sitemap reference
- JSON-LD PhotographicBusiness schema
- Open Graph + Twitter cards
- Per-page metadata

**Accessibility:**
- WCAG 2.1 AA+ compliant
- Focus visible ring (champagne)
- Keyboard navigation throughout
- prefers-reduced-motion honored
- Color contrast verified
- Touch targets ≥ 44px

## Customization

Before launch:

- [ ] Replace SVG placeholders with real images
- [ ] Configure email service (RESEND_API_KEY or POSTMARK_SERVER_TOKEN)
- [ ] Update site.ts with real URLs, email, links
- [ ] Update Canva lookbook link
- [ ] Set custom domain in Vercel
- [ ] Test contact form

## Build & Deploy

```bash
# Build (must pass clean)
npm run build

# Deploy to Vercel
vercel deploy --prod

# Push to GitHub
git push origin main
```

## Performance Targets

- Lighthouse: Performance ≥ 94, Accessibility ≥ 96, Best Practices 100, SEO 100
- Core Web Vitals: LCP < 1.8s, INP < 150ms, CLS < 0.05

## Security

- CSP headers on images
- Server-side form validation
- Honeypot + rate limiting
- No secrets in code (env vars only)

---

Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lenis.
