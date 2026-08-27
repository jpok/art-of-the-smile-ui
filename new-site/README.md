# Art of the Smile — website

A complete rebuild of [artofthesmile.com](https://artofthesmile.com) on Next.js, replacing
the original Nuxt 2 + Vuetify site that lives in the repository root.

- **Framework:** Next.js 16 (App Router, React 19, Turbopack)
- **Styling:** Tailwind CSS v4 with a token-driven theme and light/dark modes
- **Motion:** Motion (Framer Motion) for scroll reveals, word reveals and transitions
- **Deployment:** Vercel

## Getting started

```bash
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

| Script          | Purpose                                     |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Dev server                                  |
| `npm run build` | Production build (every route prerenders)   |
| `npm start`     | Serve the production build                  |
| `npm run lint`  | ESLint                                      |
| `npm run assets`| Re-run the image pipeline from `../static`  |

## Deploying to Vercel

This app lives in a subdirectory, so point the Vercel project at it:

1. Import the repository.
2. Set **Root Directory** to `new-site`.
3. Framework preset: **Next.js**. The defaults for build command and output are correct.

No environment variables are required. The booking form falls back to the practice's
existing EmailJS credentials, which can be overridden:

| Variable                            | Default                  |
| ----------------------------------- | ------------------------ |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`    | `service_m706kjo`        |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`   | `template_14m64ey`       |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`    | `user_2BbvsyWgj5hfnIXahvEpw` |

The form posts the same field names the existing EmailJS template expects, so no
template changes are needed.

## Images

Every photograph comes from the original site's `static/` folder. `npm run assets`
re-encodes them to WebP at a sane maximum dimension and writes a 20px base64 preview
for each into `src/lib/blur-placeholders.ts`, which `blurProps()` feeds to `next/image`
for blur-up loading. The pipeline took the asset payload from 68MB to under 7MB.

Run it again after adding new source images:

```bash
npm run assets
```

## Structure

```
src/
  app/                 Routes — /, /procedures, /procedures/[slug], /technology,
                       /our-office, /our-location, plus sitemap and robots
  components/
    booking/           Appointment request dialog and its triggers
    motion/            Reveal, Stagger and WordReveal primitives
    sections/          Composed page sections
    ui/                Button, Modal, Section primitives
  data/                All site copy: procedures, team, testimonials, technology,
                       office, and practice details (address, hours, socials)
  lib/                 Utilities, generated blur placeholders, opening-hours logic
scripts/
  prepare-assets.mjs   Image pipeline
```

Content lives in `src/data`, so copy changes never require touching a component.

## Notes on the rebuild

Routes match the old site (`/procedures`, `/technology`, `/our-office`,
`/our-location`) so existing inbound links and search rankings survive. Each procedure
additionally gets its own indexable page at `/procedures/<slug>`.
