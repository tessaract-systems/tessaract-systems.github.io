"""Shared InvoZone-style page components, in Tessaract's palette. Imported by home/pages2/pages3."""
import catalog as C
from build import e

def marquee(words):
    row = "".join(f"<li>{e(w)}</li>" for w in words)
    return f'<div class="marquee" aria-label="Technologies we work with"><ul class="marquee-track">{row}{row}</ul></div>'

def stat_bar(items):
    cells = "".join(f'<div class="stat"><b>{e(n)}</b><span>{e(l)}</span></div>' for n, l in items)
    return f'<section class="stat-bar" aria-label="At a glance"><div class="wrap stat-row">{cells}</div></section>'

CATALOG_STATS = [(str(len(C.CATEGORIES)), "service areas"), (str(sum(len(c[4]) for c in C.CATEGORIES)), "services"),
                 (str(len(C.ROLES)), "engineering roles"), (str(len(C.INDUSTRIES)), "industries")]

def tech_tabs(pid="stk"):
    tabs, panels = "", ""
    for i, (g, xs) in enumerate(C.STACK):
        k = f"{pid}-{i}"; sel = "true" if i == 0 else "false"
        tabs += f'<button class="svc-tab" role="tab" id="tab-{k}" aria-selected="{sel}" aria-controls="panel-{k}" tabindex="{0 if i == 0 else -1}">{e(g)}</button>'
        chips = "".join(f"<li>{e(x)}</li>" for x in xs)
        panels += f'<div class="svc-panel" role="tabpanel" id="panel-{k}" aria-labelledby="tab-{k}"{"" if i == 0 else " hidden"}><ul class="chips chips-lg">{chips}</ul></div>'
    return f'<div class="svc-tabs"><div class="svc-tablist" role="tablist" aria-label="Technology groups">{tabs}</div><div>{panels}</div></div>'

def tech_section(pid="stk"):
    return ('<section class="section" id="stack" aria-labelledby="stack-t"><div class="wrap"><div class="section-head" data-reveal><p class="eyebrow">Technology</p>'
            '<h2 id="stack-t">Yes, we work in your stack.</h2><p>We pick for your risk profile and your existing cloud, not for our familiarity.</p></div>' + tech_tabs(pid) + '</div></section>')

def mid_cta(h, p, label="Book a discovery call", href="/contact/"):
    return (f'<section class="mid-cta" aria-label="Call to action"><div class="wrap mid-cta-inner"><div><h2>{e(h)}</h2><p>{e(p)}</p></div>'
            f'<a class="btn btn-light" href="{href}">{e(label)}</a></div></section>')

def timeline(steps, h="How we deliver", eyebrow="Process"):
    li = "".join(f"<li><span class='tl-n'>{i+1:02d}</span><div><h3>{e(a)}</h3><p>{e(b)}</p></div></li>" for i, (a, b) in enumerate(steps))
    return (f'<section class="section" id="deliver" aria-labelledby="tl-t"><div class="wrap"><div class="section-head" data-reveal><p class="eyebrow">{e(eyebrow)}</p><h2 id="tl-t">{e(h)}</h2></div>'
            f'<ol class="timeline">{li}</ol></div></section>')

def feature_grid(items, h, eyebrow, pid="fg"):
    cards = "".join(f'<article class="feature-card"><span class="ic" aria-hidden="true"></span><h3>{e(a)}</h3><p>{e(b)}</p></article>' for a, b in items)
    return (f'<section class="section" aria-labelledby="{pid}-t"><div class="wrap"><div class="section-head" data-reveal><p class="eyebrow">{e(eyebrow)}</p><h2 id="{pid}-t">{e(h)}</h2></div>'
            f'<div class="feature-grid">{cards}</div></div></section>')

def lead_form(h="Tell us the problem.", p="We reply within one working day. NDA before anything detailed."):
    return ('<section class="section lead" id="contact-us" aria-labelledby="lead-t"><div class="wrap lead-grid"><div><p class="eyebrow">Get in touch</p>'
            f'<h2 id="lead-t">{e(h)}</h2><p>{e(p)}</p><ul class="lead-points"><li>Fixed price for agreed scope</li><li>NDA signed first</li><li>You own what we build</li></ul>'
            '<p class="lead-mail"><a href="mailto:info@tessaractsystems.com">info@tessaractsystems.com</a></p></div>'
            '<div class="contact-panel"><form class="contact-form" id="contact-form" method="post" action="https://api.web3forms.com/submit" novalidate>'
            '<input type="hidden" name="access_key" value="98857ebb-45d0-4898-80d8-465d72977e12">'
            '<input type="hidden" name="subject" value="New enquiry from tessaractsystems.com">'
            '<input type="hidden" name="from_name" value="Tessaract Systems website">'
            '<div class="hp-field" aria-hidden="true"><label for="f-botcheck">Leave this field empty</label><input id="f-botcheck" type="text" name="botcheck" tabindex="-1" autocomplete="off"></div>'
            '<div class="field"><label for="f-name">Name</label><input id="f-name" name="name" type="text" autocomplete="name" required></div>'
            '<div class="field"><label for="f-email">Work email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>'
            '<div class="field"><label for="f-stage">What do you need?</label><select id="f-stage" name="stage"><option value="">Not sure yet</option>'
            + "".join(f"<option>{e(c[2])}</option>" for c in C.CATEGORIES) + "<option>Hire engineers</option></select></div>"
            '<div class="field"><label for="f-message">Project details</label><textarea id="f-message" name="message" rows="4" required placeholder="What should it do, and what is in the way today?"></textarea></div>'
            '<p class="form-status" id="form-status" role="status" aria-live="polite"></p>'
            '<button class="btn btn-light" type="submit">Send message</button><p class="form-small">We only use your details to reply. No lists, no newsletters.</p></form></div></div></section>')

def hero_hire_picker():
    opts = "".join(f'<option value="/hire/{s}/">{e(n)}</option>' for s, n, d in C.ROLES)
    return ('<form class="role-picker" onsubmit="location.href=this.r.value;return false"><label for="rp">I need to hire</label>'
            f'<div><select id="rp" name="r">{opts}</select><button class="btn" type="submit">Hire now</button></div></form>')
