<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# PakTrack Vite Frontend

This is now the active frontend theme for the courier tracking platform. It uses the original Vite design and now calls same-origin `/api/*` routes, with:
- a Vite dev proxy in local development
- Cloudflare Pages Worker in the Pages build and Vercel functions for rollback

## Run locally

Prerequisites:
- Node.js
- Running FastAPI backend at `http://127.0.0.1:8000` or another configured URL

1. Install dependencies:
   `npm install`
2. Create `.env` from `.env.example`
3. Set:
   `VITE_API_BASE_URL=http://127.0.0.1:8000`
   `VITE_SITE_URL=http://localhost:3000`
4. Run:
   `npm run dev`

## Production settings

- `VITE_SITE_URL=https://www.paktrack.xyz`
- `VITE_GOOGLE_SITE_VERIFICATION=<google-search-console-token>`
- `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
- `BACKEND_BASE_URL=https://api.paktrack.xyz`
- `BACKEND_SHARED_SECRET=<strong-random-secret>`

## Notes

- Homepage is courier-selection only.
- Each courier has its own route such as `/tcs-tracking`, `/leopards-tracking`, and `/postex-tracking`.
- Single and bulk tracking are both wired to the FastAPI backend through `/api/*` proxy routes.

## Cloudflare Pages

From frontend, run `npm ci`, `node --test worker.test.js` and `npm run build:pages`
with the public VITE variables above set at build time. Deploy with
`npx wrangler pages deploy dist --project-name paktrack-xyz --branch main`.
Direct Upload requires a new deployment after changes.
Set BACKEND_BASE_URL as a Pages runtime variable if the API moves.
Set BACKEND_SHARED_SECRET as an encrypted Pages secret matching FastAPI before deploying.
Verify /api/couriers and a known shipment through /api/track before moving DNS.
