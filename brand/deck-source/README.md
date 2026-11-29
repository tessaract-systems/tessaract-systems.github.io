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

## Two things to know

- **The `.pptx` uses Arial**, not Instrument Sans. Arial ships with Office and renders
  predictably on any machine, where a webfont would silently substitute. **The PDF uses the
  real brand font**, so it matches the site. Send the PDF; hand over the `.pptx` only when
  someone needs to edit it.
- **Only public deck content belongs in this folder.** It is tracked, and this repo publishes
  to GitHub Pages, so anything here is downloadable from the domain.
