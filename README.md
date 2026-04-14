# CalcTools — 100 Free Online Calculators & Converters

A production-ready utility tool website built with **Next.js 14** (App Router), **TypeScript**, and **Tailwind CSS**. Features 100 free client-side tools across 7 categories — no signup, no database, no server-side processing.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — click **Deploy**
4. Update `SITE_URL` in `src/lib/tools.ts` with your actual domain

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (header, footer, dark mode, AdSense placeholder)
│   ├── page.tsx                # Homepage (search, category filter, card grid)
│   ├── sitemap.ts              # Auto-generated sitemap.xml (104 pages)
│   ├── robots.ts               # robots.txt
│   ├── about/page.tsx          # About page
│   ├── privacy-policy/page.tsx # Privacy policy
│   ├── contact/page.tsx        # Contact page
│   └── tools/[slug]/page.tsx   # Dynamic tool page (SEO, JSON-LD, breadcrumbs)
├── components/
│   ├── Header.tsx              # Sticky header with dark mode toggle
│   ├── Footer.tsx              # Footer with site links
│   ├── Breadcrumb.tsx          # Reusable breadcrumb navigation
│   ├── ToolCard.tsx            # Tool card for homepage grid
│   ├── ToolRenderer.tsx        # Dynamic tool component loader (100 entries)
│   ├── ContactForm.tsx         # Client-side contact form
│   └── tools/                  # 100 individual tool components
│       ├── BmiCalculator.tsx
│       ├── MortgageCalculator.tsx
│       └── ... (100 files)
└── lib/
    └── tools.ts                # Tool metadata, categories, helpers, site config
```

## Adding AdSense

After Google AdSense approval:

1. **Publisher ID** — In `src/app/layout.tsx`, replace the `{/* ADSENSE_PUBLISHER_ID */}` comment with:
   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
   ```

2. **Ad Slots** — In `src/app/tools/[slug]/page.tsx`, replace `{/* ADSENSE_SLOT_1 */}` and `{/* ADSENSE_SLOT_2 */}` with your ad unit code.

## Adding New Tools

1. Add the tool metadata to the `tools` array in `src/lib/tools.ts`
2. Create the component in `src/components/tools/YourTool.tsx`
3. Register it in `src/components/ToolRenderer.tsx`
4. The sitemap, homepage, and SEO are all auto-generated

## Tech Stack

- **Next.js 14** (App Router, Static Site Generation)
- **TypeScript**
- **Tailwind CSS** (with dark mode)
- **No database** — all tools are client-side
- **Vercel-ready** (free tier compatible)

## SEO Features

- Unique `<title>` and `<meta description>` per tool
- JSON-LD structured data (WebApplication + BreadcrumbList)
- OpenGraph and Twitter Card meta tags
- Auto-generated sitemap.xml (104 URLs)
- Canonical URLs on every page
- Internal linking via Related Tools sections

## Categories (100 Tools)

| Category | Count |
|----------|-------|
| Finance | 20 |
| Health | 15 |
| Everyday Life | 15 |
| Unit Converters | 15 |
| Business | 15 |
| Math & Science | 10 |
| Fun & Random | 10 |
