"""Site-wide SEO fixes applied after the pages are generated. Imported by build.py."""
import re, glob, os
from build import rd, wr, ROOT

FONT = re.compile(r'<link href="(https://fonts\.googleapis\.com/css2[^"]+)" rel="stylesheet">')
KEY = "3f9c2b7ad84e41c6b0d5a7e2c91f8b64"

def fonts_nonblocking():
    n = 0
    for f in glob.glob(os.path.join(ROOT, "**/*.html"), recursive=True):
        if "/node_modules/" in f or "/sales-assets/" in f: continue
        s = open(f).read()
        t = FONT.sub(lambda m: f'<link rel="preload" as="style" href="{m.group(1)}" onload="this.onload=null;this.rel=\'stylesheet\'"><noscript><link rel="stylesheet" href="{m.group(1)}"></noscript>', s)
        if t != s: open(f, "w").write(t); n += 1
    return n

def home_schema():
    s = rd("index.html")
    s = re.sub(r'"description": "Data engineering, AI engineering[^"]*"',
               '"description": "Data engineering, AI engineering, software, mobile and security. Tessaract Systems builds data platforms, production AI agents and software end to end, and supplies engineers by the workload or by the day."', s)
    s = re.sub(r'\s*"numberOfEmployees":[^\n]*\n', "\n", s)
    if '"alternateName"' not in s:
        s = s.replace('"legalName": "SomaGrit LLC",', '"legalName": "SomaGrit LLC",\n    "alternateName": ["Tessaract", "Tesseract Systems"],\n    "@id": "https://tessaractsystems.com/#organization",')
    if '"sameAs"' not in s:
        s = s.replace('"alternateName": ["Tessaract", "Tesseract Systems"],', '"alternateName": ["Tessaract", "Tesseract Systems"],\n    "sameAs": ["https://www.linkedin.com/company/tessaract-systems/"],',1)
    wr("index.html", s)

def indexnow():
    wr(f"{KEY}.txt", KEY + "\n")

def run():
    home_schema(); indexnow()
    return fonts_nonblocking()
