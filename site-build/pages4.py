"""Blog index and articles. Imported by build.py."""
import json
from build import e, page, crumb_html, crumbs_ld, cta_html, SITE, j
from posts import POSTS

def body_html(body):
    out = ""
    for kind, v in body:
        if kind == "h2": out += f"<h2>{e(v)}</h2>"
        elif kind == "p": out += f"<p>{e(v)}</p>"
        else: out += "<ul>" + "".join(f"<li>{e(x)}</li>" for x in v) + "</ul>"
    return out

def words(p): return sum(len((x[1] if isinstance(x[1], str) else " ".join(x[1])).split()) for x in p["body"])

def card(p):
    return (f'<li><a class="post-card" href="/blog/{p["slug"]}/"><time datetime="{p["date"]}">{p["date"]}</time><b>{e(p["title"])}</b><span>{e(p["meta"])}</span></a></li>')

def build_blog():
    cards = "".join(card(p) for p in POSTS)
    main = ('<main id="main"><section class="page-hero"><div class="wrap page-hero-grid"><div>' + crumb_html([("Home", "/"), ("Blog", None)]) +
      '<p class="eyebrow">Blog</p><h1>Practical notes on data, AI and software.</h1>'
      '<p class="lede">Plain-language guidance from the engineers who do the work. No hype, no invented statistics, and sources where we cite one.</p></div></div></section>'
      f'<section class="section"><div class="wrap"><ul class="post-list">{cards}</ul></div></section>' +
      cta_html("Have a question these do not answer?", "Ask it on a call. We will tell you honestly what we know.") + "\n  ")
    page("/blog/", "Blog: Data, AI & Software Engineering Notes | Tessaract",
         "Practical, source-checked guidance on data engineering, AI, software and security from a senior engineering team.", main,
         [crumbs_ld([("Home", "/"), ("Blog", "/blog/")]),
          j({"@context": "https://schema.org", "@type": "Blog", "name": "Tessaract Systems Blog", "url": SITE + "/blog/"})])
    for p in POSTS:
        rel = "".join(f'<li><a href="{u}">{e(l)}</a></li>' for l, u in p["links"])
        others = "".join(card(q) for q in POSTS if q["slug"] != p["slug"])[:0]
        main = ('<main id="main"><article class="section"><div class="wrap">' + crumb_html([("Home", "/"), ("Blog", "/blog/"), (p["title"], None)]) +
          f'<header class="post-head"><p class="eyebrow">Blog</p><h1>{e(p["title"])}</h1>'
          f'<p class="post-meta"><time datetime="{p["date"]}">{p["date"]}</time> &middot; {max(2, round(words(p)/220))} min read &middot; Tessaract Systems</p></header>'
          f'<div class="prose">{body_html(p["body"])}</div>'
          f'<aside class="post-related"><h2>Related</h2><ul>{rel}</ul></aside></div></article>' +
          cta_html("Want this applied to your own systems?", "Book a call. We will say honestly whether it is a fit.") + "\n  ")
        art = {"@context": "https://schema.org", "@type": "Article", "headline": p["title"], "description": p["meta"], "datePublished": p["date"], "dateModified": p["date"],
               "mainEntityOfPage": SITE + f'/blog/{p["slug"]}/', "image": SITE + "/assets/og-image.png",
               "author": {"@type": "Organization", "name": "Tessaract Systems", "url": SITE + "/"},
               "publisher": {"@type": "Organization", "name": "Tessaract Systems", "logo": {"@type": "ImageObject", "url": SITE + "/brand/png/tessaract-logo@1000w.png"}}}
        page(f'/blog/{p["slug"]}/', f'{p.get("short", p["title"])} | Tessaract', p["meta"], main,
             [crumbs_ld([("Home", "/"), ("Blog", "/blog/"), (p["title"], f'/blog/{p["slug"]}/')]), j(art)], og_title=p["title"])
