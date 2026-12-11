"""One page per service. Imported by build.py."""
import catalog as C, detail as DT, components as CP, content as K, importlib
DEEP = {}
for _m in ("deep_a", "deep_b", "deep_c"):
    try: DEEP.update(importlib.import_module(_m).DEEP)
    except ModuleNotFoundError: pass

def deep_html(anchor):
    d = DEEP.get(anchor)
    if not d: return ""
    inv = "".join(f"<li><h3>{e(a)}</h3><p>{e(b)}</p></li>" for a, b in d["involved"])
    mis = "".join(f'<article class="capability"><h3>{e(a)}</h3><p>{e(b)}</p></article>' for a, b in d["mistakes"])
    return ('<section class="section" aria-labelledby="who-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Who it is for</p><h2 id="who-t">When teams look for this</h2></div>'
            f'<div class="prose"><p>{e(d["who"])}</p></div></div></section>'
            f'<section class="section" aria-labelledby="inv-t"><div class="wrap"><div class="section-head"><p class="eyebrow">In practice</p><h2 id="inv-t">What the work involves</h2></div><ol class="process-strip">{inv}</ol></div></section>'
            f'<section class="section" aria-labelledby="mis-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Avoid these</p><h2 id="mis-t">Common mistakes</h2></div><div class="model-grid">{mis}</div></div></section>')

def cases_html(anchor):
    import pages5
    cs = [c for c in pages5.CASES if anchor in c["services"]]
    if not cs: return ""
    cards = "".join(pages5.card(c) for c in cs)
    return f'<section class="section" aria-labelledby="rc-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Case studies</p><h2 id="rc-t">Related case studies</h2></div><ul class="post-list">{cards}</ul></div></section>'

from build import e, page, crumb_html, crumbs_ld, faq_ld, faq_html, cta_html, service_ld

def meta_for(intro):
    m = intro.rstrip(".")
    if len(m) > 150:
        m = m[:150].rsplit(" ", 1)[0].rstrip(",;:") 
    m += "."
    if len(m) + 28 <= 158: m += " Book a free discovery call."
    return m

STEPS = [("Scope it, free", "A short call, then two weeks across your systems if you want them. You get a ranked plan and a fixed price, yours to keep."),
         ("Build in the open", "Something usable every two weeks and a written update every week, in your cloud and under your accounts."),
         ("Hand it over", "Code, documentation and the reasoning behind it, written for whoever inherits it. Keep us on, or do not.")]

SELF = ("development", "consulting", "design", "assessment", "testing", "engineering", "integration", "automation", "optimisation", "modernisation", "systems", "platforms", "apps", "security", "operations", "detection", "pipelines", "migrations", "support")
def title_for(label):
    t = label[0].upper() + label[1:]
    return t if any(w in label.lower() for w in SELF) else t + " Services"

def build_services():
    count = 0
    for slug, hub, hub_label, tag, items in C.CATEGORIES:
        for anchor, label, short in items:
            intro, signs, gets, faq = DT.D[anchor]
            path = f"{hub}{anchor}/"
            sib = "".join(f'<li><a href="{hub}{a}/">{e(l)}<small>{e(d)}</small></a></li>' for a, l, d in items if a != anchor)
            sg = "".join(f"<li>{e(x)}</li>" for x in signs)
            gt = "".join(f'<article class="capability"><h3>{e(x)}</h3></article>' for x in gets)
            st = "".join(f"<li><h3>{e(a)}</h3><p>{e(b)}</p></li>" for a, b in STEPS)
            bc = [("Home", "/"), ("Services", "/services/"), (hub_label, hub), (label, None)]
            main = ('<main id="main"><section class="page-hero"><div class="wrap page-hero-grid"><div>' + crumb_html(bc) +
              f'<p class="eyebrow">{e(hub_label)}</p><h1>{e(label)}</h1><p class="lede">{e(intro)}</p>'
              '<p class="hero-actions"><a class="btn" href="/contact/">Book a discovery call</a> <a class="btn btn-ghost" href="#deliver">How we deliver</a></p>'
              '<ul class="hero-proof"><li>Fixed price for agreed scope</li><li>NDA before the first detailed talk</li><li>You own what we build</li></ul></div></div></section>'
              f'<section class="section" aria-labelledby="sg-t"><div class="wrap"><div class="section-head"><p class="eyebrow">When you need it</p><h2 id="sg-t">Signs this is the right next step</h2></div><ul class="tick-list">{sg}</ul></div></section>'
              f'<section class="section" aria-labelledby="gt-t"><div class="wrap"><div class="section-head"><p class="eyebrow">What you get</p><h2 id="gt-t">What we deliver</h2></div><div class="model-grid">{gt}</div></div></section>'
              + deep_html(anchor) + cases_html(anchor) + CP.stat_bar(CP.CATALOG_STATS) + CP.timeline(STEPS, "How we deliver", "Process") +
              '<section class="section" aria-labelledby="eng-t"><div class="wrap"><div class="section-head" data-reveal><p class="eyebrow">Engagement</p><h2 id="eng-t">Ways to work together</h2></div><div class="model-grid">' + "".join(f'<article class="capability"><h3>{e(a)}</h3><p>{e(b)}</p></article>' for a, b in K.HIRE_MODELS) + '</div></div></section>' +
              CP.tech_section("stk") + CP.mid_cta(f"Need {label.lower()}?", "Describe the problem. We will say honestly whether it is a fit, and what we would do first.") +
              f'<section class="section" aria-labelledby="rel-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Related</p><h2 id="rel-t">More in {e(hub_label.lower())}</h2></div><ul class="svc-links">{sib}</ul>'
              f'<a class="btn btn-ghost btn-small" href="{hub}">All {e(hub_label.lower())}</a></div></section>' +
              faq_html(faq) + CP.lead_form(f"Talk to us about {label.lower()}.") + "\n  ")
            page(path, f"{title_for(label)} | Tessaract Systems", meta_for(intro), main,
                 [crumbs_ld([("Home", "/"), ("Services", "/services/"), (hub_label, hub), (label, path)]), service_ld(label, intro, path), faq_ld(faq)], og_title=label)
            count += 1
    return count
