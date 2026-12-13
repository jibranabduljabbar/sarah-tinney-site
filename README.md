# Sarah Tinney, website revamp (concept)

A rebuild of sarahtinney.com.au using Sarah's own books, photos, words, prices, awards and contact details.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, GSAP with ScrollTrigger, Supabase, Stripe and PayPal.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in what you have, everything is optional for a preview
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Without any keys the whole site works as a preview: forms reply happily, and both payment buttons walk through to the thank you page with a "preview" note.

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero with fanned book covers, award marquee, Jack's Animal Day page flicker, Jack's Noisy Day letter board (tap a letter, optional sound), scroll driven train for Jack's Train Day, Everyday Magic night sky, shop picks, about, journal, freebies |
| `/books`, `/books/[slug]` | All four books with summaries, features, page spreads, buy box, awards and reviews |
| `/shop`, `/shop/[slug]` | All 16 products, filters by type and book, format switcher, quantity |
| `/checkout`, `/checkout/success` | Order summary, AUD or USD, Stripe Checkout and PayPal buttons |
| `/journal`, `/journal/[slug]` | All 50 posts from the current site, filters, full articles or a link through to Substack |
| `/stories` | Night Fever, Branching Tales, story shop, latest flash fiction |
| `/freebies` | Signup for the children's mazes and the grown up stories |
| `/about`, `/contact`, `/refunds` | Sarah's story, contact form, PO Box, socials, returns policy |

## Content

* Books: `src/data/books.ts`
* Products and prices (AUD and USD, in cents): `src/data/products.ts`
* Contact details, socials, awards, reviews: `src/data/site.ts`
* Journal posts: `src/data/posts.json` (pulled from the WordPress site, images saved locally in `public/images/posts`)
* Images: `public/images`

## Supabase

1. Create a project at supabase.com.
2. Open the SQL editor and run `supabase/schema.sql`.
3. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to the environment.

Tables: `subscribers` (newsletter and freebies), `contact_messages`, `orders`. Row level security is on, so only the server can write or read.

The freebies form stores the email in `subscribers` with the list name (`kids` or `grownups`). Hook that table up to the email tool Sarah uses (or a Supabase Edge Function) to send the download automatically.

## Stripe

1. Add `STRIPE_SECRET_KEY`.
2. In Stripe, add a webhook pointing at `https://YOURDOMAIN/api/webhooks/stripe` for the `checkout.session.completed` event, then add its signing secret as `STRIPE_WEBHOOK_SECRET`.
3. Paid orders land in the Supabase `orders` table.

Prices are always worked out on the server from `products.ts`, never from the browser. Physical books collect an Australian shipping address; downloads skip shipping.

## PayPal

1. Create an app at developer.paypal.com.
2. Add `NEXT_PUBLIC_PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET` and `PAYPAL_ENV` (`sandbox` or `live`).
3. Captured orders are saved to the same `orders` table.

## Deploy on Vercel

1. Push this folder to a GitHub repo and import it in Vercel.
2. Add the environment variables from `.env.example`.
3. When Sarah approves: set `NEXT_PUBLIC_ALLOW_INDEXING=true` and `NEXT_PUBLIC_CONCEPT_BANNER=false`, then point the domain at Vercel.

## Things to confirm with Sarah

* Postage amounts (the shipping values in `.env.example` are placeholders).
* How digital downloads should be delivered after payment (Stripe and PayPal receipts are sent, the PDF delivery step needs her files).
* Whether the bookmark pack is a printable or a physical item.
