# Deck source

Generates the Tessaract sales decks as `.pptx` (editable) and `.pdf` (sendable) from one
content file per deck. Kept in the repo because the previous generation of build scripts was
lost to a cleared scratchpad and had to be reverse-engineered from the artwork.

## Build

    cd brand/deck-source
    npm install pptxgenjs                                  # once
    NODE_PATH=./node_modules node run.js content-s1.js     # -> .pptx
    NODE_PATH=./node_modules node pdf.js content-s1.js     # -> .html

Then print the HTML to PDF:

    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
      --no-pdf-header-footer --print-to-pdf=out.pdf \
      --virtual-time-budget=12000 "file://$PWD/Tessaract-Order-Desk.html"

`qa.js <content> <dir>` splits a deck into one HTML file per slide, so Chrome
`--screenshot --window-size=1280,720` can render each one for visual checking.

## Files

| File | What it is |
|---|---|
| `brand.js` | Palette lifted from `css/styles.css`, logo and mark loading, the diamond motif |
| `build.js` | `.pptx` renderers, one per slide type |
| `html.js` | The same slide types as print-ready HTML, for the PDF |
| `content-s1..s4.js` | One file per deck: slide data plus speaker notes |
| `intro.js` | The opening three slides every deck shares: who we are, what we do, what we bring |
| | `whatWeDo` words every capability exactly as `/services/` words it, so a buyer who looks us up finds one list, not two |
| `onepager.js` / `page.js` | One-pager renderer: a single Letter page, HTML then Chrome to PDF |

## Web decks (the default from now on)

Decks are built as **HTML**, not `.pptx`. It is more flexible (real motion, an overview grid,
keyboard and touch navigation, the actual brand font) and it prints to PDF from the same file.
`run.js` / `pdf.js` still exist for the older decks and for anyone who needs an editable
PowerPoint, but new decks should go through `web.js`.

    cd brand/deck-source
    NODE_PATH=./node_modules node web.js ../../sales-assets/private/deck-source/content-partner.js --out ../../sales-assets/private/decks

That writes one self-contained `.html` (about 1 MB): fonts, the mark and any photos are embedded,
so it opens offline and survives email. To make the PDF, print that file:

    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
      --no-pdf-header-footer --print-to-pdf=out.pdf --virtual-time-budget=15000 "file://$PWD/deck.html"

**Check the PDF the way a phone will draw it.** Chrome forgives things that Apple's PDF engine (iOS Files,
Preview, Mail) does not: a blurred `box-shadow` becomes a solid grey slab and a masked gradient comes out
jagged. `sips -s format png deck.pdf --out page.png` renders page 1 with that same engine; to look at a
later page, print a copy of the HTML with every other slide set to `display:none` under `@media print`.
The print stylesheet already drops the two effects that broke; do not add blur or mask effects to slides
without checking them this way.

It takes the same content files as the `.pptx` pipeline. Slide types: `title`, `team`, `svc`,
`stats`, `statement`, `quote`, `steps`, `cards`, `ladder`, `compare`, `rail`, `close`. Deck-level
`chapters: [...]` plus a `ch: n` on a slide drives the progress tracker top-right.
`statement` takes `points: [...]` for a numbered list; `steps` takes `layout: 'h'` for a
horizontal timeline.

Keys: arrows / space to move, **G** overview, **F** full screen, Home / End. The URL hash follows
the slide, so `#7` deep-links.

**Speaker notes are not in the file.** They are internal coaching, and anything in an HTML file is
readable with view-source, so the build omits them. `--notes` adds a presenter copy (press **N**);
never send that one.

| File | What it is |
|---|---|
| `web.js` | The builder: slide templates, asset embedding |
| `web.css` | Design tokens, slide system, motion, print stylesheet |
| `web.client.js` | Navigation, overview, count-up numbers |
| `fonts/InstrumentSans-latin.woff2` | The brand font, embedded into every deck (SIL OFL) |

Team photos are shown in one monochrome treatment so six photos taken in six places read as a
set; set `--photo-filter: none` in `web.css` for colour. Per-person framing lives in
`sales-assets/team/faces.js` (`{pos, zoom}`), not here.

## One-pagers

A single US Letter page per industry: header with the buyer's problem as the headline, three
pains in their words, what we build, a "who asks what" strip, **one** call to action, what you can
check, and a "probably not for you if" line. The layout comes from research, recorded with its
sources and evidence grades in `sales-assets/one-pager-research.md`; read that before changing the
structure. In short: one audience, one message, one action; written to be forwarded to the people
a champion has to convince; body text no smaller than about 9pt because they get opened on phones.

    cd brand/deck-source
    NODE_PATH=./node_modules node page.js ../../sales-assets/onepager-freight.js \
      --out ../../sales-assets/one-pagers --preview /tmp/preview

That builds the HTML, has Chrome **measure** the room left on the page, prints the PDF, and
refuses to ship it if the content is clipped, runs to two pages, is not US Letter, or embeds a
local file path. The flex layout clips silently, so the measurement is what catches overflow; do
not trust a page count alone. Anything under about 0.1in of room left is fragile.

`--preview DIR` also writes a PNG of each PDF drawn by macOS's own PDF engine, the one iOS Files,
Preview and Mail use. Check that, not just Chrome: it paints a blurred shadow as a grey slab and a
masked gradient as stitching, so the one-pager uses only vector shapes and flat fills.

A spec with `bands` instead of `pains`/`build`/`asks` renders the **partner card** layout: one row per
industry (who, what they say, the one question, who to skip), then a single call to action. It is for
someone deciding who to introduce, not what to buy. See `sales-assets/onepager-partner.js`, and read
its header comment for what is deliberately left out of anything a partner sees.

Spec shape (see any `sales-assets/onepager-*.js`): `eyebrow`, `headline`, `promise`,
`pains:{head,items}`, `build:{head,panels}`, `asks:{head,items}`, `side:[cta + blocks]`, `foot`,
and an optional `stamp` for anything that must not be sent. **Public specs hold only what is
already on the website**; the dental spec is private and stamped.

## The shared opening

Every deck opens with the same three slides, built by `intro.js`:
**who we are** (the leadership faces), **what we do** (all nineteen
capabilities in three columns, each carrying the mark's diamond), **what we
bring** (four figures). They live in one file so that two decks can never
disagree about the team size — change `SIZE` or `YEARS` there and every deck
changes on the next build.

**Who appears on the faces slide is not in this folder.** Names, roles and
photo paths live in `sales-assets/team/faces.js`, which is gitignored, because
this folder is tracked and the repo publishes to GitHub Pages — anything here
is downloadable from the domain. `intro.js` requires that file if it exists and
falls back to `[Name]`/`[Role]` placeholders if it does not, so a fresh clone
still builds a sendable deck. The slide sizes itself to the number of entries;
past five it switches to a tighter frame and smaller type.

A photo path that points at no file renders a "photo to come" placeholder
rather than breaking the slide. **Rename a photo without editing `faces.js` and
that person silently becomes a placeholder** — rebuild and look.

## Two things to know

- **The `.pptx` uses Arial**, not Instrument Sans. Arial ships with Office and renders
  predictably on any machine, where a webfont would silently substitute. **The PDF uses the
  real brand font**, so it matches the site. Send the PDF; hand over the `.pptx` only when
  someone needs to edit it.
- **Only public deck content belongs in this folder.** It is tracked, and this repo publishes
  to GitHub Pages, so anything here is downloadable from the domain.
