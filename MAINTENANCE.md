# Update routine

Use this whenever new reporting arrives (for example as the bill moves into January 2027). Paste it to Claude with the new reporting or briefing notes.

> Update the Liberia War Crimes Court Tracker using the pasted reporting or new briefing notes:
> 1. Update `lastUpdated` and `asOfDate` in `src/content/tracker/status.json`, and adjust `pipeline` step states or `kpis` only where verified by the new reporting.
> 2. Add or update entries in `src/content/timeline/`, `src/content/provisions/`, `src/content/cases/`, or `src/content/sources/` with exact source citations.
> 3. Keep `CLAUDE.md` rules intact (never treat a bill or proposal as enacted law; preserve presumption-of-innocence language and `"Not legal advice"` notice).
> 4. List every file modified and summarize what changed since the previous briefing date.

## Checklist for each update

- [ ] Verify each new fact against the original reporting, ideally two outlets.
- [ ] Add a new source file (`src/content/sources/NN.json`) before citing it. Note that the schema currently caps source IDs at 16 (`SOURCE_ID_MAX` in `src/content.config.ts`); raise it when adding sources.
- [ ] Update the briefing date in **three** places so every page agrees:
  - `src/content/tracker/status.json` → `lastUpdated` (YYYY-MM-DD) and `asOfDate` (e.g. "January 15, 2027")
  - `src/data/site.ts` → `BRIEFING_DATE` and `BRIEFING_DATE_ISO`
- [ ] Only one pipeline step may be `current`. `courtStatus` stays `"Not yet law"` until the law is passed, signed and funded; changing that requires changing the schema and `CLAUDE.md` deliberately.
- [ ] Cases: add only people a court has convicted or acquitted.
- [ ] Run `npm run build` and fix every error before pushing. Cloudflare Pages deploys automatically from `main`.
- [ ] Regenerate the briefing PDF if the update changes its content.

## Social preview image

`public/og-image.png` shows the "Not yet law" status. If the court's status ever changes, edit `scripts/og-image.html` and regenerate the image (command in that file's header) in the same commit.

## Delay reasons

Each entry in `tracker.delayReasons` has a short bold `takeaway` (max 60 characters). It must only restate the sourced `detail`, never add a new claim.
