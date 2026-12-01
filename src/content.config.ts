/**
 * Content Collections for the Liberia War Crimes Court Tracker.
 *
 * Astro 6+ reads collection config from `src/content.config.ts` (the old
 * `src/content/config.ts` location only works behind a legacy flag). Entry
 * data still lives under `src/content/<collection>/`.
 *
 * Editorial rules enforced by these schemas (see CLAUDE.md):
 * - every data item cites verified source IDs 1–17;
 * - statuses are fixed enums, each rendered with an explicit text label;
 * - court cases list only people already convicted or acquitted by a court.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  CASE_CATEGORIES,
  COURT_STATUSES,
  PIPELINE_STATUSES,
  PROVISION_STATUSES,
  TIMELINE_PHASES, FUNDING_GROUPS, FUNDING_STAGES } from './lib/status';

/** Verified source register: IDs 1 through 17 (1–12 match the original briefing PDF; the PDF now lists all 17). */
export const SOURCE_ID_MIN = 1;
export const SOURCE_ID_MAX = 17;

/*
 * Values saved from the Pages CMS editor can arrive as strings ("3") or as empty strings for
 * blank optional fields. These helpers accept both, so an edit made in the CMS never breaks the build.
 */
const sourceId = z.coerce.number().int().min(SOURCE_ID_MIN).max(SOURCE_ID_MAX);
const blankToUndefined = (v: unknown) => (typeof v === 'string' && v.trim() === '' ? undefined : v);
/** Optional text: a blank field in the CMS counts as "not set". */
const optText = z.preprocess(blankToUndefined, z.string().min(1).optional());
const order = z.coerce.number().int().positive();
const sourceIds = z
  .array(sourceId)
  .min(1, 'Every data item must cite at least one verified source ID (1–17).');

/** ISO calendar date, e.g. "2026-11-29". */
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD.');

export {
  PIPELINE_STATUSES,
  STATUS_LABELS,
  COURT_STATUSES,
  PROVISION_STATUSES,
  TIMELINE_PHASES,
  CASE_CATEGORIES,
} from './lib/status';

const tracker = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/tracker' }),
  schema: z.object({
    lastUpdated: isoDate,
    /** Human-readable briefing date, e.g. "November 29, 2026". */
    asOfDate: z.string().min(1),
    courtStatus: z.enum(COURT_STATUSES),
    headline: z.string().min(1),
    subheadline: z.string().min(1),
    /** Sources backing the court status, headline and subheadline. */
    sourceIds,
    kpis: z
      .array(
        z.object({
          value: z.string().min(1),
          label: z.string().min(1),
          note: z.string().min(1),
          sourceIds,
        }),
      )
      .min(1),
    pipeline: z
      .array(
        z.object({
          order,
          label: z.string().min(1),
          dateLabel: z.string().min(1),
          status: z.enum(PIPELINE_STATUSES),
          /** Optional plain-language explanation, e.g. which budget a "Not in budget" refers to. */
          note: optText,
          sourceIds,
        }),
      )
      .min(1)
      .refine((stages) => stages.every((s, i) => s.order === i + 1), {
        message: 'Pipeline stages must be listed in order, numbered 1, 2, 3 and so on.',
      })
      .refine((stages) => stages.filter((s) => s.status === 'current').length <= 1, {
        message: 'Only one pipeline stage can be current.',
      }),
    /** Why the court has taken so long (briefing section 03). */
    delayReasons: z
      .array(
        z.object({
          title: z.string().min(1),
          /** One-line bold summary of `detail`; must not add claims beyond it. */
          takeaway: z.string().min(1).max(60),
          detail: z.string().min(1),
          sourceIds,
        }),
      )
      .min(1),
    /** What still has to happen before a court can open. */
    remainingSteps: z
      .array(
        z.object({
          step: z.string().min(1),
          sourceIds,
        }),
      )
      .min(1),
    signals: z
      .array(
        z.object({
          title: z.string().min(1),
          detail: z.string().min(1),
          sourceIds,
        }),
      )
      .min(1),
  }),
});

const provisions = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/provisions' }),
  schema: z.object({
    order,
    topic: z.string().min(1),
    inBill: z.string().min(1),
    status: z.enum(PROVISION_STATUSES),
    /** Advocacy position or open question; kept separate from the bill text. */
    debateNote: optText,
    sourceIds,
  }),
});

const timeline = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/timeline' }),
  schema: z.object({
    order,
    dateLabel: z.string().min(1),
    isoDate,
    phase: z.enum(TIMELINE_PHASES),
    title: z.string().min(1),
    detail: z.string().min(1),
    /** Optional background shown when a reader expands the item. Same sources as `detail`. */
    context: optText,
    status: z.enum(PIPELINE_STATUSES),
    sourceIds,
  }),
});

/**
 * Funding ledger (homepage "Where will the money come from?").
 * Each row is one amount for one purpose and period. Rows are never summed:
 * they cover different recipients, purposes and periods.
 */
const funding = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/funding' }),
  schema: z.object({
    order,
    group: z.enum(FUNDING_GROUPS),
    title: z.string().min(1),
    /** As reported, e.g. "US$2 million a year". null when no amount is public. */
    amount: z.preprocess((v) => (blankToUndefined(v) === undefined ? null : v), z.string().min(1).nullable()),
    purpose: z.string().min(1),
    period: z.string().min(1),
    stage: z.enum(FUNDING_STAGES),
    /** What the cited reporting actually says, in short quotes or close paraphrase. */
    evidence: z.string().min(1),
    /** The document or decision readers should look for next. */
    lookFor: optText,
    sourceIds,
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/cases' }),
  schema: z.object({
    order,
    /** Only people already convicted or acquitted by a court. */
    defendant: z.string().min(1),
    country: z.string().min(1),
    chargeSummary: z.string().min(1),
    category: z.enum(CASE_CATEGORIES),
    /** Court outcome: a conviction, sentence or acquittal. */
    outcome: z.string().min(1),
    sourceIds,
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/faq' }),
  schema: z.object({
    order,
    question: z.string().min(1),
    answer: z.string().min(1),
    sourceIds,
  }),
});

const sources = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/sources' }),
  schema: z.object({
    id: z.coerce.number().int().min(SOURCE_ID_MIN).max(SOURCE_ID_MAX),
    citation: z.string().min(1),
    url: z.url(),
  }),
});

/** Editable homepage wording (hero). Facts in it still cite the source register. */
const hero = defineCollection({
  loader: glob({ pattern: 'home-hero.json', base: './src/content/pages' }),
  schema: z.object({
    eyebrow: z.string().min(1),
    headline: z.string().min(1),
    deck: z.string().min(1),
    deckSourceIds: sourceIds,
    primaryButton: z.string().min(1),
    secondaryButton: z.string().min(1),
    debateCtaLead: z.string().min(1),
    debateCtaText: z.string().min(1),
    statusBill: z.string().min(1),
    statusRecent: z.string().min(1),
    statusNext: z.string().min(1),
    verifiedSourceId: sourceId,
    verifiedSourceLabel: z.string().min(1),
  }),
});

const debatePoint = z.object({ title: z.string().min(1), text: z.string().min(1), sourceIds });

/** Editable wording for the "Court or reconciliation?" debate and reader questions. Name no individuals (rule 3). */
const debate = defineCollection({
  loader: glob({ pattern: 'debate.json', base: './src/content/pages' }),
  schema: z.object({
    kicker: z.string().min(1),
    heading: z.string().min(1),
    intro: z.string().min(1),
    forTag: z.string().min(1),
    forHeading: z.string().min(1),
    forPoints: z.array(debatePoint).min(1),
    againstTag: z.string().min(1),
    againstHeading: z.string().min(1),
    againstPoints: z.array(debatePoint).min(1),
    formHeading: z.string().min(1),
    formIntro: z.string().min(1),
    question1: z.string().min(1),
    stances: z.array(z.object({ value: z.string().regex(/^[a-z0-9-]+$/), label: z.string().min(1) })).min(2),
    question2: z.string().min(1),
    priorities: z.array(z.string().min(1)).min(1),
    question3: z.string().min(1),
    question3Help: z.string().min(1),
    submitLabel: z.string().min(1),
    gapNote: optText,
    whyWeAsk: z.string().min(1),
    whyWeAskSourceIds: sourceIds,
    privacyNote: z.string().min(1),
  }),
});

export const collections = { tracker, provisions, timeline, funding, cases, faq, sources, hero, debate };
