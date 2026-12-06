# Srinika Marketing Agency — website

Next.js rebuild of [srinikamarketingagency.com](https://srinikamarketingagency.com), migrated from the Hostinger AI Website Builder. It keeps the original design, content, URLs and SEO.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · lucide-react · Web3Forms (contact forms) · Vercel.

## Pages (original URLs preserved)

| URL | Page |
|---|---|
| `/` | Home |
| `/srinika-marketing-agency` | About |
| `/srinika-digital-marketing-agency-services` | Services |
| `/digital-marketing-portfolio` | Portfolio & Case Studies |
| `/digital-marketing-blog` | Blog |
| `/contact-srinika-marketing-agency` | Contact |
| `/seo-services` | SEO Services (not in menu) |
| `/website-development` | Website Development (not in menu) |
| `/landingpage` | Campaign landing page (`noindex`, not in sitemap) |
| `/how-to-generate-high-quality-leads-online` | Blog post |
| `/why-website-speed-matters-for-business-growth` | Blog post |
| `/google-business-profile-optimization-guide` | Blog post |

Redirects: `/contact-us` → Contact, `/portfolio` → Portfolio, `www.` → bare domain.

## Editing content

| What | Where |
|---|---|
| Phone, WhatsApp, email, address, hours, menu | `content/site.ts` (single source of truth) |
| SEO titles / descriptions / keywords | `content/seo.ts` |
| Page copy | `content/*.ts` (`home.ts`, `about.ts`, `services.ts`, `portfolio.ts`, `contact.ts`, `service-pages.ts`, `landing.ts`, `blog.ts`) |
| Services details, portfolio projects, blog post bodies | `content/generated/*.json` (converted from the original site) |
| Images | `public/images/` + **`content/images.ts`** (image slots, see below) |
| Colours & fonts (design tokens) | `app/globals.css` (`@theme`) |

## Adding images (placeholders)

Every image position in the design is listed in `content/images.ts`. A slot with `src: null` shows a grey placeholder that names the photo it needs and its suggested size.

To add a photo:
1. Copy the file into `public/images/`, for example `public/images/home-hero.jpg`.
2. In `content/images.ts`, find the slot and set `src: "/images/home-hero.jpg"`. Also give it an `alt` description.

The photo then appears everywhere that slot is used.

## Local development

```bash
npm install
cp .env.example .env.local   # then add your Web3Forms key
npm run dev                  # http://localhost:3000
```

```bash
npm run build && npm start   # production build
```

## Contact forms (Web3Forms)

The Contact page form, the blog newsletter form and the `/landingpage` form send submissions through [Web3Forms](https://web3forms.com).

1. Create a free access key at web3forms.com, using the email address that should receive enquiries.
2. Add it as `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in Vercel → Settings → Environment Variables. Do this for both Production and Preview.
3. Redeploy.

Until a key is set, the forms show a friendly message pointing visitors to WhatsApp and phone.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. The framework is detected automatically, so no build settings are needed.
3. Add the environment variable above, then deploy and check the `*.vercel.app` preview URL.
4. **Domain cutover (only when ready):** in Vercel → Settings → Domains, add `srinikamarketingagency.com` as the primary domain. Add `www.srinikamarketingagency.com` set to redirect to it. Vercel then shows the DNS records to set at your domain registrar.
5. After going live, open Google Search Console and resubmit `https://srinikamarketingagency.com/sitemap.xml`. Then use URL Inspection on the homepage.
