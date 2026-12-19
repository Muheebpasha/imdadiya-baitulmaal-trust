# Imdadiya Baitul-Maal Trust — Website (Frontend)

Public website for **Imdadiya Baitul-Maal Trust** (Reg No: `BK-4-700-2025-26`).
This repository contains the **frontend only**. A Java Spring Boot REST API will be added later; the code is already
structured so the mock services can be swapped for real HTTP calls.

> **Nothing on the site is invented.** Contact details, social profiles, the UPI ID, team members, photos, mission/vision
> text and programme areas are placeholders or sample data, clearly labelled, until the trust supplies approved content.

## Tech stack

Next.js (App Router, SSR/SSG) · React · TypeScript (strict) · Tailwind CSS v4 · Lucide icons · Zod · Vitest + Testing Library · ESLint · Prettier.
Fonts (Inter, Plus Jakarta Sans) are bundled locally in `src/app/fonts`, so there is no runtime request to Google Fonts.

## Getting started (Windows PowerShell)

```powershell
cd imdadiya-baitulmaal-trust
npm install
Copy-Item .env.example .env.local   # then edit .env.local
npm run dev                         # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit/component tests (Vitest) |
| `npm run format` | Prettier |

Requires Node.js 20.9+ (developed on Node 22). If another app uses port 3000: `npm run dev -- -p 3001`.

## Environment configuration

Copy `.env.example` to `.env.local` (never commit `.env.local`; it is git-ignored).

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production origin; drives canonical URLs, sitemap, Open Graph, JSON-LD and `robots.txt` |
| `NEXT_PUBLIC_API_BASE_URL` | Spring Boot base URL (default `http://localhost:8080/api/v1`) |
| `NEXT_PUBLIC_API_ENABLED` | `true` switches services from mock/demo data to real HTTP calls |
| `NEXT_PUBLIC_CONTACT_EMAIL` / `_PHONE` / `_ADDRESS` | Contact details (placeholders shown when blank) |
| `NEXT_PUBLIC_MAP_EMBED_URL` / `_MAP_LINK_URL` | Google Maps embed `src` URL and "open in Maps" link |
| `NEXT_PUBLIC_SOCIAL_*` | Official social profile URLs (hidden when blank) |
| `NEXT_PUBLIC_UPI_ID` / `_UPI_PAYEE_NAME` | Trust's UPI ID (never hard-coded) and payee name |

`NEXT_PUBLIC_*` values are embedded in the browser bundle — never put secrets in them.

## Logo and images

- **Logo:** put the trust's *original, unmodified* logo file in `public/images/logo/` and update `siteConfig.logo` in
  `src/config/site.ts` (path, size, set `isPlaceholder: false`). The file currently shipped (`logo.svg`) is a neutral
  stand-in, **not** the trust's logo.
- **Brand colours** are defined in `src/app/globals.css` (`--color-brand-*`, `--color-leaf-*`, `--color-accent`). They are
  the suggested palette (deep blue, emerald, light blue); re-sample them from the real logo once it is added.
- **Photos:** gallery, team and hero images are generated sample artwork (script:
  `node scripts/generate-placeholders.mjs`). Replace the files in `public/images/*` and edit `src/data/*`.

## Pages

`/` Home · `/gallery` · `/team` · `/about-us` · `/contact-us` · `/donate` — plus `sitemap.xml`, `robots.txt`, a 404 page and an error boundary.
All pages are statically prerendered.

## Project structure

```
src/
  app/            routes, layout, sitemap.ts, robots.ts, not-found.tsx, error.tsx
  components/     layout/ home/ gallery/ team/ donation/ contact/ ui/
  services/       apiClient + gallery/team/contact/donation services (mock <-> HTTP)
  data/           sample data and editable page copy
  types/          TypeScript interfaces shared with future API DTOs
  lib/            seo.ts, validations.ts (Zod), upi.ts, utils.ts
  config/         site.ts (single source of truth for configurable facts)
  __tests__/      Vitest tests
```

## SEO

- Per-page `<title>`, description, canonical URL, Open Graph and Twitter metadata via `buildMetadata()` in `src/lib/seo.ts`.
- JSON-LD: `NGO` organisation (address/phone/email/`sameAs` included only when configured), `WebSite`, page type and `BreadcrumbList`.
- Semantic landmarks, one `h1` per page, visible breadcrumbs, skip link, descriptive alt text.
- `sitemap.xml` lists all six public pages (no invented `lastmod`).
- `robots.txt` **disallows everything unless `NEXT_PUBLIC_SITE_URL` is a real, non-localhost origin**, so dev/staging is never indexed;
  in production it allows crawling and points to the sitemap.
- Content is prerendered as HTML (no client-only essential content). Lighthouse scores have **not** been measured yet.

## Payment configuration

The Pay Now flow supports Google Pay / UPI and is intentionally conservative:

- No UPI ID is hard-coded. Without `NEXT_PUBLIC_UPI_ID` the Pay Now button is **disabled** and a configuration notice is shown.
- With a UPI ID but no backend (development mode), Pay Now opens the donor's UPI app via a `upi://pay` link. The website
  **cannot verify** the payment and never shows a success message.
- With `NEXT_PUBLIC_API_ENABLED=true`, the form calls `POST /api/v1/donations`, opens the returned `upiLink`, and shows a status
  **only** from `GET /api/v1/donations/{id}/status` (trusted backend confirmation).
- The site never collects UPI PINs, card details or banking passwords.

## Future Spring Boot integration

| Endpoint | Used by | Frontend today |
| --- | --- | --- |
| `GET /api/v1/gallery` | `galleryService.getGalleryImages` | sample data |
| `GET /api/v1/team` | `teamService.getTeamMembers` | sample data |
| `POST /api/v1/contact` | `contactService.submitContactForm` | **demo only, nothing is sent** |
| `POST /api/v1/donations` | `donationService.createDonation` | unavailable until backend |
| `GET /api/v1/donations/{id}/status` | `donationService.getDonationStatus` | unavailable until backend |

Components depend only on the services and the interfaces in `src/types`, never on mock data directly. To integrate:
run the backend, enable CORS for the site origin, set `NEXT_PUBLIC_API_ENABLED=true`, and align DTOs with `src/types`.
Authentication (Spring Security) will be wired inside `src/services/apiClient.ts`.

## Build

```powershell
npm run lint; npm test; npm run build; npm run start
```
