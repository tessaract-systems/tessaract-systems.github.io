# SEO plan

## Honest expectations
No one can promise first-page Google rankings, and anyone who does is selling something. A new domain
competing for broad terms such as "data engineering services" or "AI development company" faces
established agencies and usually needs many months and real backlinks. What this work does is remove
every technical obstacle and build the long-tail footprint that new sites actually win first.

## Done in the repository (on branch `website-redesign`)
- 89 indexable pages: homepage, 7 service hubs, **43 service pages**, 12 hire pages, industries, 6 articles, plus existing pages.
- Keyword-first titles under about 66 characters and unique descriptions on every page. No duplicates.
- One H1 per page, breadcrumbs with `BreadcrumbList` schema, `Service` and `FAQPage` schema on service, hub and hire pages, `Article` schema on posts, `WebSite` on the homepage.
- Self-referencing canonicals, a regenerated `sitemap.xml` (89 URLs), `robots.txt` pointing to it, a noindex 404 page and `llms.txt`.
- Internal linking: mega-menu, footer, homepage service tabs, hub to service to sibling links. Checker confirms no orphans and no broken links or anchors.
- Core Web Vitals hygiene: no framework, no images beyond logos, font preload, content-hashed assets.

Re-run any time: `python3 site-build/build.py && python3 site-build/check.py`.

## Target keywords by cluster
| Cluster | Pages | Example queries |
|---|---|---|
| AI | /services/ai-engineering/ + 8 pages | agentic AI development, RAG development services, LLM development company, document AI |
| Data | /services/data-engineering/ + 8 | data engineering services, data platform migration, semantic layer, forecasting |
| Software | /services/software-cloud/ + 8 | custom software development, MVP development, application modernisation |
| Mobile | /services/mobile-app-development/ + 6 | iOS app development, React Native development |
| Security | /services/cybersecurity/ + 7 | penetration testing services, vulnerability assessment |
| Hire | /hire/ + 12 | hire data engineers, hire LLM engineers, hire Python developers |
| Solutions | /solutions/ + 11 | purchase order automation, freight quote automation, agentic commerce |

Best near-term odds are the **Solutions** and **specific hire/service** pages: narrower, less contested.

## What only you can do (I cannot, and did not ask)
1. **Google Search Console**: verify tessaractsystems.com, submit `https://tessaractsystems.com/sitemap.xml`, then request indexing for the homepage and top 10 pages. Do the same in Bing Webmaster Tools.
2. **Analytics**: uncomment the Plausible line in each page head once an account exists (or choose another). Without it you cannot see what is working.
3. **Google Business Profile**: can be set as a service-area business with the address hidden.
4. **LinkedIn company page** and link it back; then add it as `sameAs` in the homepage schema.
5. **Backlinks** matter most for a new domain. Practical sources: your referral partners' sites, partner directories, guest articles, conference speaker pages. Review sites like Clutch need client reviews, which NDAs may prevent.
6. **Real proof**: anonymised case studies you are allowed to publish. Google rewards experience and evidence, and so do buyers.

## Next content (suggested, in order)
1. Expand each article to 900 to 1,500 words with a worked example.
2. One article per hub per month answering a question buyers ask in sales calls.
3. Two or three anonymised case studies on /work/.
4. An FAQ per industry once there is real sector experience to base it on.

## Update: SEO pass (December 2026)
Done:
- **Depth.** All 43 service pages gained "who it is for", "what the work involves" and "common mistakes" copy; all 12 hire pages gained skills, workloads and how to judge quality. Pages now run roughly 800 to 1,100 words.
- **Articles.** Eight new 900 to 1,200 word articles (14 in total) on buyer questions: hiring a data engineer, migration checklists, what an AI agent is, AI cost drivers, native vs cross-platform, pen-test reports, modernisation, build vs buy. External citations were checked to resolve.
- **Case studies.** 16 pages across 8 industries, each linked from the matching service pages and the industries page.
- **Local.** `/dallas/` landing page with LocalBusiness-style schema (city only).
- **Schema.** Homepage organisation now has an `@id`, `alternateName` (Tessaract, Tesseract Systems) and no headcount claim.
- **Speed.** Google Fonts no longer blocks rendering.
- **IndexNow.** Key file published and all 115 URLs submitted (accepted, HTTP 202). This notifies Bing and Yandex only, not Google.

Brand-name risk: another company, tessaract.io, owns most "Tessaract" results, and "Tesseract" is the common spelling. Rank for service terms first; branded search will follow links and reviews.

Still only you can do these (they decide whether Google ranks us):
1. Verify the site in Google Search Console and submit the sitemap. Google has not been told about the site.
2. Bing Webmaster Tools, same.
3. Backlinks from partner sites, directories and a LinkedIn page, then add `sameAs` links to the schema.
4. Analytics (Plausible line is commented out in each head).
5. Replace case-study details with the real specifics of the engagements, and add client-approved names or quotes where allowed.
