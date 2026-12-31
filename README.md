# Pushpanjali Collection website + PWA

Next.js + TypeScript, exported as a static site.

    npm install
    npm run dev      # local development (offline support is off here)
    npm run build    # creates out/ including the service worker

Deploy the `out/` folder to Vercel, Netlify or any static host with HTTPS.
Installing as an app needs HTTPS (or localhost).

## Change the content
- `lib/shop.ts`: name, phone, WhatsApp number, address, timings, demo flag
- `lib/products.ts`: items and categories
- `public/images/`: one picture per product id. For a real photo, save it as
  `public/images/<id>.jpg` (4:5) and change `.svg` in `components/Collection.tsx`.

## Confirm with the owner before going live
- Phone number is on WhatsApp
- Timings, including Friday closed
- Which categories they really stock (dress material and festive wear are assumed)
- Permission to use the shop name and their photos
Then set `isDemo: false` (this also lets search engines index the site).

Shop details were taken from the Google Maps listing on 31 Dec 2026.
