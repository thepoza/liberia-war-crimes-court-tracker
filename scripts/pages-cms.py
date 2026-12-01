import json, glob, re, sys, yaml
root = sys.argv[1]
src = []
for f in sorted(glob.glob(f'{root}/src/content/sources/*.json')):
    d = json.load(open(f)); pub = re.split(r', "|, ', d['citation'])[0]
    m = re.search(r'((January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4})\.$', d['citation'])
    src.append({'value': d['id'], 'label': f"{d['id']} · {pub}" + (f", {m.group(1)}" if m else '')})

def S(name, label, typ='string', req=True, **kw):
    f = {'name': name, 'label': label, 'type': typ}
    if req: f['required'] = True
    f.update(kw); return f
def T(name, label, req=True, **kw): return S(name, label, 'text', req, **kw)
def sids(name='sourceIds', label='Sources'):
    return {'name': name, 'label': label, 'type': 'select', 'required': True,
            'description': 'Pick every numbered source (1–17) that backs this item. At least one is required.',
            'options': {'multiple': True, 'min': 1, 'values': src}}
def sel(name, label, values, **kw):
    return {'name': name, 'label': label, 'type': 'select', 'required': True, 'options': {'values': values}, **kw}
def objlist(name, label, fields, summary=None, mn=1, **kw):
    lst = {'min': mn}
    if summary: lst['collapsible'] = {'collapsed': True, 'summary': summary}
    return {'name': name, 'label': label, 'type': 'object', 'list': lst, 'fields': fields, **kw}
def N(name, label): return S(name, label, 'number')
STATUS = [{'value': 'done', 'label': 'Done'}, {'value': 'current', 'label': 'Latest step (only one)'},
          {'value': 'pending', 'label': 'Pending'}, {'value': 'unfunded', 'label': 'Not in budget'}, {'value': 'target', 'label': 'Target'}]
def coll(name, label, path, fields, view, desc=None, **kw):
    c = {'name': name, 'label': label, 'type': 'collection', 'path': path, 'format': 'json',
         'view': {'fields': view, 'primary': view[0], 'default': {'sort': 'order', 'order': 'asc'}}, 'fields': fields}
    if desc: c['description'] = desc
    c.update(kw); return c
point = [S('title', 'Title'), T('text', 'Text', description='Sourced claims only. Name no individuals.'), sids()]

content = [
  {'name': 'home-hero', 'label': 'Homepage · Hero wording', 'type': 'file', 'path': 'src/content/pages/home-hero.json', 'fields': [
    S('eyebrow', 'Small label above the title'),
    S('headline', 'Main title', description='Shown in capitals on the site.'),
    T('deck', 'Intro paragraph', description='Describe the court as proposed. It is not law yet.'),
    sids('deckSourceIds', 'Sources for the intro paragraph'),
    S('primaryButton', 'Red button text'), S('secondaryButton', 'Outline button text'),
    S('debateCtaLead', 'Debate button: bold part'), S('debateCtaText', 'Debate button: rest of text'),
    T('statusBill', 'Status panel: The bill'),
    T('statusRecent', 'Status panel: Most recently', description='Its source numbers come from the step marked Latest step in the tracker.'),
    T('statusNext', 'Status panel: What comes next'),
    sel('verifiedSourceId', 'Status panel: source link', src),
    S('verifiedSourceLabel', 'Status panel: source link text')]},
  {'name': 'debate', 'label': 'Homepage · Debate section', 'type': 'file', 'path': 'src/content/pages/debate.json', 'fields': [
    S('kicker', 'Small label'), S('heading', 'Heading'), T('intro', 'Intro'),
    S('forTag', 'Left column tag'), S('forHeading', 'Left column heading'),
    objlist('forPoints', 'Points made for a court', point, '{index}. {title}'),
    S('againstTag', 'Right column tag'), S('againstHeading', 'Right column heading'),
    objlist('againstPoints', 'Doubts and alternatives raised', point, '{index}. {title}'),
    T('gapNote', '"A gap in the record" note (leave blank to hide)', req=False),
    S('formHeading', 'Form heading'), T('formIntro', 'Form intro'),
    S('question1', 'Question 1'),
    objlist('stances', 'Question 1 answers', [
        S('value', 'Short code shown in your form inbox (lowercase-with-dashes)', pattern='^[a-z0-9-]+$'),
        S('label', 'Answer text')], mn=2),
    S('question2', 'Question 2'),
    {'name': 'priorities', 'label': 'Question 2 choices', 'type': 'string', 'list': {'min': 1}},
    S('question3', 'Question 3'), S('question3Help', 'Question 3 help text'),
    S('submitLabel', 'Send button text'),
    T('whyWeAsk', '"Why we ask" text'), sids('whyWeAskSourceIds', 'Sources for "Why we ask"'),
    T('privacyNote', 'Privacy note')]},
  {'name': 'tracker', 'label': 'Tracker: status, steps, delays and signals', 'type': 'file', 'path': 'src/content/tracker/status.json', 'fields': [
    S('lastUpdated', 'Last updated', 'date', options={'format': 'yyyy-MM-dd'}),
    S('asOfDate', 'Briefing date in words (e.g. November 29, 2026)'),
    {'name': 'courtStatus', 'label': 'Court status', 'type': 'select', 'required': True, 'readonly': True,
     'description': 'Locked. The court is not law until it is passed, signed and funded.', 'options': {'values': ['Not yet law']}},
    S('headline', 'Headline'), T('subheadline', 'Summary'), sids(),
    objlist('kpis', 'Key figures', [S('value', 'Figure'), S('label', 'Label'), T('note', 'Note'), sids()], '{value} {label}'),
    objlist('pipeline', "The bill's progress (10 steps)", [
        N('order', 'Step number'), S('label', 'Step name'), S('dateLabel', 'Date shown'),
        sel('status', 'Status', STATUS), T('note', 'Note (optional)', req=False), sids()],
        '{order}. {label}',
        description='Keep steps numbered 1, 2, 3 and so on, and mark only one step as Latest step. The look of this section is fixed; only words and statuses change.'),
    objlist('delayReasons', 'Why it has taken so long', [
        S('title', 'Tag'),
        S('takeaway', 'One-line summary (60 characters max)', pattern={'regex': '^.{1,60}$', 'message': 'Keep it to 60 characters.'}),
        T('detail', 'Detail'), sids()], '{title}: {takeaway}'),
    objlist('remainingSteps', 'What still has to happen', [S('step', 'Step'), sids()], '{step}'),
    objlist('signals', 'Signals to watch', [S('title', 'Title'), T('detail', 'Detail'), sids()], '{title}')]},
  coll('timeline', 'Timeline events', 'src/content/timeline', [
    N('order', 'Order on the timeline'), S('dateLabel', 'Date shown (e.g. Nov 2026)'),
    S('isoDate', 'Exact date', 'date', options={'format': 'yyyy-MM-dd'}),
    sel('phase', 'Phase', [{'value': 'history', 'label': 'History & TRC'}, {'value': '2024-2026', 'label': '2024–2026 Push'}, {'value': 'upcoming', 'label': 'Upcoming Milestones'}]),
    S('title', 'Title'), T('detail', 'Summary'), T('context', 'Background shown when expanded (optional)', req=False),
    sel('status', 'Status', STATUS), sids()], ['title', 'dateLabel', 'status']),
  coll('cases', 'Court cases abroad', 'src/content/cases', [
    N('order', 'Order'), S('defendant', 'Name (convicted or acquitted only)'), S('country', 'Country of the court'),
    S('chargeSummary', 'Charge'),
    sel('category', 'Type of case', [{'value': 'war-crimes-atrocity', 'label': 'War Crimes & Atrocity'}, {'value': 'immigration-perjury', 'label': 'Immigration & Perjury'}]),
    T('outcome', 'Court outcome or sentence', description='Include the word "acquitted" for an acquittal.'), sids()],
    ['defendant', 'country', 'outcome'], desc='Only people a court has convicted or acquitted. Never add suspects or people named by the TRC.'),
  coll('provisions', 'Bill provisions', 'src/content/provisions', [
    N('order', 'Order'), S('topic', 'Topic'), T('inBill', 'What the bill says'),
    sel('status', 'Status', [{'value': 'Set', 'label': 'Set (no public objection)'}, {'value': 'Disputed', 'label': 'Disputed (rights groups asked for a change)'}, {'value': 'Open', 'label': 'Open (not yet settled)'}]),
    T('debateNote', 'What advocates want (optional, kept separate from the bill)', req=False), sids()], ['topic', 'status']),
  coll('funding', 'Funding ledger', 'src/content/funding', [
    N('order', 'Order'),
    sel('group', 'Question', [{'value': 'cost', 'label': '1. What could the court cost?'}, {'value': 'funded', 'label': '2. What has already been funded?'}, {'value': 'payer', 'label': '3. Who could pay?'}]),
    S('title', 'Title'), S('amount', 'Amount as reported (leave blank if none is public)', req=False),
    T('purpose', 'Purpose'), S('period', 'Period'),
    sel('stage', 'Stage', [{'value': k, 'label': v} for k, v in [('unknown', 'No estimate found'), ('none', 'Nothing allocated'), ('possible', 'Possible source'), ('proposal', 'Proposal'), ('pledge', 'Pledge, not paid'), ('commitment', 'Commitment'), ('payment', 'Payment')]]),
    T('evidence', 'What the source says'), T('lookFor', 'What to look for next (optional)', req=False), sids()],
    ['title', 'group', 'stage'], desc='Each row is one amount for one purpose and period. The site never adds rows together.'),
  coll('faq', 'FAQ', 'src/content/faq', [N('order', 'Order'), S('question', 'Question'), T('answer', 'Answer'), sids()], ['question']),
  {'name': 'sources', 'label': 'Sources (1–17)', 'type': 'collection', 'path': 'src/content/sources', 'format': 'json',
   'description': 'The register is fixed at 17 numbered sources. You can correct a citation or link, but not add or delete sources.',
   'operations': {'create': False, 'rename': False, 'delete': False},
   'view': {'fields': ['id', 'citation'], 'primary': 'citation', 'default': {'sort': 'id', 'order': 'asc'}},
   'fields': [S('id', 'Number', 'number', readonly=True), T('citation', 'Citation'),
              S('url', 'Link', pattern={'regex': '^https://', 'message': 'Use a full https:// link.'})]},
]
head = """# Pages CMS configuration. Sign in at https://app.pagescms.org with GitHub.
# Every save is a commit to main, and Cloudflare rebuilds the site in about 90 seconds.
# The build checks each edit against src/content.config.ts. If a save breaks a rule
# (for example a source number outside 1-17), the live site keeps its last good version.
# Regenerate this file with scripts/pages-cms.py after adding or renaming sources.

"""
class D(yaml.SafeDumper):
    def ignore_aliases(self, data): return True
out = head + yaml.dump({'settings': {'content': {'merge': True}}, 'content': content}, Dumper=D, sort_keys=False, allow_unicode=True, width=120)
open(f'{root}/.pages.yml', 'w').write(out)
print(len(out.splitlines()), 'lines')
