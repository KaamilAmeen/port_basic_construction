# Avenir Build & Design

A premium, fully responsive landing page for a fictional construction and interior design studio in Chennai. The page is a portfolio demonstration built with the Next.js App Router, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run typecheck
npm run build
```

## Environment

Copy `.env.example` to `.env.local` and fill in the values.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site URL used for metadata, canonical links, the sitemap and structured data. |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Formspree form endpoint for the consultation form. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number in international format, digits only. |

The form never reports a successful submission when the endpoint is not configured or when the request fails. In the unconfigured state it gives the visitor an honest next step: email or WhatsApp.

## Structure

- `app/page.tsx` contains the landing page composition and structured data.
- `app/privacy` and `app/terms` contain the legal pages.
- `app/not-found.tsx` is the branded 404 page.
- `components/` contains the page sections, form, navigation and shared UI.
- `lib/site.ts` holds the site identity, content, navigation, form options and environment derived contact details.
- `public/images/` holds the local, illustrative photography.

## Design notes

- Geist typeface, Phosphor icons and the Avenir warm ivory and charcoal palette.
- Floating translucent navigation with scrollspy, a full height mobile menu, focus trapping, Escape to close and reduced motion support.
- The tagline reveal activates words one at a time as the section scrolls, with a static full color fallback under reduced motion.
- All sections are responsive and tested down to 390px.
- The hero heading is the only gradient on the page.

## Content disclosure

Avenir Build & Design is a fictional studio created for this portfolio demonstration. The project names, locations and descriptions are invented. All photography is illustrative stock imagery from Unsplash and does not show completed work by the studio. No testimonials, ratings, client names, awards or performance statistics are presented as real.
