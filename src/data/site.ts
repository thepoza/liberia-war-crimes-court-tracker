/** Single source of truth for the briefing date shown on every page. */
export const BRIEFING_DATE = 'November 29, 2026';
export const BRIEFING_DATE_ISO = '2026-11-29';

/**
 * Formspree endpoint for the milestone sign-up form.
 * Override per environment with PUBLIC_SIGNUP_ENDPOINT if the form ever moves.
 */
export const SIGNUP_ENDPOINT = 'https://formspree.io/f/mnjlwwnw';

/** Site identity. */
export const SITE_NAME = 'Liberia Decoded';
export const PUBLISHER = 'Poza Digital';
export const COURT_STATUS_LABEL = 'Not yet law';

/** Presumption-of-innocence and TRC fairness notice (CLAUDE.md rule 3). */
export const FAIRNESS_NOTICE = {
  title: 'Presumption of innocence and TRC fairness',
  body: 'Being named in the TRC report, in the press or on social media is not a conviction. The TRC made recommendations; it was not a court. Anyone charged is presumed innocent until a court decides, with full due-process and fair-trial protections.',
  scope: 'This tracker lists only people already convicted or acquitted by a court.',
} as const;

/** Legal disclaimer shown in the footer of every page (CLAUDE.md rule 2). */
export const LEGAL_NOTICE =
  'Not legal advice. This tracker is compiled from public reporting and explains proposed legislation. It is not a legal opinion.';
