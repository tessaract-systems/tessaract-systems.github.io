// The opening module every deck shares: who we are, what we do, what we bring.
//
// It lives in one file on purpose. A partner or a buyer who sees two of our
// decks must not find two different team sizes in them, and the only reliable
// way to guarantee that is to have a single place where the number exists.
//
// Change SIZE or YEARS here and every deck changes on the next build.
const SIZE  = '15';
const YEARS = '15+';

// Portraits and the people on them live in sales-assets/team/faces.js, which
// is gitignored. They are deliberately not in this file: this folder is tracked
// and the repo publishes to GitHub Pages, so anything here is downloadable from
// the domain. Without that file the slide renders placeholders rather than
// breaking, so a fresh clone still builds a sendable deck.
let FACES;
try {
  FACES = require('../../sales-assets/team/faces.js');
} catch (e) {
  FACES = [
    ['[Name]', '[Role \u2014 e.g. Data engineering lead]', null],
    ['[Name]', '[Role]', null],
    ['[Name]', '[Role]', null],
    ['[Name]', '[Role]', null],
    ['[Name]', '[Role]', null],
  ];
}

// "These six" has to follow the list, not a number typed once and forgotten.
const COUNT = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight',
               'nine', 'ten'][FACES.length] || String(FACES.length);

// 0. WHERE WE ARE -----------------------------------------------------------
// The legal facts are the ones the website already publishes on /contact/ and
// /about/ (SomaGrit LLC, registered in Dallas, Texas). They sit here once so
// that no deck can state a different entity or address from the site.
// Where the TEAM is comes from the owner, not the site, and the site is silent on it:
// the engineering team is distributed across the globe (Europe and the US among
// them), with the Middle East being expanded into. Do NOT tie the team to the US
// alone -- only the registered office and headquarters are in Dallas.
const LEGAL = {
  brand:   'Tessaract Systems',
  entity:  'SomaGrit LLC',
  form:    'A United States limited liability company',
  reg:     'Dallas, Texas, USA',
  // No street address on purpose: the owner asked for the city only. (The site's /contact/ page
  // still publishes the registered office; that is the site's decision, not the deck's.)
  hq:      'Dallas, Texas, USA',
};
const whereWeAre = (foot, o) => ({
  t:'company', foot,
  title: (o && o.title) || 'Where we are',
  legal: LEGAL,
  presence: (o && o.presence) || [
    ['United States',   'Registered office and headquarters',  'Headquarters',      'us'],
    ['Across the globe','Engineers in Europe, the US and beyond',   'Engineering team',  'team'],
    ['Middle East',     'Expanding into the region',                'Expanding',         'next']],
  note: (o && o.note) ||
    'We work with companies across the US, Canada, the UK, Europe, the Gulf and Australia, with ' +
    'working hours arranged to overlap yours.',
});

// 1. WHO WE ARE -------------------------------------------------------------
const whoWeAre = (foot, o) => ({
  t:'team', foot,
  title: (o && o.title) || 'Who we are',
  sub: (o && o.sub) || SIZE + ' people. These ' + COUNT + ' are the ones you would actually be dealing with.',
  items: FACES,
  note: (o && o.note) ||
    YEARS.replace('+','') + ' years and more of experience each. There is no junior bench we are ' +
    'trying to keep busy, and no account manager sitting between you and the person doing the ' +
    'work. The people on this slide are the people who turn up.',
  notes: (o && o.notes) ||
    'Put faces on the screen before you put capability on it. Thirty seconds per person at ' +
    'most — name, what they actually build, one sentence. The point is not the CVs; it is ' +
    'that a small senior team is a different proposition from a staffing bench, and that they ' +
    'can see exactly who they would be dealing with.',
});

// 2. WHAT WE DO -------------------------------------------------------------
// The whole capability list, not four themes. Column order carries the
// argument on its own: the data foundation on the left, everything built on
// top of it to the right -- which is the sentence in the note line.
// Items are worded exactly as /services/ words them, so a buyer who looks us
// up afterwards finds the same list rather than a second, different one.
const whatWeDo = (foot, o) => ({
  t:'svc', foot,
  title: (o && o.title) || 'What we do',
  cols: (o && o.cols) || [
   { head: 'Data engineering & analytics',
     sub: 'The foundation your reports and your agents both stand on.',
     items: ['Data platforms & lakehouses',
             'Platform migrations',
             'Batch & streaming pipelines',
             'Semantic layers & metric definitions',
             'Business intelligence & self-serve',
             'Forecasting & machine learning'] },
   { head: 'AI engineering & automation',
     sub: 'Built to survive contact with real users, not to demo well.',
     items: ['Agents & multi-agent systems',
             'RAG & enterprise search',
             'Voice & conversational AI',
             'Document intelligence',
             'Process automation',
             'Copilots for your teams'] },
   { head: 'Software, cloud & integration',
     sub: 'The systems around the data, built to the same standard.',
     items: ['Custom applications',
             'APIs & services',
             'ERP builds & extensions',
             'System integration',
             'Cloud architecture',
             'Cost engineering',
             'Reliability & operations'] },
  ],
  note: (o && o.note) ||
    'In one sentence: we fix the data underneath, then build the automation and the agents ' +
    'on top of it \u2014 and you own all of it, running in your own cloud under your own accounts.',
  notes: (o && o.notes) ||
    'Do not read the list. Nineteen items narrated is four minutes nobody wanted; let them ' +
    'read it while you say the sentence at the bottom. The slide is doing two jobs at once: ' +
    'showing that the range is real, and showing the order \u2014 data on the left, the things ' +
    'built on top of it to the right. If someone stops you to ask about one item, that is the ' +
    'conversation you came for, and it is why the whole list is on the screen instead of four themes.',
});

// 3. WHAT WE BRING ----------------------------------------------------------
const whatWeBring = (foot, o) => ({
  t:'stats', foot,
  title: (o && o.title) || 'What we bring to the table',
  items: (o && o.items) || [
   [SIZE,  'people — the whole company, not a practice inside a bigger one'],
   [YEARS, 'years of experience each, not an average pulled up by two founders'],
   ['6+',  'data platforms and clouds we build on natively, with no preferred vendor'],
   ['0',   'licences resold. We are paid to engineer, never to place a product']],
  note: (o && o.note) ||
    'The people who scope your project are the people who build it. There is no account ' +
    'manager between you and the engineering.',
  notes: (o && o.notes) ||
    'Keep this short — it is reassurance, not the argument. Seniority, because they have been ' +
    'burned by juniors learning on their money; fixed scope, because they have been burned by ' +
    'overruns; ownership, because they have been burned by lock-in. One sentence each, then move on.',
});

module.exports = { SIZE, YEARS, FACES, LEGAL, whereWeAre, whoWeAre, whatWeDo, whatWeBring };
