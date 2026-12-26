# PakTrack

[PakTrack](https://www.paktrack.xyz/) is a free parcel tracking website for Pakistan: [TCS tracking](https://www.paktrack.xyz/tcs-tracking), [Leopards tracking](https://www.paktrack.xyz/leopards-tracking), [Pakistan Post tracking](https://www.paktrack.xyz/pakistan-post-tracking) including [UMS](https://www.paktrack.xyz/ums-tracking), [GPO](https://www.paktrack.xyz/gpo-tracking) and [EMTTS](https://www.paktrack.xyz/emtts-tracking), [M&P tracking](https://www.paktrack.xyz/m-and-p-tracking), [Trax tracking](https://www.paktrack.xyz/trax-tracking), [Daewoo FastEx tracking](https://www.paktrack.xyz/daewoo-tracking), [PostEx tracking](https://www.paktrack.xyz/postex-tracking) and [Blue Ex tracking](https://www.paktrack.xyz/blueex-tracking). Sellers can embed the [free tracking widget](https://www.paktrack.xyz/tracking-widget) and read the [courier comparison guide](https://www.paktrack.xyz/compare-couriers).

Run the following commands from frontend with Node 22 or newer.

- Install locked packages with `npm ci`.
- For local development copy .env.example to .env.local, provide a compatible backend for the development proxy, and run `npm run dev`.
- Run `npm run lint && npm run build && npm test` to check types, prerender the site and audit all indexable pages.
- For Cloudflare run `npm run build:pages` and deploy dist with `npx wrangler pages deploy dist --project-name paktrack-xyz --branch seo-revival`. Set TRACKING to the private paktrack-api service in preview and production settings. Preview hosts return X-Robots-Tag noindex.
- Vercel serves the canonical host www.paktrack.xyz with the frontend root and existing api functions. Vercel proxies through the production Pages deployment. Keep both on the same release. Never put a shipment number or Web Track ID in a URL.

## Release

Configure the existing VITE_GA_MEASUREMENT_ID and optional VITE_GOOGLE_SITE_VERIFICATION at build time. Analytics is opt-in on www only. Page location excludes query strings and fragments. Events include tracking_started, tracking_success, tracking_empty, tracking_error and official_fallback. The courier ID is the only custom event parameter.

Check the preview on a phone and desktop, test the full tracker and widget, confirm /api/health and verify the sitemap and redirects. After review, deploy the same build to Pages with --branch main and merge the reviewed frontend to main. Check both hosts, then submit https://www.paktrack.xyz/sitemap.xml to the verified Search Console property. Track impressions, clicks, CTR and position by page and query over 28-day windows. Review Core Web Vitals when field data is available. Roll back both hosts to their prior deployments on a tracking or routing regression.

## Editing and checks

Update content and sources before changing dates. The 2026-12-25 sitemap date records this rewrite. Preserve it on unchanged pages. Keep retired URLs in sync across the redirects map and vercel.json. Include only sourced contacts, rates and deadlines. Do not publish personal data in test fixtures. Review provider links and re-test courier responses following changes to official forms.
