#!/usr/bin/env python3
"""Rebuild the redesigned parts of the site. Idempotent: run it as often as you like.

    python3 site-build/build.py

Reads catalog.py and content.py. Touches: css/styles.css (appends once), js/main.js (appends once),
nav and footer on every page, the homepage (marker blocks), the generated hubs / industries / hire
pages, sitemap.xml, and the ?v= cache-busting hashes.
"""
import re, hashlib, html as H, pathlib, datetime, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import catalog as C, content as K

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://tessaractsystems.com"
TODAY = datetime.date.today().isoformat()
e = lambda t: H.escape(str(t), quote=True)

def rd(p): return (ROOT / p).read_text()
def wr(p, s):
    f = ROOT / p; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(s)

def all_pages():
    return sorted(p for p in ROOT.glob("**/index.html")
                  if not any(x in p.parts for x in ("sales-assets", "node_modules", "Examples & R&D", "gtm", "site-build", "brand")))

# ---------------------------------------------------------------- assets
def patch_assets():
    css = rd("css/styles.css"); mark = "Site redesign: mega-menu"
    if mark not in css: wr("css/styles.css", css.rstrip("\n") + "\n" + rd("site-build/extra.css"))
    else:  # refresh in place so edits to extra.css take effect
        head = css[:css.index("\n/* ==========================================================================\n   " + mark)]
        wr("css/styles.css", head.rstrip("\n") + "\n" + rd("site-build/extra.css"))
    js = rd("js/main.js"); m2 = "Mega-menu and service tabs (site redesign)"
    if m2 in js: js = js[:js.index("\n/* ---------------------------------------------------------------------\n   " + m2)]
    wr("js/main.js", js.rstrip("\n") + "\n" + rd("site-build/extra.js"))

# ---------------------------------------------------------------- nav + footer
NAV_MAIN = [("/solutions/", "Solutions"), ("/industries/", "Industries"), ("/hire/", "Hire a team"),
            ("/work/", "Work"), ("/pricing/", "Pricing"), ("/about/", "About")]

def nav_html(path):
    def cur(p): return ' aria-current="page"' if path == p or (p != "/" and path.startswith(p) and p not in ("/services/",)) else ""
    cols = []
    for slug, hub, label, tag, items in C.CATEGORIES:
        lis = "".join(f'<li><a href="{hub}#{a}">{e(l)}</a></li>' for a, l, _ in items[:6])
        cols.append(f'<div><h3><a href="{hub}">{e(label)}</a></h3><ul>{lis}</ul></div>')
    cols.append('<div class="mega-feature"><b>Not sure where to start?</b><p>A free two-week assessment ends in a ranked plan and an honest estimate. Yours to keep.</p>'
                '<a class="btn btn-small" href="/pricing/#assessment">Free assessment</a></div>')
    svc_cur = ' aria-current="page"' if path.startswith("/services/") else ""
    out = ['<nav id="site-nav" class="site-nav" aria-label="Main">',
           f'<div class="nav-item has-mega"><a href="/services/"{svc_cur}>Services</a>'
           '<button class="nav-caret" type="button" aria-expanded="false" aria-controls="mega-services" aria-label="Show all services"></button>'
           f'<div class="mega" id="mega-services"><div class="wrap mega-grid">{"".join(cols)}</div></div></div>']
    for p, l in NAV_MAIN: out.append(f'<a href="{p}"{cur(p)}>{l}</a>')
    out.append('<a class="btn btn-small" href="/contact/">Book a call</a></nav>')
    return "\n        ".join(out)

def footer_html():
    cats = "".join(f'<li><a href="{hub}">{e(label)}</a></li>' for _, hub, label, _, _ in C.CATEGORIES)
    inds = "".join(f'<li><a href="/industries/#{s}">{e(n)}</a></li>' for s, n, _, _ in C.INDUSTRIES)
    roles = "".join(f'<li><a href="/hire/{s}/">{e(n)}</a></li>' for s, n, _ in C.ROLES[:6])
    return f'''<footer class="site-footer">
    <div class="wrap footer-inner">
      <div class="footer-brand">
        <img class="footer-logo" src="/brand/tessaract-logo.svg" alt="Tessaract Systems" width="2000" height="993" loading="lazy" decoding="async">
        <p>Data platforms, AI agents and software, built end to end by one senior team.</p>
      </div>
      <nav class="footer-cols" aria-label="Footer">
        <div><h2>Services</h2><ul>{cats}<li><a href="/solutions/">Solutions</a></li></ul></div>
        <div><h2>Industries</h2><ul>{inds}</ul></div>
        <div><h2>Hire a team</h2><ul>{roles}<li><a href="/hire/">All roles</a></li></ul></div>
        <div><h2>Company</h2><ul><li><a href="/work/">Work</a></li><li><a href="/about/">About</a></li><li><a href="/pricing/">Pricing</a></li>
          <li><a href="/contact/">Book a call</a></li><li><a href="mailto:info@tessaractsystems.com">info@tessaractsystems.com</a></li></ul></div>
      </nav>
    </div>
    <div class="wrap footer-base">
      <p class="footer-legal">&copy; <span id="year">2026</span> Tessaract Systems &middot; SomaGrit&nbsp;LLC &middot; Dallas, TX, USA</p>
    </div>
  </footer>'''

def patch_chrome(p):
    s = p.read_text(); path = "/" + str(p.parent.relative_to(ROOT)).replace("\\", "/") + "/"
    if path == "/./": path = "/"
    s = re.sub(r'<nav id="site-nav".*?</nav>', lambda m: nav_html(path), s, count=1, flags=re.S)
    s = re.sub(r'<footer class="site-footer">.*?</footer>', lambda m: footer_html(), s, count=1, flags=re.S)
    p.write_text(s)

# ---------------------------------------------------------------- page shell
def shell_parts():
    t = rd("services/software-cloud/index.html")
    head = t[:t.index("<main")]; tail = t[t.index("</main>"):]
    hdr = head[head.index("<body"):]
    pre = head[:head.index("<body")]
    return pre, hdr, tail

def page(path, title, meta, main, ld, og_title=None):
    pre, hdr, tail = shell_parts()
    url = SITE + path
    og_title = og_title or title.split(" | ")[0]
    pre = re.sub(r"<title>.*?</title>", f"<title>{e(title)}</title>", pre, flags=re.S)
    pre = re.sub(r'(name="description" content=")[^"]*', r"\g<1>" + e(meta), pre)
    pre = re.sub(r'(rel="canonical" href=")[^"]*', r"\g<1>" + url, pre)
    pre = re.sub(r'(property="og:url" content=")[^"]*', r"\g<1>" + url, pre)
    pre = re.sub(r'(property="og:title" content=")[^"]*', r"\g<1>" + e(og_title), pre)
    pre = re.sub(r'(property="og:description" content=")[^"]*', r"\g<1>" + e(meta), pre)
    pre = re.sub(r'(name="twitter:title" content=")[^"]*', r"\g<1>" + e(og_title), pre)
    pre = re.sub(r'(name="twitter:description" content=")[^"]*', r"\g<1>" + e(meta), pre)
    pre = re.sub(r'\s*<script type="application/ld\+json">.*?</script>', "", pre, flags=re.S)
    pre = pre.replace("</head>", "")
    blocks = "".join(f'\n  <script type="application/ld+json">{ld_}</script>' for ld_ in ld)
    out = pre.rstrip() + blocks + "\n</head>\n" + hdr + main + tail
    wr(path.strip("/") + "/index.html", out)

import json
def j(o): return json.dumps(o, ensure_ascii=False, separators=(",", ":"))
def crumbs_ld(items):
    return j({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(items)]})
def faq_ld(faq):
    return j({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]})
def service_ld(name, desc, url):
    return j({"@context": "https://schema.org", "@type": "Service", "name": name, "description": desc, "url": SITE + url,
              "provider": {"@type": "Organization", "name": "Tessaract Systems", "legalName": "SomaGrit LLC", "url": SITE + "/"},
              "areaServed": ["United States", "Canada", "United Kingdom", "Europe", "United Arab Emirates", "Saudi Arabia", "Qatar", "Australia"]})

def crumb_html(items):
    lis = "".join(f'<li><a href="{u}">{e(n)}</a></li>' if u else f'<li aria-current="page">{e(n)}</li>' for n, u in items)
    return f'<ol class="crumbs" aria-label="Breadcrumb">{lis}</ol>'

def faq_html(faq, h="Questions"):
    items = "".join(f"<details><summary>{e(q)}</summary><p>{e(a)}</p></details>" for q, a in faq)
    return (f'<section class="section faq" aria-labelledby="faq-title"><div class="wrap"><div class="section-head"><p class="eyebrow">{e(h)}</p>'
            f'<h2 id="faq-title">What people ask before they call</h2></div><div class="faq-list">{items}</div></div></section>')

def cta_html(h, p):
    return (f'<section class="cta-band" aria-labelledby="cta-title"><div class="wrap cta-band-inner"><div><h2 id="cta-title">{e(h)}</h2><p>{e(p)}</p></div>'
            '<div class="cta-band-actions"><a class="btn btn-light" href="/contact/">Book a discovery call</a>'
            '<a class="cta-band-mail" href="mailto:info@tessaractsystems.com">info@tessaractsystems.com</a></div></div></section>')

# ---------------------------------------------------------------- hubs
def build_hubs():
    for slug, hub, label, tag, items in C.CATEGORIES:
        if slug not in K.HUBS: continue
        h = K.HUBS[slug]
        caps = "".join(f'<article class="capability" id="{a}"><h3>{e(l)}</h3><p>{e(h["caps"][a])}</p></article>' for a, l, _ in items)
        how = "".join(f"<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>" for a, b in h["how"])
        tools = "".join(f"<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>" for a, b in h["stack"])
        proof = "".join(f"<li>{e(x)}</li>" for x in h["proof"])
        bc = [("Home", "/"), ("Services", "/services/"), (h["title"], None)]
        main = f'''<main id="main">
    <section class="page-hero"><div class="wrap page-hero-grid"><div>
      {crumb_html(bc)}
      <p class="eyebrow">{e(h["eyebrow"])}</p><h1>{e(h["h1"])}</h1><p class="lede">{e(h["lede"])}</p>
      <p class="hero-actions"><a class="btn" href="/contact/">Book a discovery call</a> <a class="btn btn-ghost" href="#capabilities">What we build</a></p>
      <ul class="hero-proof">{proof}</ul></div></div></section>
    <section class="section" id="capabilities" aria-labelledby="cap-title"><div class="wrap"><div class="section-head"><p class="eyebrow">Capabilities</p>
      <h2 id="cap-title">What we build</h2><p>{e(h["build_intro"])}</p></div><div class="capability-grid">{caps}</div></div></section>
    <section class="section principles" aria-labelledby="how-title"><div class="wrap principles-grid"><div class="section-head">
      <p class="eyebrow eyebrow-invert">Practice</p><h2 id="how-title">{e(h["how_head"])}</h2><p>{e(h["how_sub"])}</p></div><dl class="principle-list">{how}</dl></div></section>
    <section class="section your-stack" aria-labelledby="stack-title"><div class="wrap"><div class="section-head"><p class="eyebrow">Tooling</p>
      <h2 id="stack-title">What we build it with</h2></div><dl class="tool-list">{tools}</dl></div></section>
    {faq_html(h["faq"])}
    {cta_html(h["cta_h"], h["cta_p"])}
  '''
        page(h["path"], f'{h["title"]} | Tessaract Systems', h["meta"], main,
             [crumbs_ld([("Home", "/"), ("Services", "/services/"), (h["title"], h["path"])]),
              service_ld(h["title"], h["meta"], h["path"]), faq_ld(h["faq"])])

def patch_existing_hubs():
    for slug, hub, label, tag, items in C.CATEGORIES:
        if slug in K.HUBS: continue
        p = ROOT / hub.strip("/") / "index.html"; s = p.read_text()
        for h3, anchor in K.EXISTING_ANCHORS.items():
            s = re.sub(r'<article class="capability"(?: id="[^"]*")?>(\s*)<h3>' + re.escape(H.escape(h3, quote=False).replace("&amp;", "&amp;")) + "</h3>",
                       f'<article class="capability" id="{anchor}">\\1<h3>{H.escape(h3, quote=False)}</h3>', s)
            s = re.sub(r'<article class="capability"(?: id="[^"]*")?>(\s*)<h3>' + re.escape(h3) + "</h3>",
                       f'<article class="capability" id="{anchor}">\\1<h3>{h3}</h3>', s)
        for anchor, h3, desc in K.EXTRA_CAPS.get(hub, []):
            if f'id="{anchor}"' in s: continue
            art = f'<article class="capability" id="{anchor}">\n            <h3>{e(h3)}</h3>\n            <p>{e(desc)}</p>\n          </article>\n        '
            s = s.replace("</div>\n      </div>\n    </section>\n\n    <section class=\"section principles", art + "</div>\n      </div>\n    </section>\n\n    <section class=\"section principles", 1)
        p.write_text(s)


# ---------------------------------------------------------------- sitemap + cache busting
def sitemap():
    rows = []
    for p in all_pages():
        path = "/" + str(p.parent.relative_to(ROOT)).replace("\\", "/") + "/"
        if path == "/./": path = "/"
        depth = path.strip("/").count("/") + (0 if path == "/" else 1)
        pri = "1.0" if path == "/" else "0.9" if depth == 1 else "0.8" if depth == 2 else "0.7"
        rows.append((path, pri))
    rows.sort(key=lambda r: (r[0] != "/", r[0]))
    body = "".join(f"  <url>\n    <loc>{SITE}{u}</loc>\n    <lastmod>{TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>{pr}</priority>\n  </url>\n" for u, pr in rows)
    wr("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "</urlset>\n")
    return len(rows)

def bust():
    for asset in ("css/styles.css", "js/main.js"):
        h = hashlib.sha1((ROOT / asset).read_bytes()).hexdigest()[:8]
        pat = re.compile(r"(/" + re.escape(asset) + r")\?v=[0-9a-f]+")
        for p in all_pages():
            s = p.read_text(); n = pat.sub(r"\1?v=" + h, s)
            if n != s: p.write_text(n)

if __name__ == "__main__":
    patch_assets(); build_hubs(); patch_existing_hubs()
    import pages2, home; pages2.build_industries(); pages2.build_hire(); home.patch_home()
    for p in all_pages(): patch_chrome(p)
    n = sitemap(); bust()
    print("built; sitemap urls:", n)
