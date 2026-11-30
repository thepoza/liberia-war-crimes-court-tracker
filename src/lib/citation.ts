/**
 * Split a register citation ("Publisher, \"Title,\" Month D, YYYY.") into ledger columns.
 * The full citation text is preserved across publisher + title + date; nothing is invented.
 */
const MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December';
const TRAILING_DATE = new RegExp(`,"?\\s*((?:${MONTHS}) \\d{1,2}, \\d{4})\\.?$`);

export function splitCitation(citation: string) {
  let rest = citation.trim();
  let date: string | undefined;
  const d = rest.match(TRAILING_DATE);
  if (d) {
    date = d[1];
    rest = rest.slice(0, d.index) + (d[0].startsWith(',"') ? '"' : '');
  }
  const q = rest.indexOf(', "');
  const c = rest.indexOf(', ');
  const cut = q !== -1 ? q : c;
  const publisher = cut === -1 ? rest : rest.slice(0, cut);
  let title = cut === -1 ? '' : rest.slice(cut + 2);
  title = title.replace(/^"(.*?),?"\.?$/, '$1').replace(/\.$/, '');
  if (title && !title.startsWith('"')) title = title[0].toUpperCase() + title.slice(1);
  return { publisher, title, date };
}
