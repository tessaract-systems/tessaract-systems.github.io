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
const whatWeDo = (foot, o) => ({
  t:'cards', foot, cols:2,
  title: (o && o.title) || 'What we do',
  items: [
   ['We fix the data underneath first',
    'Most of what gets sold as an AI problem is a data problem wearing a costume. Scattered systems, four definitions of the same metric, records nobody trusts. We start there, because starting anywhere else is how these projects stall.'],
   ['Then we automate the desk work',
    'Purchase orders, quotes, shipping documents, support tickets. The repetitive reading-and-typing that eats a team’s morning and that nobody has ever measured.'],
   ['Then the agents on top',
    'Assistants that answer from real stock, real prices and real policies — and say plainly when they cannot. An assistant built on bad data is a liability, so we do it in this order or not at all.'],
   ['And you own all of it',
    'Code, models and pipelines, running in your own cloud under your own accounts. No licence to renew and no way for us to hold you hostage later.']],
  note: (o && o.note) || 'In one sentence: we fix the data underneath, then build the automation and the agents on top of it.',
  notes: (o && o.notes) ||
    'They have to be able to repeat this in a single breath, so finish on the note line and ' +
    'make them say it back. Resist going deeper on any card — depth here is what makes ' +
    'someone decide they do not understand us well enough to pass us on.',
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

module.exports = { SIZE, YEARS, FACES, whoWeAre, whatWeDo, whatWeBring };
