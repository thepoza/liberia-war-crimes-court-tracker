# Liberia War Crimes Court Tracker

A static civic tracker by **Poza Digital / Liberia Decoded**. It follows the proposed Special War Crimes Court for Liberia: the bill, the timeline, trials abroad, and the sources behind every claim. The court is **not yet law**.

**Live site:** https://liberiawarcourt.dev

Built with Astro 7 (static output) and Tailwind CSS 4. Content lives in typed JSON collections under `src/content/`. Read [`CLAUDE.md`](CLAUDE.md) before editing; its editorial rules are non-negotiable.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks content, then builds to dist/
npm run preview  # serve dist/
```

Node 22.23.4 or newer is required (pinned in `.nvmrc`).

## Deploy to Cloudflare Pages

1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**, and pick this repository.
2. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Production branch: `main`
3. Environment variables (Production and Preview):
   - `NODE_VERSION` = `22.23.5`
   - `PUBLIC_SIGNUP_ENDPOINT` (optional) overrides the Formspree endpoint set in `src/data/site.ts`.
4. Save and deploy. Every push to `main` redeploys; other branches get preview URLs.

Production runs on Cloudflare (static assets) at **https://liberiawarcourt.dev**. The domain is set once as `site` in `astro.config.mjs` and `SITE_URL` in `src/data/site.ts`; canonical tags, Open Graph and X card tags, JSON-LD, `sitemap.xml` and `public/robots.txt` are built from it. Link internal pages with a trailing slash (`/bill/`) to avoid a redirect.

After the first deploy, submit the sign-up form once and confirm the submission in Formspree.

## Updating the tracker

See [`MAINTENANCE.md`](MAINTENANCE.md) for the update routine to follow whenever new reporting arrives.
