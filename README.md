# New Age Digital Solutions — Website

Marketing site for **New Age Digital Solutions Private Limited**.
_Innovative Software. Smarter Business. Better Future._

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui
patterns, Motion and GSAP.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint     # eslint
npx tsc --noEmit # typecheck
```

---

## Pages

| Route                    | Purpose                                                              |
| ------------------------ | -------------------------------------------------------------------- |
| `/`                      | Home — hero, trust, services, why-us, process, tech, industries, work, testimonials, CTA |
| `/about`                 | Story, mission, vision, values, journey, leadership, expertise         |
| `/products`              | All five products, how they connect, and a short services section      |
| `/products/<slug>`       | One product: how it works step by step, what's inside, questions       |
| `/careers`               | Open jobs (apply by email), why join, how to apply                     |
| `/contact`               | Short form (opens WhatsApp or email), contact details, next steps      |
| `/privacy-policy`        | Privacy policy (template — see warnings below)                         |
| `/terms-and-conditions`  | Terms (template — see warnings below)                                  |
| `/sitemap.xml`           | Generated sitemap                                                      |
| `/robots.txt`            | Generated robots file                                                  |
| `/opengraph-image`       | Social share card, generated at build time                             |

Plus a custom 404 (`not-found.tsx`).

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata, Organization JSON-LD
│   ├── page.tsx                # Home
│   ├── globals.css             # Design system: tokens, utilities, reduced-motion
│   ├── not-found.tsx           # 404
│   ├── opengraph-image.tsx     # Generated OG/Twitter card
│   ├── icon.svg                # Favicon
│   ├── sitemap.ts / robots.ts  # SEO files
│   └── <page>/page.tsx         # One folder per route
├── components/
│   ├── layout/                 # Header, Footer
│   ├── sections/               # Page sections (hero, services, process, …)
│   ├── ui/                     # Primitives: button, input, select, dialog, badge…
│   └── animations/             # Reveal, Stagger, TextReveal, Counter
├── data/                       # ← ALL EDITABLE CONTENT LIVES HERE
├── lib/                        # site config, SEO helpers, utils
└── types/                      # Shared TypeScript types
```

---

## How to replace the content

All copy lives in `src/data/` and `src/lib/site.ts`. You should not need to
touch any component to rebrand the site.

### 1. Company identity, contact details, social links — `src/lib/site.ts`

Name, legal name, tagline, **production URL**, email, phone, office address,
office hours, and the LinkedIn/Instagram/Facebook/YouTube URLs. Navigation and
footer link groups are here too.

### 2. Content files — `src/data/`

| File             | Controls                                                                   |
| ---------------- | -------------------------------------------------------------------------- |
| `products.ts`    | The 5 products: names, platforms, questions, full feature lists.            |
| `product-stories.ts` | Short text, steps, screens and colours for the product pages.           |
| `industries.ts`  | The 10 industries shown on the home page.                                   |
| `testimonials.ts`| Client quotes.                                                              |
| `jobs.ts`        | Open jobs on the Careers page.                                              |
| `company.ts`     | Stats, client logos, why-choose-us, values, journey. |
| `process.ts`     | The 7 delivery steps.                                                       |
| `tech.ts`        | Technology badges by category.                                              |

Each item is typed (`src/types/index.ts`), so if you miss a field the build
fails rather than shipping a broken card. Icons come from
[lucide.dev](https://lucide.dev) — import the icon and assign it to `icon`.

### 3. Logo

`src/components/ui/logo.tsx` holds an inline SVG mark. Replace the `<svg>` body
with your artwork, and update `src/app/icon.svg` to match (that is the favicon).

### 4. Images

Pictures live in `src/assets/`, one folder per page or section. Replace a file
with one of the same name to swap it.

---

## ⚠️ Before you go live

These are deliberate, documented gaps — not oversights. Each one needs a
decision from you.

1. **Enquiries go to WhatsApp and email.** The contact form opens the visitor's
   WhatsApp or email app with the message written. Job applications open an
   email. Set the real `whatsapp`, `email` and `careersEmail` in `site.ts`, or
   they will be lost. **Do this first.**

2. **The legal pages are templates.** `privacy-policy` and
   `terms-and-conditions` cover the usual ground but are not legal advice and
   are not tailored to your actual data practices or jurisdiction. Have a
   qualified lawyer review both before launch.

3. **The testimonials are samples.** Replace them with real, approved quotes
   before using `testimonials.tsx` on a page.

4. **Placeholder contact details.** The phone number in `site.ts` is
   `+91 00000 00000` and the address is a placeholder. The stats in
   `company.ts` (120+ projects, 60+ clients) are indicative — set them to your
   real numbers.

5. **Leadership names** are job titles, not people. Replace them in
   `company.ts`.

---

## Deploying to Vercel

1. **Push to Git**

   ```bash
   git add -A
   git commit -m "New Age Digital Solutions website"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import the project** at [vercel.com/new](https://vercel.com/new). Vercel
   detects Next.js automatically — no build settings to change.

3. **Set the environment variable.** In Vercel → Settings → Environment
   Variables:

   | Name                   | Value                             |
   | ---------------------- | --------------------------------- |
   | `NEXT_PUBLIC_SITE_URL` | `https://www.yourdomain.com`      |

   This drives canonical URLs, the sitemap, `robots.txt` and OG tags. Without
   it they fall back to the placeholder domain in `site.ts` and your SEO will
   point at the wrong host. Set it for Production (and Preview if you want).

4. **Add your domain** under Settings → Domains and follow the DNS
   instructions.

5. **Deploy.** Every push to `main` ships to production; every PR gets a
   preview URL.

After the first deploy, submit `https://yourdomain.com/sitemap.xml` to Google
Search Console.

---

## Notes on the build

**Rendering.** All 16 routes prerender as static HTML. Every section's content
is server-rendered — including the contact form — so it is crawlable and readable
without JavaScript.

**Bundle.** Measured with `next build --experimental-analyze`:

| Bucket                    | Compressed |
| ------------------------- | ---------- |
| Next.js + React framework | ~231 KB    |
| Motion                    | ~76 KB     |
| GSAP (lazy — see below)   | ~44 KB     |
| Application code          | ~30 KB     |
| lucide-react (tree-shaken)| ~5.5 KB    |

Homepage first-load JS is ~265 KB gzipped. GSAP is `import()`-ed inside the
process timeline's effect, so it is **not** in the initial bundle and is never
downloaded at all under `prefers-reduced-motion`. `optimizePackageImports`
keeps lucide-react to only the icons actually used.

**Animation.** Motion handles everything except the process timeline, where
GSAP ScrollTrigger scrubs the progress rail. All animation is
transform/opacity only. `prefers-reduced-motion` is respected twice over: a
global CSS kill-switch in `globals.css`, plus `useReducedMotion()` guards in
every animated component.

**Accessibility.** Skip link, semantic landmarks, one `<h1>` per page, visible
focus rings, labelled form fields,
`aria-live` on form and carousel updates, and a testimonial carousel that pauses
on hover and focus.
