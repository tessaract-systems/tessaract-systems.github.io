"""Page copy. Original wording, no client names, no metrics, no certifications claimed."""

# New hubs. Keyed by category slug in catalog.CATEGORIES.
HUBS = {
"mobile": dict(
 path="/services/mobile-app-development/", title="Mobile App Development", eyebrow="Mobile app development",
 meta="iOS, Android and cross-platform apps built by a senior team: fixed scope, secure by default, and the code is yours. Book a call.",
 h1="Mobile apps your customers keep installed.",
 lede="Most apps are deleted within days. The ones that stay solve one job quickly, work on a bad connection and respect the platform. We design and build them, then support them after launch.",
 proof=["Native and cross-platform", "Fixed scope, agreed up front", "You own the code and the store accounts"],
 build_intro="From a first release to an app with a real user base and an on-call rota.",
 caps={
  "ios": "Native Swift and SwiftUI apps that follow Apple's design and review rules, so the release goes through on the first submission far more often than not.",
  "android": "Native Kotlin apps tested across screen sizes, OS versions and the cheaper devices your customers really carry.",
  "cross-platform": "React Native or Flutter where one codebase serves both stores, and an honest answer when native is the better choice.",
  "commerce": "Ordering, catalogue, tracking and fulfilment apps wired into your existing stock, pricing and payment systems rather than a parallel copy of them.",
  "payments": "Wallets, payment flows and money-movement apps with strong authentication, audit trails and the controls your processor and regulator expect.",
  "field": "Offline-first tools for engineers, drivers and inspectors: capture without signal, sync without conflicts, and hand off to the back office cleanly.",
 },
 how_head="How we build mobile", how_sub="Four habits that decide whether an app survives its second year.",
 how=[("Design before code","A clickable prototype is tested with real users before engineering starts, because changing a screen is cheaper than changing a codebase."),
      ("Built for bad networks","Loading states, retries and offline behaviour are part of the first release, not a later fix."),
      ("Release engineering from day one","Automated builds, staged rollouts and crash reporting, so a bad release is caught by ten users and not ten thousand."),
      ("Security as a default","Secure storage, certificate pinning where it is warranted, and dependency scanning on every build.")],
 stack=[("Native","Swift, SwiftUI, Kotlin, Jetpack Compose"),("Cross-platform","React Native, Flutter"),("Backend","Python, TypeScript, .NET, PostgreSQL"),
        ("Delivery","GitHub Actions, Fastlane, TestFlight, Firebase App Distribution"),("Quality","Crash reporting, analytics, automated UI tests")],
 cta_h="Have an app in mind?", cta_p="Tell us who it is for and what it replaces. We will say whether it needs to be an app at all.",
 faq=[("Native or cross-platform?","Native when performance, device features or platform polish decide the product. Cross-platform when speed to market and one team matter more. We will recommend one and show the trade-off."),
      ("Who owns the code and the store accounts?","You do. The developer and store accounts are created under your organisation and the code, assets and documentation are yours once paid for."),
      ("Do you maintain the app after launch?","Yes, on a monthly retainer with 30 days' notice, or we hand it over fully documented to your own team.")]),

"security": dict(
 path="/services/cybersecurity/", title="Cybersecurity Services", eyebrow="Cybersecurity",
 meta="Security consulting, risk assessments, penetration testing and monitoring from a senior engineering team. Findings ranked by what they would cost you.",
 h1="Find the weakness before someone else does.",
 lede="Security work fails when it produces a 200-page report nobody acts on. We test, rank what we find by the damage it could do and give your engineers a short list in the order to fix it.",
 proof=["Findings ranked by business impact", "Written report with reproduction steps", "Retest after fixes"],
 build_intro="Assessment, testing and ongoing monitoring, scoped to the size of your risk.",
 caps={
  "consulting": "A practical security programme for a company without a security team: policies that people follow, the controls worth buying first and a roadmap you can fund.",
  "risk-assessment": "A structured look at your systems, data and suppliers that ranks what could go wrong by likelihood and cost, so budget follows risk and not fear.",
  "penetration-testing": "Authorised attacks on your applications, APIs and infrastructure, with proof of what was reachable and a written report your developers can reproduce.",
  "vulnerability-assessment": "Systematic scanning of your estate, with the noise removed and the remainder prioritised, so the patch queue has an order.",
  "endpoint": "Hardening and monitoring for laptops, servers and mobile devices: configuration baselines, patching, and detection that does not drown your team in alerts.",
  "monitoring": "Log collection, alerting and triage so suspicious activity is seen when it happens, with runbooks for what to do next.",
  "threat-detection": "Detection rules and threat-intelligence feeds tuned to the attacks aimed at your industry, rather than a generic rule set.",
 },
 how_head="How we work", how_sub="Four rules for security work you can act on.",
 how=[("Scope and rules of engagement in writing","Nothing is tested without written authorisation, an agreed scope and named contacts for when something breaks."),
      ("Ranked, not listed","Every finding carries the business impact, the evidence and the fix. The top five matter more than the other fifty."),
      ("We retest","After you fix, we check the fix. A finding is closed when it is verified, not when a ticket says so."),
      ("Confidential by default","NDA first. Findings go only to the people you name, over channels you approve.")],
 stack=[("Testing","OWASP methodology, Burp Suite, Nmap, Metasploit, custom scripts"),("Cloud posture","AWS, Azure and Google Cloud configuration reviews"),
        ("Monitoring","SIEM platforms, log pipelines, alerting"),("Frameworks","OWASP ASVS and Top 10, CIS benchmarks, NIST CSF as a reference")],
 cta_h="Want to know where you are exposed?", cta_p="Start with a scoped assessment. You get the short list, in order.",
 faq=[("Are you certified or audited?","We do not claim a security certification we have not been awarded. If your procurement requires a specific one, tell us on the first call so you hear our position before anything is signed."),
      ("Will testing disrupt our systems?","Testing is agreed in advance, scheduled around your business and stopped on request. Higher-risk techniques are discussed first."),
      ("Do you fix what you find?","Yes if you want us to. We can fix, advise your team through the fix, or hand over a report and retest afterwards.")]),

"emerging": dict(
 path="/services/blockchain-iot/", title="Blockchain & IoT Development", eyebrow="Blockchain & IoT",
 meta="Blockchain, smart-contract and IoT engineering done only where the technology earns its place. Devices, gateways, data platforms and ledgers.",
 h1="Connected devices and ledgers, where they earn their place.",
 lede="Both technologies are routinely applied to problems that a database would solve. We start by asking whether you need them, and build carefully when you do.",
 proof=["We tell you when you do not need it", "Security reviewed before launch", "You own the code and keys"],
 build_intro="Hardware-adjacent and ledger-based systems, with the data engineering around them.",
 caps={
  "blockchain": "Smart contracts, token systems and integrations with existing platforms, built with independent review before anything holds value.",
  "iot": "Device firmware coordination, gateways, secure provisioning and the messaging layer that moves telemetry from the field to the cloud.",
  "integration-iot": "Telemetry stored and queryable at scale, with alerting, dashboards and the history needed to spot a failing device before it fails.",
 },
 how_head="How we approach it", how_sub="Four questions we ask before writing a line.",
 how=[("Do you need this at all?","A shared database often beats a ledger and a plain webhook often beats a device fleet. We say so."),
      ("Who holds the keys?","Key management and device identity are designed first, because they are the hardest things to retrofit."),
      ("What happens offline?","Devices lose signal and nodes lose consensus. Behaviour in failure is specified, not discovered."),
      ("Who reviews it?","Contracts and firmware get independent review before they hold value or control hardware.")],
 stack=[("Ledgers","Ethereum and EVM chains, Solidity, Hardhat"),("IoT messaging","MQTT, AWS IoT Core, Azure IoT Hub"),("Data","Time-series stores, Kafka, PostgreSQL"),("Cloud","AWS, Azure, Terraform")],
 cta_h="Not sure it needs a blockchain or a sensor?", cta_p="That is the right place to start. We will tell you honestly.",
 faq=[("Do you build hardware?","No. We build the software around devices: gateways, provisioning, telemetry and the cloud side. Hardware is a partner's job."),
      ("Will you recommend a blockchain for our use case?","Only if it solves something a database cannot. Most business processes do not need one and we will say so."),
      ("Who owns the smart contracts and keys?","You do. Keys are generated and held by you, never by us.")]),

"design": dict(
 path="/services/design-cx/", title="UI/UX Design & CX Optimisation", eyebrow="UI/UX design & CX",
 meta="Product design, user research, design systems and customer-experience optimisation, handed to engineers in a form they can build.",
 h1="Interfaces and journeys people can use without a manual.",
 lede="Good design is mostly removing the reasons customers give up. We research where they get stuck, design the fix and hand developers something they can build.",
 proof=["Research before screens", "Design systems developers can use", "Prototypes tested with real users"],
 build_intro="Design that sits next to engineering, not in a separate silo.",
 caps={
  "ui-ux": "User research, flows, wireframes and visual design for web and mobile products, tested with real users before a developer is involved.",
  "cx": "A review of the whole customer journey, from first click to support ticket, to find where people drop out, and a ranked list of fixes.",
  "design-systems": "Reusable components, tokens and written rules so a product stays consistent as the team grows, and so design and code share one vocabulary.",
 },
 how_head="How we work", how_sub="Four habits that keep design useful.",
 how=[("Talk to users first","Interviews and session recordings shape the brief, not assumptions in a meeting room."),
      ("Prototype and test","A clickable prototype goes in front of real people before engineering starts."),
      ("Design for the build","Components are named and specified the way developers will implement them."),
      ("Measure afterwards","We agree how success will be seen in the data before launch, and look afterwards.")],
 stack=[("Design","Figma, FigJam, design tokens"),("Research","User interviews, usability testing, session analytics"),("Front end","React, Next.js, accessible components (WCAG 2.2 AA as a target)")],
 cta_h="Is the product harder to use than it should be?", cta_p="Show us where customers get stuck. We will start there.",
 faq=[("Do you design only, or also build?","Either. Many clients take the design to their own developers; others have us build it with the same team."),
      ("Can you work from our existing brand?","Yes. We work within your brand and extend it into a usable component library."),
      ("How do you measure CX improvements?","We agree the measures first: completion rate, time to complete, support contacts about the flow. We read them before and after.")]),
}

# Capabilities appended to the existing three hubs (anchor -> (h3, description)).
EXTRA_CAPS = {
 "/services/ai-engineering/": [
  ("llm","LLM & generative AI development","Models fitted to your data and tasks, with retrieval, guardrails and a graded question set, so quality is measured instead of assumed."),
  ("ai-product","AI product development","From a first prototype to a product people rely on: the interface, the evaluation harness and the operations around the model."),
 ],
 "/services/data-engineering/": [
  ("big-data","Big data engineering","Pipelines and storage for volumes and speeds that ordinary databases cannot handle, designed with the cost curve in mind."),
  ("data-collection","Data collection & scraping","Structured data from the open web, documents and messy sources, gathered within the terms and laws that apply to it."),
 ],
 "/services/software-cloud/": [
  ("product-engineering","Product & MVP development","A first version that proves the idea quickly and is built so the second version is an upgrade, not a rewrite."),
  ("modernisation","Application modernisation","Move a legacy system forward in slices, keeping the business running, instead of a big-bang rewrite that slips a year."),
 ],
}

# Existing hub h3 -> anchor id
EXISTING_ANCHORS = {
 "Agents & multi-agent systems":"agents","RAG & enterprise search":"rag","Voice & conversational AI":"conversational",
 "Document intelligence":"document-intelligence","Process automation":"automation","Copilots for your teams":"copilots",
 "Data platforms & lakehouses":"platforms","Platform migrations":"migrations","Batch & streaming pipelines":"pipelines",
 "Semantic layers & metric definitions":"semantic-layers","Business intelligence & self-serve":"bi","Forecasting & machine learning":"ml",
 "Custom applications":"custom-applications","APIs & services":"apis","ERP builds & extensions":"enterprise",
 "System integration":"integration","Cloud architecture":"cloud","Cost engineering":"cost","Reliability & operations":"support",
}

HIRE_MODELS = [
 ("A scoped workload","You describe an outcome with an end. We agree what done means, fix the price and deliver it. The right fit for a migration, a pipeline backlog or a feature."),
 ("Dedicated capacity","A named senior engineer who knows your systems, for a set number of days each week, on a monthly arrangement with 30 days' notice."),
 ("A short assessment first","Two weeks across your systems and the work, ending in a ranked plan and an honest estimate. Free, one per company, yours to keep."),
]
