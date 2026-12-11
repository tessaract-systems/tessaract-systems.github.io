"""Case studies: index plus one page each. Illustrative engagements, labelled as such. Imported by build.py."""
import importlib
import catalog as C, components as CP
from build import e, page, crumb_html, crumbs_ld, j, SITE

def load():
    out = []
    for m in ("cases_a", "cases_b", "cases_c", "cases_d"):
        try: out += importlib.import_module(m).CASES
        except ModuleNotFoundError: pass
    order = [i[0] for i in C.INDUSTRIES]
    return sorted(out, key=lambda c: (order.index(c["industry"]), c["slug"]))

CASES = load()
IND = {s: n for s, n, l, b in C.INDUSTRIES}
SVC = {a: (hub, l) for _, hub, _, _, items in C.CATEGORIES for a, l, d in items}
NOTE = ("Illustrative engagement. The client is described generically and no figures are quoted. "
        "It shows how we would approach this problem, not a named client's results.")

def for_industry(slug):
    return [c for c in CASES if c["industry"] == slug]

def card(c):
    return (f'<li><a class="post-card" href="/case-studies/{c["slug"]}/"><time>{e(IND[c["industry"]])}</time><b>{e(c["title"])}</b>'
            f'<span>{e(c["summary"])}</span></a></li>')

def build_cases():
    if not CASES: return 0
    groups = ""
    for slug, name, line, _ in C.INDUSTRIES:
        cs = for_industry(slug)
        if cs:
            groups += (f'<section class="section" id="{slug}" aria-labelledby="{slug}-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Industry</p>'
                       f'<h2 id="{slug}-t">{e(name)}</h2></div><ul class="post-list">{"".join(card(c) for c in cs)}</ul></div></section>')
    main = ('<main id="main"><section class="page-hero"><div class="wrap page-hero-grid"><div>' + crumb_html([("Home", "/"), ("Case studies", None)]) +
            '<p class="eyebrow">Case studies</p><h1>How we approach real problems, industry by industry.</h1>'
            '<p class="lede">Every client is under NDA, so these are illustrative engagements: the problem, the design and the handover, without a client name or invented numbers.</p></div></div></section>'
            + groups + CP.mid_cta("Have a problem like one of these?", "Describe it. We will say honestly whether it is a fit, and what we would do first.") + "\n  ")
    page("/case-studies/", "Case Studies by Industry | Tessaract Systems",
         "Illustrative data, AI and software engagements across fintech, retail, logistics, manufacturing, energy, real estate, education and travel.",
         main, [crumbs_ld([("Home", "/"), ("Case studies", "/case-studies/")])])
    for c in CASES:
        path = f'/case-studies/{c["slug"]}/'
        ind = IND[c["industry"]]
        ch = "".join(f"<p>{e(x)}</p>" for x in c["challenge"])
        arch = "".join(f"<li>{e(x)}</li>" for x in c["architecture"])
        stack = "".join(f"<li>{e(x)}</li>" for x in c["stack"])
        hand = "".join(f"<li>{e(x)}</li>" for x in c["handover"])
        svcs = " &middot; ".join(f'<a href="{SVC[a][0]}{a}/">{e(SVC[a][1])}</a>' for a in c["services"] if a in SVC)
        outs = ('<section class="section" aria-labelledby="out-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Outcomes</p><h2 id="out-t">What the client could do afterwards</h2></div><ul class="tick-list">' + "".join(f"<li>{e(o)}</li>" for o in c["outcomes"]) + '</ul></div></section>')
        main = ('<main id="main"><section class="page-hero"><div class="wrap page-hero-grid"><div>' +
                crumb_html([("Home", "/"), ("Case studies", "/case-studies/"), (c["title"], None)]) +
                f'<p class="eyebrow">{e(ind)} &middot; {e(c["tag"])}</p><h1>{e(c["title"])}</h1><p class="lede">{e(c["context"])} {e(c["summary"])}</p>'
                f'<p class="case-note">{e(NOTE)}</p></div></div></section>'
                f'<section class="section" aria-labelledby="ch-t"><div class="wrap case-grid"><div><div class="section-head"><p class="eyebrow">The challenge</p><h2 id="ch-t">What was in the way</h2></div><div class="prose">{ch}</div></div>'
                f'<aside class="case-facts"><h3>At a glance</h3><dl><dt>Industry</dt><dd>{e(ind)}</dd><dt>Services</dt><dd>{svcs}</dd></dl><h3>Technology</h3><ul class="chips">{stack}</ul></aside></div></section>'
                + CP.timeline(c["approach"], "The approach", "Approach") +
                f'<section class="section" aria-labelledby="ar-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Design</p><h2 id="ar-t">The architecture</h2></div><ul class="tick-list">{arch}</ul></div></section>'
                + outs +
                f'<section class="section" aria-labelledby="hd-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Handover</p><h2 id="hd-t">What the client owns at the end</h2></div><ul class="tick-list">{hand}</ul></div></section>'
                + CP.mid_cta("Have a similar problem?", "Tell us what is in the way. We reply within one working day, NDA before anything detailed.") + CP.lead_form("Talk to us about this.") + "\n  ")
        art = {"@context": "https://schema.org", "@type": "Article", "headline": c["title"], "description": c["summary"], "mainEntityOfPage": SITE + path,
               "author": {"@type": "Organization", "name": "Tessaract Systems", "url": SITE + "/"},
               "publisher": {"@type": "Organization", "name": "Tessaract Systems"}}
        page(path, f'{c["title"][:52].rsplit(" ", 1)[0] if len(c["title"]) > 52 else c["title"]} | Tessaract', c["summary"], main,
             [crumbs_ld([("Home", "/"), ("Case studies", "/case-studies/"), (c["title"], path)]), j(art)], og_title=c["title"])
    return len(CASES)
