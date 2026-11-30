import type { APIRoute } from 'astro';
import { BRIEFING_DATE_ISO, SITE_URL, SITEMAP_PATHS } from '../data/site';

/** Static sitemap built at deploy time. No dependency needed for five pages. */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(SITE_URL);
  const urls = SITEMAP_PATHS.map(
    (p) => `  <url>\n    <loc>${new URL(p, base).href}</loc>\n    <lastmod>${BRIEFING_DATE_ISO}</lastmod>\n  </url>`,
  ).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
