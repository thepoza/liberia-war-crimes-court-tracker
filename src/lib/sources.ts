/**
 * Splits a register citation such as
 *   Human Rights Watch, "Title," August 24, 2026.
 * into publisher / title / date for the citation popovers.
 * Citations that don't follow the pattern fall back to the full text as the title.
 */
export interface CitationParts {
  publisher: string;
  title: string;
  date: string;
}

export function splitCitation(citation: string): CitationParts {
  const m = citation.match(/^(.*?),\s*"(.+?),?"\s*(.*?)\.?$/);
  if (!m) return { publisher: '', title: citation.replace(/\.$/, ''), date: '' };
  return { publisher: m[1].trim(), title: m[2].trim().replace(/\.$/, ''), date: m[3].replace(/^\(|\)$/g, '').trim() };
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
