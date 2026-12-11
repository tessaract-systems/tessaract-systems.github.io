"""Homepage sections in InvoZone's flow, in our voice. Imported by build.py."""
import re, catalog as C, components as CP
from build import e, rd, wr

def industries():
    tiles = "".join(f'<li><a class="industry-tile" href="/industries/#{s}"><span class="ic" aria-hidden="true"></span><h3>{e(n)}</h3><p>{e(l)}</p></a></li>' for s, n, l, _ in C.INDUSTRIES)
    return ('<section class="section" id="industries" aria-labelledby="ind-t"><div class="wrap"><div class="section-head" data-reveal>'
            '<p class="eyebrow">Industries</p><h2 id="ind-t">Engineers who already know how your sector works.</h2>'
            '<p>The tools differ by industry. The way a senior team scopes, builds and hands over does not.</p></div>'
            f'<ul class="industry-grid">{tiles}</ul><p class="hero-actions" style="margin-top:28px"><a class="btn btn-ghost" href="/industries/">All industries</a></p></div></section>')

def services():
    tabs, panels = "", ""
    for i, (slug, hub, label, tag, items) in enumerate(C.CATEGORIES):
        sel = "true" if i == 0 else "false"
        tabs += (f'<button class="svc-tab" role="tab" id="tab-{slug}" aria-selected="{sel}" aria-controls="panel-{slug}" tabindex="{0 if i == 0 else -1}">{e(label)}</button>')
        links = "".join(f'<li><a href="{hub}{a}/">{e(l)}<small>{e(d)}</small></a></li>' for a, l, d in items)
        panels += (f'<div class="svc-panel" role="tabpanel" id="panel-{slug}" aria-labelledby="tab-{slug}"{"" if i == 0 else " hidden"}>'
                   f'<p>{e(tag)}</p><ul class="svc-links">{links}</ul><a class="btn btn-ghost btn-small" href="{hub}">Everything in {e(label.split(" &")[0].lower())}</a></div>')
    return ('<section class="section" id="services" aria-labelledby="svc-t"><div class="wrap"><div class="section-head" data-reveal>'
            '<p class="eyebrow">Services</p><h2 id="svc-t">Everything we build, in one place.</h2>'
            '<p>One team across data, AI, software, mobile and security means no handover gap between them.</p></div>'
            f'<div class="svc-tabs"><div class="svc-tablist" role="tablist" aria-label="Service categories">{tabs}</div><div>{panels}</div></div></div></section>')

TRUST = [("Fixed price for agreed scope", "A change is a short note with a fixed price, approved before work starts. No surprise invoices."),
         ("You own all of it", "Code, configuration, prompts and documentation are yours once paid for, running in your own cloud."),
         ("NDA first", "Signed before the first detailed conversation, so you can show us the real problem."),
         ("A written update every week", "On a fixed day, whether or not there is good news, and something usable every two weeks.")]
def trust():
    cards = "".join(f'<article class="trust-card"><span class="ic" aria-hidden="true"></span><h3>{e(a)}</h3><p>{e(b)}</p></article>' for a, b in TRUST)
    return ('<section class="section" id="trust" aria-labelledby="trust-t"><div class="wrap"><div class="section-head" data-reveal>'
            '<p class="eyebrow">Why teams choose us</p><h2 id="trust-t">Four promises you can check.</h2>'
            '<p>Every client is under NDA, so we do not publish names or numbers. These are commitments you can hold us to in writing.</p></div>'
            f'<div class="trust-grid">{cards}</div></div></section>')

def stack():
    groups = "".join(f'<div class="stack-group"><h3>{e(g)}</h3><ul class="chips">' + "".join(f"<li>{e(x)}</li>" for x in xs) + "</ul></div>" for g, xs in C.STACK)
    return ('<section class="section" id="stack" aria-labelledby="stack-t"><div class="wrap"><div class="section-head" data-reveal>'
            '<p class="eyebrow">Technology</p><h2 id="stack-t">Yes, we work in your stack.</h2>'
            '<p>We pick for your risk profile and your existing cloud, not for our familiarity.</p></div>'
            f'<div class="stack-groups">{groups}</div></div></section>')

def hire():
    roles = "".join(f'<li><a class="role-card" href="/hire/{s}/"><b>{e(n)}</b><span>{e(d)}</span></a></li>' for s, n, d in C.ROLES[:9])
    return ('<section class="section" id="hire" aria-labelledby="hire-t"><div class="wrap"><div class="section-head" data-reveal>'
            '<p class="eyebrow">Hire a team</p><h2 id="hire-t">Add senior engineers without adding headcount.</h2>'
            '<p>Hand us a workload, or bring in a named engineer for a set number of days a week. You keep the roadmap.</p></div>'
            f'<ul class="role-grid">{roles}</ul><p class="hero-actions" style="margin-top:28px"><a class="btn" href="/hire/">See all roles and how it works</a></p></div></section>')

def process():
    steps = [("Tell us the problem", "A thirty-minute call. We say honestly whether it is a fit and what we would do first."),
             ("We scope it, free", "Two weeks across your systems, ending in a ranked plan and a fixed price. Yours to keep."),
             ("We build, you review", "Something usable every two weeks, a written update every week, and the handover documented.")]
    li = "".join(f"<li><h3>{e(a)}</h3><p>{e(b)}</p></li>" for a, b in steps)
    return ('<section class="section" id="process" aria-labelledby="proc-t"><div class="wrap"><div class="section-head" data-reveal>'
            '<p class="eyebrow">How it works</p><h2 id="proc-t">Three steps. No platform to buy.</h2></div>'
            f'<ol class="process-strip">{li}</ol></div></section>')

def articles():
    from posts import POSTS
    cards = "".join(f'<li><a class="post-card" href="/blog/{p["slug"]}/"><time datetime="{p["date"]}">{p["date"]}</time><b>{e(p["title"])}</b><span>{e(p["meta"])}</span></a></li>' for p in POSTS[:3])
    return ('<section class="section" id="blog" aria-labelledby="blog-t"><div class="wrap"><div class="section-head" data-reveal>'
            '<p class="eyebrow">Blog</p><h2 id="blog-t">Practical notes from the engineers.</h2></div>'
            f'<ul class="post-list">{cards}</ul><p class="hero-actions" style="margin-top:28px"><a class="btn btn-ghost" href="/blog/">All articles</a></p></div></section>')

def numbered():
    cards = "".join(f'<li class="num-card"><a href="{hub}"><span class="n">{k+1:02d}</span><h3>{e(label)}</h3><p>{e(tag)}</p></a></li>'
                    for k, (slug, hub, label, tag, items) in enumerate(C.CATEGORIES))
    return ('<section class="section" id="services" aria-labelledby="svc-t"><div class="wrap"><div class="section-head" data-reveal>'
            '<p class="eyebrow">Services</p><h2 id="svc-t">Everything we build, in one place.</h2>'
            '<p>One team across data, AI, software, mobile and security means no handover gap between them.</p></div>'
            f'<ul class="num-grid">{cards}</ul>'
            '<div class="section-head" style="margin-top:56px"><h3>Browse every service</h3></div>' + services_tabs() + '</div></section>')

def services_tabs():
    tabs, panels = "", ""
    for i, (slug, hub, label, tag, items) in enumerate(C.CATEGORIES):
        sel = "true" if i == 0 else "false"
        tabs += (f'<button class="svc-tab" role="tab" id="tab-{slug}" aria-selected="{sel}" aria-controls="panel-{slug}" tabindex="{0 if i == 0 else -1}">{e(label)}</button>')
        links = "".join(f'<li><a href="{hub}{a}/">{e(l)}<small>{e(d)}</small></a></li>' for a, l, d in items)
        panels += (f'<div class="svc-panel" role="tabpanel" id="panel-{slug}" aria-labelledby="tab-{slug}"{"" if i == 0 else " hidden"}>'
                   f'<p>{e(tag)}</p><ul class="svc-links">{links}</ul><a class="btn btn-ghost btn-small" href="{hub}">Everything in {e(label.split(" &")[0].lower())}</a></div>')
    return f'<div class="svc-tabs"><div class="svc-tablist" role="tablist" aria-label="Service categories">{tabs}</div><div>{panels}</div></div>'

def work():
    cards = [("Platform migration", "An analytics estate moved to a lakehouse without losing the finance team's trust", ["Databricks", "Delta Lake", "Unity Catalog"]),
             ("AI agents", "A multi-agent system that drafts and checks first-line support replies", ["LangGraph", "pgvector", "Python"]),
             ("Semantics & BI", "One governed definition per metric, with a chat interface on top of it", ["dbt Semantic Layer", "Snowflake", "Power BI"])]
    li = "".join(f'<li class="work-card"><p class="work-tag">{e(t)}</p><h3>{e(h)}</h3><ul class="work-stack">' + "".join(f"<li>{e(x)}</li>" for x in st) + "</ul></li>" for t, h, st in cards)
    return ('<section class="section portfolio" id="portfolio" aria-labelledby="portfolio-title"><div class="wrap"><div class="section-head" data-reveal>'
            '<p class="eyebrow">Selected work</p><h2 id="portfolio-title">Migrations, data platforms, ML models and a lot of AI agents.</h2>'
            '<p>Client names and figures stay confidential unless the client has agreed to publish them.</p></div>'
            f'<ul class="case-row work-grid">{li}</ul><p class="hero-actions" style="margin-top:28px"><a class="btn btn-ghost" href="/work/">Read five projects in detail</a></p></div></section>')

def hero():
    return ('<section class="page-hero home-hero hero-center" id="top"><div class="wrap">'
            '<p class="hero-badge"><span>Senior data, AI &amp; software engineers</span><span>NDA first</span></p>'
            '<h1>Scale your team with<br><em>senior data &amp; AI engineers</em></h1>'
            '<p class="lede">Hand us a workload, or bring in a named engineer for a set number of days a week. Fixed price for agreed scope, and you own everything we build.</p>'
            + CP.hero_hire_picker() +
            '<p class="hero-actions"><a class="btn btn-ghost" href="/contact/">Book a 30-minute call</a></p>'
            '<ul class="hero-proof"><li>Fixed scope, agreed up front</li><li>Working results in weeks</li><li>You own everything we build</li></ul></div></section>')

def patch_home():
    s = rd("index.html")
    a = s.index('<main id="main">') + len('<main id="main">')
    b = s.index("</main>")
    flat = [c for g in C.STACK for c in g[1]][:60]
    body = (hero() + CP.marquee(flat) + industries() + numbered() + CP.stat_bar(CP.CATALOG_STATS) + CP.tech_section("stk") +
            CP.feature_grid([(x, y) for x, y in TRUST], "Four promises you can check.", "Why teams choose us", "trust") +
            CP.mid_cta("Not sure where to start?", "Two weeks across your systems, free, ending in a ranked plan and a fixed price. Yours to keep.", "Get the free assessment") +
            hire() + CP.timeline([("Tell us the problem", "A thirty-minute call. We say honestly whether it is a fit and what we would do first."),
                                  ("We scope it, free", "Two weeks across your systems, ending in a ranked plan and a fixed price. Yours to keep."),
                                  ("We build, you review", "Something usable every two weeks, a written update every week, and the handover documented.")],
                                 "Three steps. No platform to buy.", "How it works") +
            work() + articles() + CP.lead_form("Tell us the problem.", "A short note is enough. We reply within one working day, NDA before anything detailed."))
    s = s[:a] + "\n    " + body + "\n  " + s[b:]
    wr("index.html", s)
