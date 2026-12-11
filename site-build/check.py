#!/usr/bin/env python3
"""SEO and integrity checks. Exit code 1 on any failure. Run after build.py."""
import re, json, sys, pathlib, collections
ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://tessaractsystems.com"
SKIP = ("sales-assets", "site-build", "brand", "node_modules", "Examples & R&D", "gtm")
pages = {}
for p in sorted(ROOT.glob("**/index.html")):
    if any(x in p.parts for x in SKIP): continue
    rel = "/" + str(p.parent.relative_to(ROOT)).replace("\\", "/") + "/"
    pages[("/" if rel == "/./" else rel)] = p.read_text()
fails = []; warns = []
def F(m): fails.append(m)
inbound = collections.Counter(); ids = {u: set(re.findall(r'\sid="([^"]+)"', s)) for u, s in pages.items()}
for u, s in pages.items():
    if len(re.findall(r"<h1[\s>]", s)) != 1: F(f"{u}: needs exactly one h1")
    if f'rel="canonical" href="{SITE}{u}"' not in s: F(f"{u}: canonical missing or wrong")
    t = re.search(r"<title>(.*?)</title>", s, re.S); d = re.search(r'name="description" content="([^"]*)"', s)
    if not t or not d: F(f"{u}: title or description missing"); continue
    if len(t.group(1)) > 70: warns.append(f"{u}: title {len(t.group(1))} chars")
    if not 80 <= len(d.group(1)) <= 170: warns.append(f"{u}: description {len(d.group(1))} chars")
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try: json.loads(block)
        except Exception as ex: F(f"{u}: invalid JSON-LD ({ex})")
    for img in re.findall(r"<img(?![^>]*\balt=)[^>]*>", s): F(f"{u}: image without alt")
    for m in re.finditer(r'href="([^"#]*)(#[^"]*)?"', s):
        href, frag = m.group(1).split("?")[0], m.group(2)
        if not href.startswith("/") or href.startswith("//"): continue
        if re.search(r"\.(css|js|png|svg|ico|woff2?|xml|txt|pdf|jpe?g|webp)(\?|$)", href): continue
        tgt = href if href.endswith("/") else href + "/"
        if tgt not in pages: F(f"{u}: broken link {href}"); continue
        if tgt != u: inbound[tgt] += 1
        if frag and frag[1:] not in ids[tgt]: F(f"{u}: missing anchor {href}{frag}")
sm = set(re.findall(r"<loc>https://tessaractsystems\.com(/[^<]*)</loc>", (ROOT / "sitemap.xml").read_text()))
for u in pages:
    if u not in sm: F(f"{u}: not in sitemap")
    if u != "/" and inbound[u] == 0: F(f"{u}: orphan (no internal links point to it)")
for u in sm:
    if u not in pages: F(f"sitemap lists a page that does not exist: {u}")
print(f"{len(pages)} pages checked; {len(fails)} failures; {len(warns)} warnings")
for w in warns[:20]: print("  warn:", w)
for f in fails[:40]: print("  FAIL:", f)
sys.exit(1 if fails else 0)
