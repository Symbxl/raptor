# Raptor Roofing — Website

A high-converting marketing website for **Raptor Roofing** (xraptorroofing.com),
built with React + React Router.

## Stack
- React 19 (Create React App)
- React Router 6 (multi-page client-side routing)
- Plain CSS (`src/index.css`) — no UI framework, fully responsive

## Pages
| Route | Page |
|---|---|
| `/` | Home — hero + lead form, services, why-us, process, reviews, service area, blog preview |
| `/residential` | Residential roofing (replacement, repairs, Raptor Shield) |
| `/commercial` | Commercial roofing (replacement, repair, silicone coatings) |
| `/services` | All services + specialties |
| `/about` | Company story & values |
| `/contact` | Contact info, lead form, map |
| `/blog` | Blog listing with category filter |
| `/blog/:slug` | Individual blog article |

## Conversion features
- Homepage hero **lead-capture form** ("Free Same-Day Estimate")
- Reusable CTA section with form at the bottom of every page
- Sticky mobile call/text/estimate bar
- Click-to-call & click-to-text throughout
- Trust badges, testimonials, simple 4-step process

## Run locally
```bash
npm install
npm start          # dev server at http://localhost:3000
npm run build      # production build into /build
```

## ⚙️ Configure the lead form (important)
The estimate form is in `src/components/EstimateForm.js` and is configured in
`src/config.js`.

1. Create a free form at <https://formspree.io>.
2. Copy your endpoint (e.g. `https://formspree.io/f/abcdwxyz`).
3. Paste it into `FORMSPREE_ENDPOINT` in `src/config.js`.

Until that's set, the form falls back to opening the visitor's email client
addressed to `office@xraptorroofing.com`.

All business details (phone, email, address, hours, service area) also live in
`src/config.js` — edit them in one place.

## Editing content
- **Services:** `src/data/services.js`
- **Blog posts:** `src/data/blog.js` (add an object to the `POSTS` array)
- **Images:** `public/assets/images/`

## Deploying
This is a single-page app, so the host must rewrite all routes to
`index.html`:
- **Netlify:** handled by `public/_redirects` (already included).
- **Vercel:** add a rewrite of `/(.*)` → `/index.html`.
- **Apache/Nginx:** add an equivalent SPA fallback rule.
