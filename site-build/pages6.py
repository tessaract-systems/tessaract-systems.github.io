"""Local landing page for Dallas, Texas (our headquarters). Imported by build.py."""
import catalog as C, components as CP
from build import e, page, crumb_html, crumbs_ld, faq_html, faq_ld, j, SITE

def build_dallas():
    cats = "".join(f'<li><a href="{hub}">{e(label)}<small>{e(tag)}</small></a></li>' for _, hub, label, tag, _ in C.CATEGORIES)
    faq = [("Is Tessaract Systems based in Dallas?", "Yes. Tessaract Systems is the trading name of SomaGrit LLC, a Texas-based company with its headquarters in Dallas. Our engineering team is distributed, so most work is delivered remotely and scheduled around your working hours."),
           ("Can we meet in person?", "For Dallas and Dallas-Fort Worth clients we can arrange on-site workshops for scoping and handover. Day-to-day delivery runs remotely with a written update every week."),
           ("Which services can a Dallas company hire you for?", "Everything listed on this page: AI and automation, data engineering, custom software and cloud, mobile apps, cybersecurity, blockchain and IoT, and design. You can hire for a scoped workload or for a named engineer a set number of days each week."),
           ("Do you work with companies outside Dallas?", "Yes. We work with companies across the United States and internationally. Dallas is where we are headquartered, not where our clients are limited to.")]
    main = ('<main id="main"><section class="page-hero"><div class="wrap page-hero-grid"><div>' + crumb_html([("Home", "/"), ("Dallas, Texas", None)]) +
            '<p class="eyebrow">Dallas, Texas</p><h1>AI, data and software engineering in Dallas, Texas</h1>'
            '<p class="lede">Tessaract Systems is headquartered in Dallas. We build data platforms, AI agents, software, mobile apps and security programmes for Dallas and Dallas-Fort Worth companies, and supply engineers by the workload or by the day.</p>'
            '<p class="hero-actions"><a class="btn" href="/contact/">Book a discovery call</a> <a class="btn btn-ghost" href="/hire/">Hire a team</a></p></div></div></section>'
            '<section class="section" aria-labelledby="dl-s"><div class="wrap"><div class="section-head"><p class="eyebrow">What we do</p><h2 id="dl-s">Services for Dallas businesses</h2>'
            '<p>Texas companies in logistics, energy, financial services, real estate and retail often have the same bottleneck: data in many systems and manual work between them. We start by finding where time and accuracy are lost, then build the fix.</p></div>'
            f'<ul class="svc-links">{cats}</ul></div></section>'
            '<section class="section" aria-labelledby="dl-i"><div class="wrap"><div class="section-head"><p class="eyebrow">Industries</p><h2 id="dl-i">Industries we serve in Texas and beyond</h2></div><ul class="chips chips-lg">'
            + "".join(f'<li><a href="/industries/#{s}">{e(n)}</a></li>' for s, n, _, _ in C.INDUSTRIES) + '</ul></div></section>'
            + CP.mid_cta("Based in Dallas or Fort Worth?", "Book a call. We can arrange an on-site scoping workshop.") + faq_html(faq) + CP.lead_form("Talk to a Dallas engineering team.") + "\n  ")
    ld = {"@context": "https://schema.org", "@type": "ProfessionalService", "@id": SITE + "/#organization", "name": "Tessaract Systems", "url": SITE + "/dallas/",
          "address": {"@type": "PostalAddress", "addressLocality": "Dallas", "addressRegion": "TX", "addressCountry": "US"},
          "areaServed": [{"@type": "City", "name": "Dallas"}, {"@type": "AdministrativeArea", "name": "Texas"}, {"@type": "Country", "name": "United States"}]}
    page("/dallas/", "AI, Data & Software Engineering in Dallas, TX | Tessaract",
         "Tessaract Systems is headquartered in Dallas, Texas. Data engineering, AI agents, software, mobile and security for Dallas and DFW companies.",
         main, [crumbs_ld([("Home", "/"), ("Dallas, Texas", "/dallas/")]), j(ld), faq_ld(faq)])
