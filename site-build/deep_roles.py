# Long-form body copy for /hire/<role>/ pages.
DEEP = {
    "data-engineers": {
        "skills": ["Databricks and Delta Lake", "Snowflake modeling", "Microsoft Fabric lakehouses", "dbt models and tests", "Airflow orchestration", "Kafka streaming ingestion", "PostgreSQL and BigQuery tuning", "Data quality and reconciliation checks"],
        "evaluate": [
            ("Ask how they prove a migration is correct", "A good data engineer talks about row counts, checksums, column-level comparisons and a sign-off process before cutover. Be wary of anyone who says the new numbers simply look right."),
            ("Give them a messy source and a deadline", "Hand over a sample extract with duplicates, late records and changed column types. Watch whether they ask about the business meaning of the data before writing any transformation."),
            ("Probe how they handle failed pipeline runs", "Ask what happens when a job fails halfway through. Strong answers cover idempotent loads, retries, alerting and a clear way to backfill without double counting."),
            ("Review a model they designed", "Ask them to walk through a warehouse model they built and why the grain was chosen. They should be able to explain trade-offs in naming, history tracking and cost, not just draw tables."),
        ],
        "scenarios": [
            "Moving a reporting workload from an aging on-premises database into Snowflake or Databricks, with side-by-side reconciliation so finance and operations can trust the new numbers before the old system is switched off.",
            "Replacing a tangle of scheduled scripts and spreadsheets with orchestrated Airflow and dbt pipelines that have tests, alerts and documentation, so a failure is noticed in minutes by the people who own the data.",
            "Adding a streaming path with Kafka for events that currently arrive in nightly batches, while keeping the existing batch reports working until the business is ready to rely on the fresher data.",
        ],
        "intro": "Hiring a data engineer through Tessaract starts with an NDA, then a short call about the pipelines or platform you need. From there we either scope the work for an agreed fee, or place a named engineer on your project for a set number of days each week. They work in your cloud accounts and your repositories, so every model, job and document is yours from the first commit. We report in writing each week and hand over runbooks when the work ends.",
    },
    "ai-ml-engineers": {
        "skills": ["Python with scikit-learn and PyTorch", "Forecasting and classification models", "Feature engineering", "Model evaluation and error analysis", "MLOps and deployment on AWS, Azure or Google Cloud", "Drift and performance monitoring", "Agents with tool use and approval steps", "Experiment tracking and reproducibility"],
        "evaluate": [
            ("Ask how they judge a model good enough", "A capable ML engineer ties the metric to a business decision and compares against a simple baseline. Ask what error rate would make the model unusable for you, and how they would find out."),
            ("Have them critique a data split", "Give a scenario with time-ordered data and see whether they spot leakage. Engineers who have shipped models know how easily an optimistic score hides a broken split."),
            ("Ask what happens after deployment", "Listen for monitoring of inputs and outputs, a plan for retraining, and a rollback path. A model with no owner after launch is a liability, and they should say so."),
            ("Check they can say no to machine learning", "Describe a problem a rule or a query would solve. A good engineer will tell you plainly when a model is the wrong tool and propose the cheaper option."),
        ],
        "scenarios": [
            "Building a demand or churn forecasting model from your existing sales and usage data, comparing it against the current spreadsheet method, and deploying it behind an API with monitoring on the inputs it receives.",
            "Taking a data scientist's notebook that works on one laptop and turning it into a versioned, tested training pipeline that retrains on a schedule and records which data produced which model.",
            "Adding a classification step to an operations workflow, such as routing inbound documents or tickets, with a confidence threshold that sends uncertain cases to a person instead of guessing.",
        ],
        "intro": "When you hire an AI and ML engineer from Tessaract, we begin with an NDA and a conversation about the decision you want the model to support. We then agree on a fixed scope, or on dedicated days each week for a named engineer inside your team. Training code, features, evaluation sets and deployment scripts live in your repositories and your cloud account. You own every artifact, and we document how to retrain and monitor what we built.",
    },
    "llm-engineers": {
        "skills": ["Retrieval-augmented generation", "Embeddings and vector search", "OpenAI, Anthropic and Gemini APIs", "Azure OpenAI and Amazon Bedrock", "LangGraph agent workflows", "Model Context Protocol servers", "Evaluation sets and automated grading", "Guardrails, prompt injection defense and cost control"],
        "evaluate": [
            ("Ask how they would grade answers", "Strong LLM engineers build a question set with expected answers before tuning anything. Ask how they would score retrieval and generation separately, and how often they would rerun the set."),
            ("Probe retrieval before prompts", "Most poor answers come from poor retrieval. Ask how they would chunk your documents, handle tables and stale versions, and tell whether the right passage was found."),
            ("Ask about prompt injection and data exposure", "Give a scenario where a user pastes hostile text or asks for another customer record. They should describe permission checks outside the model, not just a firm instruction in the prompt."),
            ("Have them estimate and limit cost", "Ask how they would keep token spend predictable. Good answers include caching, smaller models for simple steps, context limits and logging cost per request."),
        ],
        "scenarios": [
            "Building a question-answering assistant over internal policies, contracts or manuals, with citations back to the source passage and a graded question set that shows whether each change improves or hurts answers.",
            "Designing an agent that drafts responses or updates records through tools, with a human approval step for anything that writes data and a full log of what the agent did and why.",
            "Auditing an existing chatbot prototype for cost, accuracy and safety, then adding evaluation, spend limits and input filtering before it is opened to more users.",
        ],
        "intro": "Hiring an LLM engineer through Tessaract begins with an NDA and a look at the documents, systems and questions involved. We then scope a defined build for an agreed fee, or provide a named engineer for a set number of days each week. Prompts, retrieval code, evaluation sets and infrastructure are committed to your repositories and run in your own cloud, so you are never tied to our tooling. You keep the roadmap and the decisions throughout.",
    },
    "python-developers": {
        "skills": ["FastAPI services", "Django and Django REST Framework", "PostgreSQL and SQLAlchemy", "Async programming and background workers", "pytest and test design", "Type hints with mypy", "Automation and integration scripts", "Packaging, Docker and dependency management"],
        "evaluate": [
            ("Read their code before you hear their pitch", "Ask for a small piece of work or a code sample and read it for naming, structure and tests. Readable code that a stranger can change safely is the best sign you can get."),
            ("Ask how they test integrations", "Good Python developers separate pure logic from network calls and know when to fake a dependency. Ask what they would test first in an integration that talks to a payment or ERP system."),
            ("Probe database habits", "Ask how they would find and fix a slow query and how they handle migrations on a live table. They should mention query plans, indexes and reversible changes."),
            ("Set a small, ambiguous task", "Give a short brief with a gap in it. The better engineers ask a question or state an assumption in writing instead of silently picking one."),
        ],
        "scenarios": [
            "Building a FastAPI service that exposes data from several internal systems through one documented interface, with authentication, input validation, tests and a deployment pipeline your own team can run.",
            "Replacing a pile of one-off scripts that move data between a CRM, a billing tool and a spreadsheet with a monitored job that retries failures and tells someone when it cannot finish.",
            "Taking over a Django application with little test coverage, adding tests around the riskiest paths, then upgrading framework and dependency versions without changing behavior users rely on.",
        ],
        "intro": "To hire a Python developer through Tessaract, we start with an NDA and a conversation about what you are building or fixing. We then agree either a fixed scope for an outcome, or a named developer for a set number of days each week alongside your team. The code goes straight into your repositories with tests and documentation, and it runs in your own accounts. We send a written update every week so you always know where things stand.",
    },
    "react-developers": {
        "skills": ["React with TypeScript", "Next.js app router and server rendering", "State and data fetching patterns", "Design-system component libraries", "Accessibility to WCAG guidelines", "Core Web Vitals and bundle analysis", "Testing with Playwright and Testing Library", "Dashboards and data tables"],
        "evaluate": [
            ("Open the app with a keyboard only", "Ask for a demo they built and tab through it without a mouse. Visible focus, sensible order and labeled controls show an engineer who builds for accessibility from the start."),
            ("Ask where state should live", "Give a form with server data, URL filters and local toggles. Good React developers can explain which state belongs on the server, in the URL or in the component, and why."),
            ("Have them diagnose a slow page", "Describe a dashboard that feels sluggish. They should reach for the profiler, network panel and bundle report before they suggest memoizing everything."),
            ("Review how they test the interface", "Ask what they test and what they leave alone. Strong answers favor tests that act like a user and a few end to end flows over hundreds of brittle snapshots."),
        ],
        "scenarios": [
            "Building an internal operations dashboard in Next.js that reads from your existing APIs, supports filtering and export, and respects the permissions of the person who is signed in.",
            "Turning a set of inconsistent screens into a shared component library with documented variants, so new pages are assembled from parts and look the same across the product.",
            "Improving a customer-facing page that loads slowly and fails accessibility checks, with measured changes to rendering, images and markup that you can verify before and after.",
        ],
        "intro": "Hiring a React or Next.js developer through Tessaract starts with an NDA and a walk through your product and design files. We then scope the interface work for an agreed fee, or place a named developer with you for a set number of days each week. Components, tests and build configuration go into your repositories as we work, and deployment runs in your own hosting account. You keep every decision about what ships and when.",
    },
    "dotnet-developers": {
        "skills": ["C# and ASP.NET Core", "Entity Framework Core", "Minimal APIs and Web API design", "Background services and queues", "Azure App Service, Functions and Service Bus", "Dynamics 365 and NetSuite extensions", "SQL Server performance tuning", "xUnit and integration testing"],
        "evaluate": [
            ("Ask how they structure an ASP.NET Core service", "Listen for clear separation between endpoints, business logic and data access, and for sensible use of dependency injection. Over-layered designs with no reason behind them are a warning."),
            ("Probe Entity Framework judgment", "Ask when they would drop to raw SQL and how they spot N+1 queries. Experienced developers know the framework well enough to see what query it is actually sending."),
            ("Ask about ERP and vendor API limits", "Describe an integration with a system that throttles requests and has patchy documentation. They should talk about retries, idempotency, logging and keeping a record of every call."),
            ("Check how they handle upgrades", "Ask about moving a service from an older .NET Framework version to current .NET. A good answer covers incremental steps, test coverage first and running both versions side by side where needed."),
        ],
        "scenarios": [
            "Building an ASP.NET Core API that sits between your ERP and a customer portal, with queued writes, retry handling and a log that finance can check when a record does not match.",
            "Extending Dynamics 365 or NetSuite with custom logic and integrations that keep to the platform rules, so vendor upgrades do not break your customizations or force emergency fixes later.",
            "Moving an older .NET Framework application to current .NET in stages, adding tests as each part moves, and deploying the result to Azure with a repeatable pipeline.",
        ],
        "intro": "When you hire a .NET developer through Tessaract, the first step is an NDA and a conversation about your services and the systems they touch. We then propose a fixed scope, or a named developer for an agreed number of days each week working with your team. Source code, configuration and deployment scripts live in your repositories and your Azure or other cloud account. You own everything delivered, and we leave documentation your own staff can follow.",
    },
    "node-developers": {
        "skills": ["Node.js with TypeScript", "REST and GraphQL API design", "WebSockets and server-sent events", "PostgreSQL and Redis", "Queues and background jobs", "Authentication with OAuth and JWT", "Node performance profiling", "Integration services with webhooks"],
        "evaluate": [
            ("Ask how they avoid blocking the event loop", "Describe a request that does heavy computation or reads a large file. They should explain worker threads, streaming or moving the work to a queue, and why it matters."),
            ("Have them design an API change safely", "Ask how they would rename a field that mobile apps already use. Look for versioning, deprecation notices and a plan that does not break existing clients."),
            ("Probe real-time failure modes", "Ask what happens to a WebSocket client when the connection drops and reconnects. Good answers cover resuming from the last event, duplicates and keeping the server from holding dead sessions."),
            ("Read their error handling", "Look at how a code sample deals with a failed call to a third party. Timeouts, structured logs and clear error responses show someone who has run services in production."),
        ],
        "scenarios": [
            "Building a TypeScript API that unifies several internal and vendor systems behind one interface, with validation, authentication, rate limiting and logs that make a failing request easy to trace.",
            "Adding live updates to an existing application, such as order status or dashboard figures, using WebSockets with reconnection handling and a fallback for clients that cannot hold a connection.",
            "Writing webhook receivers and background workers that process events from payment, CRM or shipping systems exactly once, even when the sender retries or delivers messages out of order.",
        ],
        "intro": "Hiring a Node.js developer through Tessaract starts with an NDA and a conversation about the services you run or plan to build. We then scope the work for an agreed fee, or provide a named developer for a set number of days each week inside your team. Code, tests and deployment configuration go into your repositories as the work proceeds, and services run in your own cloud account. We report weekly in writing and you keep control of priorities.",
    },
    "java-developers": {
        "skills": ["Java 17 and 21", "Spring Boot and Spring Cloud", "JPA and Hibernate", "Kafka and message-driven design", "REST and SOAP integrations", "Maven and Gradle builds", "JUnit and integration testing", "Legacy modernization and refactoring"],
        "evaluate": [
            ("Ask about a legacy system they improved", "Strong Java developers can describe how they made a risky change safely, usually by adding tests around existing behavior first. Ask what they would refuse to touch without them."),
            ("Probe Spring beyond the annotations", "Ask how a request moves through the framework and how transactions behave. Developers who know the internals diagnose odd bugs faster than those who copy configuration."),
            ("Discuss messaging and failure", "Describe a consumer that crashes halfway through a batch. Look for idempotent handlers, dead letter handling and a clear view of what has been processed."),
            ("Ask how they read a performance problem", "Give a service with rising latency. They should reach for thread dumps, garbage collection logs and database metrics, and form a hypothesis before changing code."),
        ],
        "scenarios": [
            "Building Spring Boot services that connect your core system with partner and customer platforms, using Kafka or queues so a slow downstream system does not stop the rest of the workflow.",
            "Wrapping an aging monolith with tests and a stable API layer, then moving one capability at a time into separate services without a risky big-bang cutover.",
            "Upgrading an application from an old Java version and unsupported libraries to a current release, resolving dependency conflicts and confirming behavior is unchanged with automated tests.",
        ],
        "intro": "Hiring a Java developer through Tessaract begins with an NDA and a discussion of the systems involved, including the older parts nobody wants to touch. We then agree a fixed scope for a defined outcome, or a named developer for a set number of days each week. Code and build files go into your repositories as we work, and deployment runs in your environment. You own everything delivered, and we document the decisions behind it.",
    },
    "cloud-devops-engineers": {
        "skills": ["Terraform modules and state management", "AWS, Azure and Google Cloud", "Kubernetes and Docker", "GitHub Actions pipelines", "Secrets and identity management", "Observability with logs, metrics and traces", "Cloud cost review and tagging", "Backup, recovery and incident runbooks"],
        "evaluate": [
            ("Ask how they would rebuild from nothing", "A capable engineer describes bringing up an environment from code alone, including networking and secrets. If the answer depends on someone remembering console clicks, the setup is fragile."),
            ("Review a pipeline they wrote", "Look for fast feedback, caching, separate stages for test and deploy, and a way to roll back. A pipeline nobody dares to change is a sign of poor design."),
            ("Ask how they handle a bill that jumped", "Good answers start with tagging, cost reports by service and finding the specific resource, then fixing the cause rather than only turning things off."),
            ("Probe their approach to access", "Ask how they decide who can reach production. Least privilege, short-lived credentials and audit logs are the answers you want, not shared admin accounts."),
        ],
        "scenarios": [
            "Describing your existing cloud environment in Terraform so it can be reviewed, reproduced and changed through pull requests instead of manual edits in a console.",
            "Building a pipeline that tests, builds and deploys your application to Kubernetes or a managed service, with automatic rollback and a record of what version is running where.",
            "Reviewing a cloud bill service by service, tagging resources by owner, removing idle capacity and setting alerts so an unexpected increase is noticed within days rather than at month end.",
        ],
        "intro": "Hiring a cloud and DevOps engineer through Tessaract starts with an NDA and a review of how you build and run software today. We then agree a fixed scope, such as an infrastructure rebuild or a pipeline, or a named engineer for a set number of days each week. All code, state and documentation sit in your repositories and your own cloud accounts, with access granted to us and removed when we finish. You keep ownership throughout.",
    },
    "mobile-developers": {
        "skills": ["Swift and SwiftUI", "Kotlin and Jetpack Compose", "React Native with TypeScript", "Flutter and Dart", "Offline storage and sync", "Push notifications", "App Store and Google Play release process", "Crash reporting and analytics"],
        "evaluate": [
            ("Ask to see a shipped app", "Install something they built and use it on a poor connection. Smooth scrolling, sensible loading states and graceful failure tell you more than any resume."),
            ("Probe native versus cross-platform judgment", "Ask when they would choose React Native or Flutter over separate native apps. A good developer weighs your team, device features and long-term upkeep, not personal preference."),
            ("Discuss offline behavior", "Describe a field worker who loses signal mid-task. They should explain local storage, queued writes and how conflicts are resolved when the device reconnects."),
            ("Ask about the release process", "Request an account of a rejected submission or a bad release. Experienced developers know store review rules, staged rollouts and how to pull back a faulty build."),
        ],
        "scenarios": [
            "Building a first version of a customer app in React Native or Flutter that talks to your existing APIs, with sign-in, push notifications and a release path to both app stores.",
            "Creating a field-service app that works without signal, stores tasks locally, uploads photos and notes when a connection returns, and resolves edits made on both sides.",
            "Taking over a neglected app that crashes on newer devices, updating dependencies and operating system targets, adding crash reporting, and clearing the backlog of store review issues.",
        ],
        "intro": "To hire a mobile developer through Tessaract, we begin with an NDA and a discussion of your users, devices and existing back end. We then agree a fixed scope for an app or release, or place a named developer with your team for a set number of days each week. Source code, signing configuration and build scripts are handed to you, and store accounts stay in your name. You own the app and decide what ships.",
    },
    "security-engineers": {
        "skills": ["Web application and API testing", "Cloud configuration review", "Threat modeling", "Secure code review", "Dependency and container scanning", "Identity and access hardening", "Logging, detection and alerting", "Remediation tracking and retesting"],
        "evaluate": [
            ("Ask how they scope and report a test", "A careful tester agrees rules of engagement first and writes findings you can act on. Ask for a sample report with the identifying details removed and judge whether a developer could fix from it."),
            ("Have them rank findings by real risk", "Give a list of issues and ask which to fix first. Good engineers consider exploitability, exposure and business impact instead of sorting purely by scanner severity."),
            ("Probe how they review code", "Ask what they look for in an authentication flow or file upload handler. Concrete answers about session handling, authorization checks and input validation show hands-on experience."),
            ("Ask how they know a fix worked", "Listen for retesting, regression checks and monitoring. A finding closed without verification is only a claim."),
        ],
        "scenarios": [
            "Testing a customer-facing web application and its APIs for access control flaws, injection and session problems, then delivering a prioritized list with reproduction steps and suggested fixes.",
            "Reviewing a cloud environment for open storage, broad permissions and missing logging, and working with your engineers to tighten settings without interrupting the services your customers and staff depend on every day.",
            "Setting up logging and alerting so unusual sign-ins and privilege changes are noticed by your team, and writing a short incident procedure that tells staff who to call and what to preserve.",
        ],
        "intro": "Hiring a security engineer through Tessaract begins with an NDA before any detail about your systems is shared. We then agree in writing what may be tested, when and how findings will be handled, and scope the work for a fixed fee or dedicated days each week. Reports, scripts and configuration changes are delivered to you and stay yours. We retest fixes where agreed, so findings are closed on evidence.",
    },
    "ui-ux-designers": {
        "skills": ["User interviews and usability testing", "Journey and flow mapping", "Wireframes and interactive prototypes", "Figma component libraries", "Design systems and tokens", "Accessibility and color contrast", "Information architecture", "Handoff and design review with engineers"],
        "evaluate": [
            ("Ask for one case, problem to result", "A good designer explains who the users were, what they learned and what they changed because of it. Be cautious of portfolios that show only polished screens."),
            ("Give a rough brief and watch the questions", "Describe a vague workflow problem. The strongest designers ask about users, constraints and how success will be recognized before they sketch."),
            ("Review how they handle edge cases", "Ask for empty states, errors and long text in a prototype. Designers who think past the ideal screen save your developers many questions later."),
            ("Check they can work with engineers", "Ask how they hand off and what happens when a design is hard to build. They should describe shared components, annotated specs and willingness to adjust."),
        ],
        "scenarios": [
            "Interviewing and observing the people who use an internal tool, finding where they lose time, and redesigning the main workflow with a prototype that is tested with them before any code is written.",
            "Auditing a product whose screens have drifted apart, then building a component library and style rules in Figma that your developers can implement consistently across every screen and release.",
            "Designing the onboarding and first-use flow for a new product, testing it with real users, and revising it based on where they hesitate or give up.",
        ],
        "intro": "Hiring a UI and UX designer through Tessaract starts with an NDA and a conversation about your product, your users and what is not working. We then scope a defined piece of design work for an agreed fee, or place a named designer with your team for a set number of days each week. Research notes, files and component libraries are delivered to you and stay yours. The designer works alongside your engineers so decisions turn into shipped screens.",
    },
}
