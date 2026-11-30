import { getCollection } from 'astro:content';
import { BRIEFING_DATE_ISO, PUBLISHER, SITE_NAME, SITE_URL } from '../data/site';

/** schema.org Dataset for a tracker collection page, citing the register entries it relies on. */
export async function datasetFor(opts: {
  path: string;
  name: string;
  description: string;
  keywords: string[];
  sourceIds: number[];
  temporalCoverage: string;
}) {
  const ids = new Set(opts.sourceIds);
  const sources = (await getCollection('sources')).filter((s) => ids.has(s.data.id)).sort((a, b) => a.data.id - b.data.id);
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: opts.name,
    description: opts.description,
    url: new URL(opts.path, SITE_URL).href,
    keywords: opts.keywords,
    inLanguage: 'en',
    isAccessibleForFree: true,
    dateModified: BRIEFING_DATE_ISO,
    temporalCoverage: opts.temporalCoverage,
    spatialCoverage: { '@type': 'Place', name: 'Liberia' },
    creator: { '@type': 'Organization', name: PUBLISHER },
    publisher: { '@type': 'Organization', name: PUBLISHER },
    includedInDataCatalog: { '@type': 'DataCatalog', name: `${SITE_NAME} Court Tracker`, url: new URL('/', SITE_URL).href },
    citation: sources.map((s) => s.data.citation),
    isBasedOn: sources.map((s) => s.data.url),
  };
}
