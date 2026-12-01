# Liberia War Crimes Court Tracker

A static Astro + Tailwind CSS site by **Poza Digital / Liberia Decoded**. It tracks the proposed Special War Crimes Court for Liberia for readers at home and in the diaspora. The current briefing date is **November 29, 2026**.

## Non-negotiable rules

These rules apply to every page, component, data file and commit. If a change would break one, stop and raise it instead.

1. **The court is not law.** Never describe the Special War Crimes Court as established, created, enacted or law. It is proposed legislation until the Senate and House pass it, the President signs it and it is funded. The schema only allows `tracker.courtStatus` to be `"Not yet law"`. Keep these four kinds of content visually and structurally separate, each with its own label:
   - **Proposed legislation**: what the bill text says (`provisions.inBill`).
   - **Advocacy positions**: what rights groups, victims' groups or officials want (`provisions.debateNote`, signals).
   - **TRC recommendations**: what the 2009 Truth and Reconciliation Commission report recommended. These are not findings of guilt.
   - **Court outcomes**: verdicts handed down by actual courts (`cases`).
2. **Every page shows a "Not legal advice" notice and the briefing date (`November 29, 2026`).** Put both in the shared layout footer so no page can leave them out.
3. **Presumption of innocence.** Any page that mentions individuals must include a due-process notice. It must say that being named in the TRC report, in the media or on social media is not a conviction, and that anyone charged is presumed innocent until a court decides. List only individuals already **convicted or acquitted by a court**. Never name suspects, TRC-listed people or people under investigation.
4. **Low bandwidth, mobile first.** Ship static HTML and CSS. Keep client-side JavaScript to the minimum. Prefer native elements (`<details>`, anchor links, plain forms) over scripts and frameworks. Design at 360px width first. Don't use heavy images, video or third-party trackers. Fonts load with `display=swap` and fall back to system fonts.
5. **Never use color alone for status.** Every badge (`Set`, `Disputed`, `Open`, `Done`, `Latest step`, `Pending`, `Not in budget`, `Target`) shows its text label. Pipeline and timeline states map to labels through `STATUS_LABELS` in `src/content.config.ts`. Color, icon or shape can only reinforce it. Contrast must meet WCAG AA.
6. **Everything is sourced.** Every data item has a `sourceIds` array that references the verified source register in `src/content/sources/` (one file per source, `01.json` to `17.json`, IDs `1` through `17`; the briefing PDF lists the same 17). The schemas enforce this. Don't add a claim without a source. Don't add a source ID until the source has been verified and added to the register. On pages, render citations as numbered links to the sources list.

## Stack

- Astro 7 with `output: 'static'` (`astro.config.mjs`)
- Tailwind CSS 4 through `@tailwindcss/vite`. Brand tokens are in `src/styles/global.css` (`@theme`).
- Content Collections with Zod schemas in `src/content.config.ts`. Astro 6+ dropped the legacy `src/content/config.ts` location. Entry data lives in `src/content/<collection>/`.

## Content collections

| Collection | Files | Purpose |
|---|---|---|
| `tracker` | `src/content/tracker/status.json` | Headline status, KPIs, 10-stage pipeline, signals to watch |
| `provisions` | `src/content/provisions/*.json` | Bill provisions with status `Set` / `Disputed` / `Open` |
| `timeline` | `src/content/timeline/*.json` | Dated events from history through upcoming targets |
| `cases` | `src/content/cases/*.json` | Court outcomes abroad: convictions and acquittals only |
| `faq` | `src/content/faq/*.json` | Plain-language questions and answers |
| `sources` | `src/content/sources/01.json`–`17.json` | Verified source register, IDs 1–17 |

## Brand

- Colors: navy `#0e1f3d` (ground), navy-2 `#162b52`, Liberian red `#c8102e` (now / next step), gold `#d4a72c` (milestones reached), ink `#121826`, soft `#5a6475`, line `#e2e6ee`, panel `#f5f7fa`.
- Type: Playfair Display for headlines, DM Sans for text.
- Voice: sober civic journalism. Neutral, careful, plain English. No accusation, no hype.

## Commands

- `npm install`
- `npm run dev`: local dev server
- `npm run build`: type-checks content and pages, then builds to `dist/`
- `npm run preview`: serve the built site
