"""Single source of truth for the site's service taxonomy.

Drives the mega-menu, footer, hub pages, homepage tabs, industries and hire pages, so a service
is named and linked once. Copy here is original and written in Tessaract's voice. It makes no
claim about past clients, project counts, awards or results: we are under NDA and do not publish
numbers. Stack and capability lists for mobile, security, blockchain and design are NEW claims
the owner asked for; engineering must confirm them before launch (see site-build/README.md).
"""

# (slug, hub page path, hub label, tagline, [(anchor, label, one-line)])
CATEGORIES = [
 ("ai", "/services/ai-engineering/", "AI engineering & automation",
  "Agents, LLMs and document intelligence that survive real users.", [
   ("agents", "Agentic AI & multi-agent systems", "Agents that use tools, check their work and stop to ask."),
   ("rag", "RAG & enterprise search", "Answers grounded in your own documents, with sources."),
   ("llm", "LLM & generative AI development", "Models fitted to your data, guarded and evaluated."),
   ("conversational", "Chatbots & conversational AI", "Chat and voice assistants that hand over cleanly."),
   ("document-intelligence", "Computer vision & document AI", "Read invoices, forms, scans and images into clean data."),
   ("automation", "Process automation", "The repetitive reading and typing, done and audited."),
   ("copilots", "Copilots for your teams", "Assistants inside the tools your people already use."),
   ("ai-product", "AI product development", "From first prototype to a product users rely on."),
 ]),
 ("data", "/services/data-engineering/", "Data engineering & analytics",
  "The foundation your reports and your agents both stand on.", [
   ("platforms", "Data platforms & lakehouses", "One governed place for the data that matters."),
   ("migrations", "Platform migrations", "Move without losing a quarter of reporting."),
   ("pipelines", "Batch & streaming pipelines", "Reliable data in motion, monitored."),
   ("semantic-layers", "Semantic layers & metrics", "One definition of every number."),
   ("bi", "Business intelligence", "Self-serve dashboards people trust."),
   ("ml", "Forecasting & machine learning", "Models in production, not in notebooks."),
   ("big-data", "Big data engineering", "Volume and velocity handled without drama."),
   ("data-collection", "Data collection & scraping", "Structured data from the open web and messy sources."),
 ]),
 ("software", "/services/software-cloud/", "Software, cloud & integration",
  "The systems around the data, built to the same standard.", [
   ("custom-applications", "Custom software development", "Software shaped to how you actually work."),
   ("product-engineering", "Product & MVP development", "A first version that can survive its second."),
   ("modernisation", "Application modernisation", "Replace the legacy system without a big-bang."),
   ("enterprise", "Enterprise software & ERP", "ERP builds, extensions and the integrations around them."),
   ("apis", "APIs & services", "Documented services other teams can build on."),
   ("integration", "System integration", "CRM, ERP, finance and support talking to each other."),
   ("cloud", "Cloud architecture & consulting", "Landing zones, cost and reliability, done properly."),
   ("support", "Technical support & maintenance", "Someone who knows the system answers the pager."),
 ]),
 ("mobile", "/services/mobile-app-development/", "Mobile app development",
  "Apps your customers and field teams actually keep installed.", [
   ("ios", "iOS app development", "Native Swift apps built to Apple's standards."),
   ("android", "Android app development", "Native Kotlin apps across the device range."),
   ("cross-platform", "Cross-platform apps", "One codebase for both stores where it fits."),
   ("commerce", "Commerce & delivery apps", "Ordering, tracking and fulfilment in your customer's hand."),
   ("payments", "Payment & fintech apps", "Money movement with the controls it demands."),
   ("field", "Field & operations apps", "Offline-capable tools for people away from a desk."),
 ]),
 ("security", "/services/cybersecurity/", "Cybersecurity",
  "Find the weakness before someone else does.", [
   ("consulting", "Cybersecurity consulting", "A practical security programme sized to your risk."),
   ("risk-assessment", "Security risk assessment", "What could go wrong, ranked by what it would cost."),
   ("penetration-testing", "Penetration testing", "Attack your own systems first, with a written report."),
   ("vulnerability-assessment", "Vulnerability assessment", "A prioritised list of what to fix and in what order."),
   ("endpoint", "Endpoint security", "Laptops, servers and devices that stay defended."),
   ("monitoring", "Security monitoring & operations", "Watch the logs so you do not have to."),
   ("threat-detection", "Threat intelligence & detection", "Know what is aimed at you."),
 ]),
 ("emerging", "/services/blockchain-iot/", "Blockchain & IoT",
  "Connected devices and ledgers, where they earn their place.", [
   ("blockchain", "Blockchain development", "Ledgers and smart contracts, only where a ledger helps."),
   ("iot", "IoT development", "Devices, gateways and the data they send home."),
   ("integration-iot", "IoT data platforms", "Telemetry stored, queryable and alerting."),
 ]),
 ("design", "/services/design-cx/", "UI/UX design & CX",
  "Interfaces and journeys people can use without a manual.", [
   ("ui-ux", "UI/UX design", "Research, flows and a design system developers can build from."),
   ("cx", "CX optimisation", "Find where customers get stuck and fix it."),
   ("design-systems", "Design systems", "Components and rules, so the product stays consistent."),
 ]),
]

INDUSTRIES = [
 ("fintech", "Fintech & financial services", "Payments, reconciliation, risk data and customer apps.",
  ["Reconciliation and reporting pipelines", "Document intake for onboarding and underwriting", "Customer-facing apps with strong audit trails"]),
 ("retail", "Retail & e-commerce", "Catalogue data, feeds and assistants that sell.",
  ["Product data and feed pipelines", "Assistants grounded in catalogue and stock", "Demand forecasting at SKU level"]),
 ("logistics", "Logistics & freight", "Quotes, documents and rates handled before the booking is lost.",
  ["Rate-sheet and quote automation", "Cross-checked shipping documents", "Visibility dashboards across carriers"]),
 ("manufacturing", "Manufacturing & distribution", "Orders, quotes and forecasts without the retyping.",
  ["Purchase-order to ERP automation", "Quote drafting with margin rules", "Planning and forecasting models"]),
 ("energy", "Energy & utilities", "Telemetry, forecasting and field operations.",
  ["Sensor and meter data platforms", "Load and demand forecasting", "Field-service mobile apps"]),
 ("real-estate", "Real estate & property", "Listings, documents and tenant-facing apps.",
  ["Listing and lease document processing", "Portfolio reporting", "Tenant and agent portals"]),
 ("education", "Education & e-learning", "Platforms, analytics and learning assistants.",
  ["Learning platforms and integrations", "Student-outcome analytics", "Course assistants that cite their sources"]),
 ("travel", "Travel & hospitality", "Booking systems, pricing data and guest-facing apps.",
  ["Booking and inventory integrations", "Pricing and demand analytics", "Guest apps and assistants"]),
]

# Roles for the "hire a team" pages. We take scoped workloads or dedicated capacity;
# we never quote a bench or a team size that does not exist.
ROLES = [
 ("data-engineers", "Data engineers", "Pipelines, platforms and migrations."),
 ("ai-ml-engineers", "AI & ML engineers", "Models and agents in production."),
 ("llm-engineers", "LLM & generative AI engineers", "Retrieval, agents, evaluation and guardrails."),
 ("python-developers", "Python developers", "Services, data tooling and automation."),
 ("react-developers", "React & Next.js developers", "Web applications and dashboards."),
 ("dotnet-developers", ".NET developers", "ASP.NET Core services and ERP extensions."),
 ("node-developers", "Node.js developers", "APIs and real-time services."),
 ("java-developers", "Java developers", "Enterprise services and integrations."),
 ("cloud-devops-engineers", "Cloud & DevOps engineers", "Infrastructure as code, CI/CD and cost."),
 ("mobile-developers", "Mobile app developers", "iOS, Android and cross-platform."),
 ("security-engineers", "Security engineers", "Testing, hardening and monitoring."),
 ("ui-ux-designers", "UI/UX designers", "Research, flows and design systems."),
]

# Honest stack list. Existing lists come from the live service pages. New groups are marked TODO-CONFIRM in the README.
STACK = [
 ("AI & models", ["OpenAI", "Anthropic", "Google Gemini", "Mistral", "Llama", "Azure OpenAI", "Amazon Bedrock", "LangGraph", "MCP"]),
 ("Data platforms", ["Databricks", "Snowflake", "Microsoft Fabric", "BigQuery", "Redshift", "PostgreSQL", "dbt", "Airflow", "Kafka"]),
 ("Languages & frameworks", ["Python", "TypeScript", "C# / .NET", "Java", "Go", "React", "Next.js", "Node.js", "FastAPI", "Django"]),
 ("Cloud & DevOps", ["AWS", "Microsoft Azure", "Google Cloud", "Terraform", "Docker", "Kubernetes", "GitHub Actions"]),
 ("Mobile", ["Swift", "Kotlin", "React Native", "Flutter"]),
 ("Integration", ["Salesforce", "Dynamics 365", "NetSuite", "SAP", "HubSpot", "Zendesk"]),
]
