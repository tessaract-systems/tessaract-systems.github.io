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

## One-pagers

A single Letter page, same palette and motif, for sending on its own:

    NODE_PATH=./node_modules node page.js ../../sales-assets/onepager-ecom.js
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
      --no-pdf-header-footer --print-to-pdf=out.pdf \
      --virtual-time-budget=12000 "file://$PWD/Tessaract-Ecommerce-Product-Data.html"

**The renderer does not paginate — it clips.** A spec with too much in it loses
its footer silently. Before trusting one, run the fit check:

    NODE_PATH=./node_modules FITCHECK=1 node page.js <spec>

That lets the page grow and draws a line where 11in ends, so a screenshot
shows immediately whether the content clears the page or is being cut off.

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
