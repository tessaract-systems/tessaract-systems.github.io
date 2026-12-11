"""Industries and hire pages. Imported by build.py."""
import catalog as C, content as K
from build import e, page, crumb_html, crumbs_ld, faq_ld, faq_html, cta_html, service_ld

INDUSTRY_SERVICES = {
 "fintech": ["data/pipelines", "ai/document-intelligence", "mobile/payments", "security/penetration-testing"],
 "retail": ["data/platforms", "ai/rag", "ai/agents", "software/integration"],
 "logistics": ["ai/automation", "ai/document-intelligence", "software/integration", "data/pipelines"],
 "manufacturing": ["ai/automation", "software/enterprise", "data/ml", "software/modernisation"],
 "energy": ["emerging/iot", "data/big-data", "data/ml", "mobile/field"],
 "real-estate": ["ai/document-intelligence", "data/bi", "software/custom-applications", "mobile/ios"],
 "education": ["software/custom-applications", "ai/rag", "data/bi", "design/ui-ux"],
 "travel": ["software/integration", "data/ml", "mobile/commerce", "ai/agents"],
}
def svc_link(ref):
    cat, a = ref.split("/")
    for slug, hub, label, tag, items in C.CATEGORIES:
        if slug == cat:
            for x, l, _ in items:
                if x == a: return f'<a href="{hub}{x}/">{e(l)}</a>'
    raise KeyError(ref)

def case_links(slug):
    import pages5
    cs = pages5.for_industry(slug)
    if not cs: return ""
    return '<p class="freestep-note">Case studies: ' + " &middot; ".join(f'<a href="/case-studies/{c["slug"]}/">{e(c["title"])}</a>' for c in cs) + "</p>"

def build_industries():
    secs = ""
    for slug, name, line, bullets in C.INDUSTRIES:
        lis = "".join(f"<li>{e(b)}</li>" for b in bullets)
        links = " &middot; ".join(svc_link(r) for r in INDUSTRY_SERVICES[slug])
        secs += (f'<section class="section" id="{slug}" aria-labelledby="{slug}-t"><div class="wrap"><div class="section-head">'
                 f'<p class="eyebrow">Industry</p><h2 id="{slug}-t">{e(name)}</h2><p>{e(line)}</p></div>'
                 f'<ul class="tick-list">{lis}</ul><p class="freestep-note">Related services: {links}</p>' + case_links(slug) + '</div></section>')
    faq = [("Do you have experience in my industry?", "We work across the industries on this page and we are under NDA with every client, so we do not publish names. We will tell you honestly on the first call what we know about your sector and what we would need to learn."),
           ("Do you work in regulated industries?", "Where the rules are well understood and we can meet them, yes. Where we cannot, we say so before you share anything."),
           ("Is the team local to us?", "Our engineering team is distributed across the globe and works hours that overlap yours. Engagements run remote by default.")]
    main = ('<main id="main"><section class="page-hero"><div class="wrap page-hero-grid"><div>' + crumb_html([("Home","/"),("Industries",None)]) +
      '<p class="eyebrow">Industries</p><h1>The same engineering, applied to how your industry actually works.</h1>'
      '<p class="lede">Data, AI and software problems look different in each sector, but the work underneath rarely does. These are the industries where we do most of it.</p>'
      '<p class="hero-actions"><a class="btn" href="/contact/">Book a discovery call</a></p></div></div></section>' +
      secs + faq_html(faq) + cta_html("Tell us your industry and your bottleneck.", "We will say whether it is a fit, and what we would do first.") + "\n  ")
    page("/industries/", "Industries We Serve | Tessaract Systems",
         "Data, AI and software engineering for fintech, retail, logistics, manufacturing, energy, real estate, education and travel. Team, fixed scope.",
         main, [crumbs_ld([("Home","/"),("Industries","/industries/")]), faq_ld(faq)])

ROLE_DETAIL = {
 "data-engineers": ("Design and run the pipelines and platforms your reports and models depend on.", ["Lakehouse and warehouse builds", "Batch and streaming pipelines", "Migrations with reconciliation, not hope"]),
 "ai-ml-engineers": ("Take a model from a notebook into production, with monitoring and a way to know it is working.", ["Forecasting and classification models", "MLOps and evaluation", "Agents with tools and guardrails"]),
 "llm-engineers": ("Build retrieval, agents and guardrails around language models, measured against a graded question set.", ["RAG over your documents", "Agent workflows with human approval", "Evaluation and cost control"]),
 "python-developers": ("Write services, automation and data tooling in Python that the next engineer can read.", ["FastAPI and Django services", "Automation and integration scripts", "Data tooling and testing"]),
 "react-developers": ("Build fast, accessible web applications and internal dashboards.", ["React and Next.js applications", "Design-system components", "Performance and accessibility work"]),
 "dotnet-developers": ("Build ASP.NET Core services and extend ERP and Microsoft-stack systems.", ["APIs and background services", "ERP extensions and integrations", "Azure deployment"]),
 "node-developers": ("Build APIs and real-time services in Node.js and TypeScript.", ["REST and GraphQL APIs", "Real-time features", "Integration services"]),
 "java-developers": ("Build and maintain enterprise services and integrations on the JVM.", ["Service development", "Legacy modernisation", "Integration and messaging"]),
 "cloud-devops-engineers": ("Make environments reproducible, deployments boring and cloud bills understandable.", ["Terraform and infrastructure as code", "CI/CD pipelines", "Cost and reliability engineering"]),
 "mobile-developers": ("Build native and cross-platform apps and keep them healthy after launch.", ["iOS and Android apps", "React Native and Flutter", "Release engineering"]),
 "security-engineers": ("Test, harden and monitor your systems and tell you what to fix first.", ["Penetration and vulnerability testing", "Security reviews of designs and code", "Monitoring and detection"]),
 "ui-ux-designers": ("Research how people use your product and design what to change.", ["User research and testing", "Flows and prototypes", "Design systems"]),
}

_SMALL = {"and", "&", "of", "for"}
def tc(name): return " ".join(w if w in _SMALL or w[0].isupper() or not w[0].isalpha() else w[0].upper() + w[1:] for w in name.split())
def role_meta(name, intro):
    m = f"Hire {name.lower()} on a fixed price or by the day. " + intro
    if len(m) > 158: m = m[:155].rsplit(" ", 1)[0].rstrip(",;:.") + "."
    return m

import components as CP, importlib
try: ROLE_DEEP = importlib.import_module("deep_roles").DEEP
except ModuleNotFoundError: ROLE_DEEP = {}

def role_deep(slug):
    d = ROLE_DEEP.get(slug)
    if not d: return ""
    sk = "".join(f"<li>{e(x)}</li>" for x in d["skills"])
    ev = "".join(f'<article class="capability"><h3>{e(a)}</h3><p>{e(b)}</p></article>' for a, b in d["evaluate"])
    sc = "".join(f"<li>{e(x)}</li>" for x in d["scenarios"])
    return (f'<section class="section" aria-labelledby="rd-i"><div class="wrap"><div class="section-head"><p class="eyebrow">How it works</p><h2 id="rd-i">What hiring through us looks like</h2></div><div class="prose"><p>{e(d["intro"])}</p></div></div></section>'
            f'<section class="section" aria-labelledby="rd-s"><div class="wrap"><div class="section-head"><p class="eyebrow">Skills</p><h2 id="rd-s">What they cover</h2></div><ul class="chips chips-lg">{sk}</ul></div></section>'
            f'<section class="section" aria-labelledby="rd-w"><div class="wrap"><div class="section-head"><p class="eyebrow">Typical work</p><h2 id="rd-w">Workloads we take on</h2></div><ul class="tick-list">{sc}</ul></div></section>'
            f'<section class="section" aria-labelledby="rd-e"><div class="wrap"><div class="section-head"><p class="eyebrow">Judging quality</p><h2 id="rd-e">How to tell a good one</h2></div><div class="model-grid">{ev}</div></div></section>')
def models_html():
    return '<div class="model-grid">' + "".join(f'<article class="capability"><h3>{e(a)}</h3><p>{e(b)}</p></article>' for a, b in K.HIRE_MODELS) + "</div>"

def build_hire():
    roles = "".join(f'<li><a class="role-card" href="/hire/{s}/"><b>{e(n)}</b><span>{e(d)}</span></a></li>' for s, n, d in C.ROLES)
    faq = [("Is this staff augmentation?", "No. You do not manage our engineers day to day. We take a scoped workload and own the outcome, or provide a named engineer for a set number of days a week. You keep the roadmap and decisions."),
           ("How big a team can you provide?", "We are a small team, so we say early if a workload is bigger than we can take on well. We would rather turn work down than staff it badly."),
           ("How quickly can someone start?", "After an NDA and a short scoping conversation. We give you a start date in writing before anything is signed."),
           ("Who owns the work?", "You do. Code, configuration, prompts and documentation are yours once paid for, and it runs in your own cloud.")]
    main = ('<main id="main"><section class="page-hero"><div class="wrap page-hero-grid"><div>' + crumb_html([("Home","/"),("Hire a team",None)]) +
      '<p class="eyebrow">Hire a team</p><h1>Engineers for the work your roadmap cannot reach.</h1>'
      '<p class="lede">Hiring takes months and the backlog does not wait. Hand us a workload, or bring in a named engineer for a set number of days each week. You keep the roadmap.</p>'
      '<p class="hero-actions"><a class="btn" href="/contact/">Book a discovery call</a> <a class="btn btn-ghost" href="#roles">See the roles</a></p>'
      '<ul class="hero-proof"><li>Fixed price for agreed scope</li><li>NDA before the first detailed talk</li><li>You own everything we build</li></ul></div></div></section>'
      '<section class="section" aria-labelledby="models-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Ways to work together</p><h2 id="models-t">Three ways to engage</h2></div>' + models_html() + '</div></section>'
      '<section class="section" id="roles" aria-labelledby="roles-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Roles</p><h2 id="roles-t">The engineers you can bring in</h2></div><ul class="role-grid">' + roles + '</ul></div></section>' +
      CP.stat_bar(CP.CATALOG_STATS) + CP.timeline([("Tell us the workload","A thirty-minute call and an NDA. We say honestly whether it is a fit."),("We scope it","A fixed price for the outcome, or an agreed number of days a week for a named engineer."),("We start and report","A written update every week and something usable every two weeks."),("Hand over or continue","Documented handover, or keep the engineer on a rolling month.")],"Four steps from first call to first delivery","How hiring works") +
      CP.tech_section("stk") + CP.mid_cta("Pick the workload that keeps slipping.", "Not the most strategic one. The one nobody has had time for.") + faq_html(faq) + CP.lead_form("Hire a team.") + "\n  ")
    page("/hire/", "Hire an Engineering Team | Tessaract Systems",
         "Hire data, AI, software, cloud, mobile and security engineers by the workload or by the day. Fixed price, NDA first, you own the code.",
         main, [crumbs_ld([("Home","/"),("Hire a team","/hire/")]), faq_ld(faq)])
    for slug, name, line in C.ROLES:
        intro, bullets = ROLE_DETAIL[slug]
        lis = "".join(f"<li>{e(b)}</li>" for b in bullets)
        f2 = [(f"How do I hire {name.lower()} from you?", f"Tell us the workload. After an NDA and a short call we propose a fixed-price scope, or a named engineer for an agreed number of days a week. {line}"),
              ("Who manages the work?", "We do. You set priorities and accept the work; we run delivery, with a written update on a fixed day every week and something usable every two weeks."),
              ("Do I own what is built?", "Yes. Code, configuration and documentation are yours once paid for, and everything runs in your own cloud account.")]
        m = ('<main id="main"><section class="page-hero"><div class="wrap page-hero-grid"><div>' + crumb_html([("Home","/"),("Hire a team","/hire/"),(name,None)]) +
          f'<p class="eyebrow">Hire a team</p><h1>Hire {e(name.lower())} for the work that cannot wait.</h1><p class="lede">{e(intro)} {e(line)}</p>'
          '<p class="hero-actions"><a class="btn" href="/contact/">Book a discovery call</a></p>'
          '<ul class="hero-proof"><li>Named engineers</li><li>Fixed price or dedicated days</li><li>You own the code</li></ul></div></div></section>'
          f'<section class="section" aria-labelledby="do-t"><div class="wrap"><div class="section-head"><p class="eyebrow">What they do</p><h2 id="do-t">Typical work</h2></div><ul class="tick-list">{lis}</ul></div></section>'
          + role_deep(slug) + '<section class="section" aria-labelledby="mod-t"><div class="wrap"><div class="section-head"><p class="eyebrow">Engagement</p><h2 id="mod-t">How you bring them in</h2></div>' + models_html() + '</div></section>' +
          CP.tech_section("stk") + CP.mid_cta(f"Need {name.lower()}?", "Describe the workload. We will tell you honestly whether it is a fit.") + faq_html(f2) + CP.lead_form(f"Hire {name.lower()}.") + "\n  ")
        page(f"/hire/{slug}/", f"Hire {tc(name)} | Tessaract Systems", role_meta(name, intro),
             m, [crumbs_ld([("Home","/"),("Hire a team","/hire/"),(name,f"/hire/{slug}/")]), service_ld(f"Hire {name}", intro, f"/hire/{slug}/"), faq_ld(f2)], og_title=f"Hire {tc(name)}")
