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
        lis = "".join(f'<li><a href="{hub}{a}/">{e(l)}</a></li>' for a, l, _ in items[:6])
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
        <p>Data platforms, AI agents and software, built end to end by one team.</p>
      </div>
      <nav class="footer-cols" aria-label="Footer">
        <div><h2>Services</h2><ul>{cats}<li><a href="/solutions/">Solutions</a></li></ul></div>
        <div><h2>Industries</h2><ul>{inds}</ul></div>
        <div><h2>Hire a team</h2><ul>{roles}<li><a href="/hire/">All roles</a></li></ul></div>
        <div><h2>Company</h2><ul><li><a href="/work/">Work</a></li><li><a href="/case-studies/">Case studies</a></li><li><a href="/dallas/">Dallas, Texas</a></li><li><a href="/about/">About</a></li><li><a href="/pricing/">Pricing</a></li>
          <li><a href="/blog/">Blog</a></li><li><a href="/contact/">Book a call</a></li><li><a href="mailto:info@tessaractsystems.com">info@tessaractsystems.com</a></li><li><a href="https://www.linkedin.com/company/tessaract-systems/" rel="me noopener" target="_blank">LinkedIn</a></li></ul></div>
      </nav>
    </div>
    <div class="wrap footer-base">
      <p class="footer-legal">&copy; <span id="year">2026</span> Tessaract Systems &middot; SomaGrit&nbsp;LLC &middot; Dallas, TX, USA</p>
    </div>
<a class="touch-badge" href="/contact/" aria-label="Get in touch"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="tb" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs><text><textPath href="#tb" startOffset="0">GET IN TOUCH · GET IN TOUCH · </textPath></text><path class="tb-ph" d="M44 40c0 18 18 36 36 36l6-8-10-6-6 4c-6-3-10-7-13-13l4-6-6-10z"/></svg></a>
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
        caps = "".join(f'<article class="capability" id="{a}"><h3><a href="{hub}{a}/">{e(l)}</a></h3><p>{e(h["caps"][a])}</p></article>' for a, l, _ in items)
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
        for anchor, label, short in items:
            s = re.sub(r'(<article class="capability" id="' + anchor + r'">\s*<h3>)(?:<a [^>]*>)?(.*?)(?:</a>)?(</h3>)',
                       lambda m: m.group(1) + f'<a href="{hub}{anchor}/">' + m.group(2) + "</a>" + m.group(3), s, count=1, flags=re.S)
        p.write_text(s)


# ---------------------------------------------------------------- 404, llms.txt, home schema
def extras():
    pre, hdr, tail = shell_parts()
    pre = re.sub(r"<title>.*?</title>", "<title>Page not found | Tessaract Systems</title>", pre, flags=re.S)
    pre = re.sub(r'(name="description" content=")[^"]*', r"\g<1>That page does not exist. Try the services, hire or contact pages.", pre)
    pre = re.sub(r'<link rel="canonical"[^>]*>', "", pre)
    pre = re.sub(r'(<meta name="robots" content=")[^"]*', r"\g<1>noindex, follow", pre)
    pre = re.sub(r'\s*<script type="application/ld\+json">.*?</script>', "", pre, flags=re.S).replace("</head>", "")
    main = ('<main id="main"><section class="page-hero"><div class="wrap page-hero-grid"><div><p class="eyebrow">404</p><h1>That page does not exist.</h1>'
            '<p class="lede">It may have moved. These are the places most people are looking for.</p>'
            '<p class="hero-actions"><a class="btn" href="/services/">Services</a> <a class="btn btn-ghost" href="/hire/">Hire a team</a> <a class="btn btn-ghost" href="/contact/">Contact</a></p></div></div></section>')
    wr("404.html", pre.rstrip() + "\n</head>\n" + hdr + main + tail)
    cats = "\n".join(f"- [{label}]({SITE}{hub}): {tag}" for _, hub, label, tag, _ in C.CATEGORIES)
    wr("llms.txt", "# Tessaract Systems\n\n> A small engineering team for data engineering, AI, software, mobile and security. Fixed price for agreed scope, NDA first, the client owns everything built. Operated by SomaGrit LLC, Dallas, Texas.\n\n## Services\n" + cats +
       f"\n\n## Key pages\n- [Hire a team]({SITE}/hire/)\n- [Industries]({SITE}/industries/)\n- [Solutions]({SITE}/solutions/)\n- [Pricing]({SITE}/pricing/)\n- [Blog]({SITE}/blog/)\n- [Contact]({SITE}/contact/)\n")
    s = rd("index.html")
    if '"@type":"WebSite"' not in s:
        site = j({"@context": "https://schema.org", "@type": "WebSite", "name": "Tessaract Systems", "url": SITE + "/", "inLanguage": "en"})
        s = s.replace("</head>", f'  <script type="application/ld+json">{site}</script>\n</head>', 1)
        wr("index.html", s)

# ---------------------------------------------------------------- SEO overrides for pre-existing pages
# Keyword first, brand last, titles under ~62 characters, descriptions 130-160.
OVERRIDES = {
 "/": ("Data, AI & Software Engineering Company | Tessaract Systems",
       "Engineers for data platforms, AI agents, software, mobile and security. Fixed scope, NDA first, you own the code. Book a free discovery call."),
 "/services/": ("Data, AI & Software Development Services | Tessaract",
       "AI engineering, data engineering, software, mobile, cybersecurity, blockchain, IoT and design from one team. Fixed price, you own the code."),
 "/services/ai-engineering/": ("AI Development Services: Agents, LLMs & RAG | Tessaract",
       "AI agents, LLM and generative AI development, RAG, chatbots and document intelligence, built with the evaluation and guardrails production needs."),
 "/services/data-engineering/": ("Data Engineering Services: Platforms & Pipelines | Tessaract",
       "Data platforms, lakehouses, migrations, pipelines, semantic layers, BI and machine learning from data engineers. Fixed scope, you own it."),
 "/services/software-cloud/": ("Custom Software Development & Cloud Services | Tessaract",
       "Custom software, MVPs, application modernisation, ERP builds, integration and cloud architecture on AWS, Azure and Google Cloud. Documented for your team."),
 "/solutions/": ("AI Automation Solutions for Operations | Tessaract Systems",
       "Ready-to-scope AI desks for orders, quotes, freight documents, support and product data. Each stops rather than guesses. Free test on your own data."),
 "/work/": ("Case Studies: Data, ML & AI Agent Projects | Tessaract Systems",
       "Data migrations, demand forecasting, multi-agent support and voice agent projects described in detail. Clients stay anonymous under NDA."),
 "/pricing/": ("Pricing & Engagement Models | Tessaract Systems",
       "A free two-week assessment, then fixed-scope packages and monthly retainers. How we price data, AI and software work, and what is never marked up."),
 "/about/": ("About Tessaract Systems: An Engineering Team",
       "A small team across data, AI and software, working remotely in your hours. Who we are, how we work and where we are based."),
 "/contact/": ("Contact Tessaract Systems: Book a Discovery Call",
       "Book a 30-minute call with the engineers who would build your project. No slide deck, no sales engineer. We reply within one business day."),
 "/solutions/agentic-commerce/": ("Agentic Commerce: Make Your Catalogue AI-Readable | Tessaract",
       "AI shopping assistants read a structured product feed, not your site. We find which of your products would be rejected and fix the data. Free test."),
 "/solutions/ask-your-data/": ("Ask Your Data: AI Answers That Match the Dashboard | Tessaract",
       "Plain-language questions answered over governed metrics, so the answer matches the dashboard. Built on a semantic layer. Free first step."),
 "/solutions/catalog-data/": ("Product Catalogue Data Cleanup & Enrichment | Tessaract",
       "Missing attributes filled, categories normalised, duplicates resolved, every value sourced. Nothing overwritten without review. Free 200-SKU test."),
 "/solutions/demand-forecast/": ("Demand Forecasting & Inventory Planning | Tessaract Systems",
       "Forecasts at SKU and location level in the planning system you already use, with overrides captured as signal. Honest about what it cannot predict."),
 "/solutions/freight-document-desk/": ("Freight Document Automation & Cross-Checking | Tessaract",
       "Reads invoices, packing lists and BOLs, cross-checks them against each other and stops the ones that disagree. A person files. Free test on 20 shipments."),
 "/solutions/freight-quote-desk/": ("Freight Quote Automation: Faster, Dated Rates | Tessaract",
       "Reads the request, finds the rate across your carrier sheets, shows how old it is and drafts the reply in minutes. Your team presses send."),
 "/solutions/order-desk/": ("Purchase Order Automation for Distributors | Tessaract",
       "Inbound POs become validated sales orders in your ERP, with anything doubtful queued for a person. Free test on 20 of your own documents."),
 "/solutions/product-data-foundation/": ("Product Data Foundation & Channel Feeds | Tessaract Systems",
       "One governed source of product truth with validated ingestion and automatic feeds to every channel, so the cleanup does not have to happen again."),
 "/solutions/quote-desk/": ("RFQ & Quote Automation for Distributors | Tessaract",
       "RFQs become product-matched, priced draft quotes in minutes. Your rep approves and sends, and your margin floor is a hard stop."),
 "/solutions/shopping-assistant/": ("AI Shopping Assistant Grounded in Your Catalogue | Tessaract",
       "An assistant that answers product questions from your real catalogue and stock and says when it does not know. Only as good as the data underneath."),
 "/solutions/support-desk/": ("AI Customer Support Automation | Tessaract Systems",
       "First-line tickets classified, replies drafted and checked against your policies, and anything needing judgement escalated with context attached."),
}
def apply_overrides():
    import html as _h
    for path, (title, desc) in OVERRIDES.items():
        f = ROOT / (path.strip("/") + "/index.html" if path != "/" else "index.html")
        s = f.read_text()
        s = re.sub(r"<title>.*?</title>", lambda m: f"<title>{_h.escape(title, quote=False)}</title>", s, count=1, flags=re.S)
        s = re.sub(r'(name="description" content=")[^"]*', lambda m: m.group(1) + _h.escape(desc, quote=True), s, count=1)
        t_og = title.split(" | ")[0].split(": ")[0] if " | " in title or ": " in title else title
        s = re.sub(r'(property="og:title" content=")[^"]*', lambda m: m.group(1) + _h.escape(title.split(" | ")[0], quote=True), s, count=1)
        s = re.sub(r'(property="og:description" content=")[^"]*', lambda m: m.group(1) + _h.escape(desc, quote=True), s, count=1)
        s = re.sub(r'(name="twitter:title" content=")[^"]*', lambda m: m.group(1) + _h.escape(title.split(" | ")[0], quote=True), s, count=1)
        s = re.sub(r'(name="twitter:description" content=")[^"]*', lambda m: m.group(1) + _h.escape(desc, quote=True), s, count=1)
        f.write_text(s)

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
    import pages2, pages3, pages4, pages5, pages6, home; pages4.build_blog(); pages5.build_cases(); pages6.build_dallas(); pages2.build_industries(); pages2.build_hire(); pages3.build_services(); home.patch_home()
    for p in all_pages(): patch_chrome(p)
    extras(); apply_overrides(); import seo; seo.run(); n = sitemap(); bust()
    print("built; sitemap urls:", n)
