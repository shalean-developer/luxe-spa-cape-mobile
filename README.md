# Rejuvenation Mobile Massage, Cape Town

Marketing and booking-request site for a mobile spa. Next.js 15 (App Router), React 18, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run check        # lint, types, tests and production build
npm start            # serve the build
npm run check:site   # crawl the running build for broken links, images and SEO faults
```

If the dev server misbehaves, stop it and use `npm run dev:fresh`.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/content/business.ts` | Phone, email, hours. The only place to change them |
| `src/content/services.ts` | Treatments, prices, durations, packages |
| `src/content/locations.ts` | The 27 area pages, and which are indexed |
| `src/content/faqs.ts`, `posts.ts`, `gallery.ts` | FAQs, guides, photos |
| `src/lib/booking.ts` | Booking validation, shared by the form and the API |
| `app/api/booking/route.ts` | Server proxy to FaraiOS |
| `tailwind.config.mjs`, `app/globals.css` | Colours, type and shared styles |

## Booking

The form reads treatments from FaraiOS and posts requests to it through `/api/booking`. Success is shown only when FaraiOS replies `ok: true`. If FaraiOS is down, or has no treatment of that name, the same form opens the full request in WhatsApp instead. Prices and durations always come from `services.ts`; FaraiOS supplies only the treatment ids and names, and its prices are ignored.

The contact form has no mail service behind it. It opens the message in WhatsApp or the visitor's mail app.

## Environment

See `.env.example`. Both values are public identifiers with working defaults.

## Content rules

Do not publish ratings, testimonials, qualifications or 24/7 claims without evidence; `tests/content.test.ts` checks for the common ones. Area pages stay `noindex` until they have real local content (see `docs/seo`). To index one, set `indexed: true` in `locations.ts` and remove its path from `heldLocationPaths` in `next.config.mjs`.

## Deployment

Vercel deploys every push: `main` goes to production, any other branch gets a preview. To roll back, promote the previous deployment in Vercel, or revert the merge commit on `main`.
