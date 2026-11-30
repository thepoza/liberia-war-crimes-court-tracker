/**
 * Status vocabularies shared by the content schemas and the UI.
 * Every status is rendered with its text label (CLAUDE.md rule 5).
 */

/** Pipeline and timeline states. */
export const PIPELINE_STATUSES = ['done', 'current', 'pending', 'unfunded', 'target'] as const;
export type PipelineStatus = (typeof PIPELINE_STATUSES)[number];

export const STATUS_LABELS = {
  done: 'Done',
  current: 'Latest step',
  pending: 'Pending',
  unfunded: 'Not in budget',
  target: 'Target',
} as const satisfies Record<PipelineStatus, string>;

/** Bill provision states. */
export const PROVISION_STATUSES = ['Set', 'Disputed', 'Open'] as const;
export type ProvisionStatus = (typeof PROVISION_STATUSES)[number];

export const PROVISION_STATUS_HELP = {
  Set: 'No public objection reported',
  Disputed: 'Rights groups asked for a change',
  Open: 'Details not yet settled or published',
} as const satisfies Record<ProvisionStatus, string>;

/** The only court status allowed until the law is passed, signed and funded (CLAUDE.md rule 1). */
export const COURT_STATUSES = ['Not yet law'] as const;

export const TIMELINE_PHASES = ['history', '2024-2026', 'upcoming'] as const;
export type TimelinePhase = (typeof TIMELINE_PHASES)[number];

export const PHASE_LABELS = {
  history: 'History & TRC',
  '2024-2026': '2024–2026 Push',
  upcoming: 'Upcoming Milestones',
} as const satisfies Record<TimelinePhase, string>;

export const CASE_CATEGORIES = ['war-crimes-atrocity', 'immigration-perjury'] as const;
export type CaseCategory = (typeof CASE_CATEGORIES)[number];

export const CASE_CATEGORY_LABELS = {
  'war-crimes-atrocity': 'War Crimes & Atrocity',
  'immigration-perjury': 'Immigration & Perjury',
} as const satisfies Record<CaseCategory, string>;
