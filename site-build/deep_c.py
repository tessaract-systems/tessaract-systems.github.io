"""Extra body copy for security, emerging and design services."""
DEEP = {
'consulting': {
 'involved': [
  ('Understand the business and its exposure', 'We start by learning what you sell, which systems hold money or customer data, and who can reach them. Security advice only makes sense against that picture. We interview owners of the main systems, not only the IT team, and write down what we find.'),
  ('Review current controls and gaps', 'We compare what is in place today with a recognised framework such as the NIST Cybersecurity Framework or the CIS Controls, used as a checklist rather than a goal. Access management, backups, patching, logging and incident handling are reviewed in practice, not just on paper.'),
  ('Build a prioritised security roadmap', 'Findings become a short list of actions ordered by risk reduced against effort. Each item has an owner, a plain description and a clear definition of done. Items that are cheap and effective come first, and the rest are sequenced so the plan fits your budget and team.'),
  ('Help the team carry it out', 'A plan on a shelf protects nothing. We can write policies, configure tools, train staff and sit alongside your engineers while the first changes land, then hand over so your team can run it without us.')],
 'mistakes': [
  ('Buying tools before defining the risks', 'A new product feels like progress, but it often covers one threat while a bigger one stays open. We agree what you are protecting first, then choose tools that match.'),
  ('Treating security as an annual audit', 'A report written once a year is out of date within months as systems and staff change. We build small recurring habits, such as access reviews and patch checks, that keep the position current.'),
  ('Leaving it to IT alone', 'Many of the worst gaps sit in finance, HR and product decisions, not in the network. We involve those owners so the plan reflects how the company really works.')],
 'who': 'Cybersecurity consulting suits companies that have grown past informal security but have no full-time security lead. The trigger is usually a customer questionnaire, an insurance renewal, a near miss or a board question nobody can answer with confidence. You want an outside view that is practical, plain-spoken and sized to your company.'},
'risk-assessment': {
 'involved': [
  ('Scope the assets and systems', 'We agree what is in scope: applications, data stores, cloud accounts, vendors and the people who use them. An asset list with owners is built or corrected, because you cannot rate the risk to something nobody knows exists.'),
  ('Identify threats and weaknesses', 'For each asset we ask who might attack it, how, and which weaknesses make that easy. Inputs include architecture reviews, configuration checks, interviews and, where useful, scan results. We record how we reached each conclusion so it can be challenged.'),
  ('Rate likelihood and business impact', 'Each risk is scored on how likely it is and what it would cost you: downtime, lost data, contractual or regulatory trouble, recovery effort. We use a simple scale your leaders can read, and we explain the reasoning behind every score instead of hiding it in a formula.'),
  ('Deliver a ranked risk register', 'You receive a register ordered by priority, with a recommended treatment for each risk: fix, reduce, transfer through insurance, or knowingly accept. It is written so an executive can decide and an engineer can act.')],
 'mistakes': [
  ('Scoring everything as high', 'When every item is urgent, nothing gets done. We force a ranking so a small number of risks clearly come first.'),
  ('Ignoring third parties and suppliers', 'Many incidents start in a vendor, a contractor account or a shared tool. We include the suppliers that touch your data in the assessment.'),
  ('Producing a report nobody revisits', 'A risk register that is never updated becomes fiction. We set it up so owners can review and change it as the business changes.')],
 'who': 'A security risk assessment fits organizations that need to know where to spend a limited security budget. Typical triggers are a new product launch, a merger, a cloud migration, a customer or insurer asking for an assessment, or an incident elsewhere in your industry. It gives leaders an honest, ranked view instead of a long list of unrelated worries.'},
'penetration-testing': {
 'involved': [
  ('Agree scope and rules of engagement', 'Before any testing we write down what is in scope, what is off limits, when testing may happen and who to contact if something breaks. This protects your production systems and gives everyone clear authority for the work.'),
  ('Test like a real attacker', 'We probe web applications, APIs, networks or cloud configuration, combining automated tools with manual testing. Business logic flaws, broken access control and chained weaknesses are found by hand, not by a scanner alone.'),
  ('Prove impact without causing damage', 'When we find a weakness we show what it allows, such as reading another customer\'s records, using safe proof rather than destructive actions. This separates theoretical issues from ones that need fixing this week.'),
  ('Report, explain and retest', 'The written report lists each finding with evidence, severity, and clear steps to fix it. We walk your developers through it, then retest the fixes so you know they worked.')],
 'mistakes': [
  ('Testing too late to change anything', 'A test the week before launch leaves no time to fix findings. We suggest testing while changes are still cheap to make.'),
  ('Confusing a scan with a penetration test', 'A scanner reports known issues but cannot reason about how your application is meant to behave. A penetration test adds a person who tries to misuse it.'),
  ('Filing the report and never retesting', 'Fixes are often partial or introduce a new problem. Retesting confirms the issue is actually closed.')],
 'who': 'Penetration testing is sought by companies shipping a web or mobile product, handling customer data, or answering a customer security questionnaire that asks for independent testing. The trigger is often a launch, a major release, a cloud change or a request from a buyer. You want to find the holes yourself before someone else does.'},
'vulnerability-assessment': {
 'involved': [
  ('Build an accurate asset inventory', 'Scanning is only as good as the list of what exists. We identify servers, containers, cloud resources, endpoints and applications, including forgotten ones, so coverage gaps are visible.'),
  ('Scan and verify the results', 'We run authenticated scans of hosts, applications and cloud configuration, then check the output by hand. This removes false positives that waste engineering time and catches findings the tool misread.'),
  ('Prioritize by real exposure', 'A raw list of thousands of issues is not usable. We rank by severity, whether the system faces the internet, whether an exploit is known and what the system holds, so the urgent few stand out.'),
  ('Set up a repeatable fix process', 'We hand over a clear remediation list with owners and suggested fixes, plus a schedule for rescanning. The aim is a routine your team repeats, not a one-off document.')],
 'mistakes': [
  ('Chasing scores instead of exposure', 'A high severity number on an isolated test server matters less than a medium one on a public login page. We weigh context, not just the score.'),
  ('Scanning only once', 'New vulnerabilities are published every week and your systems change daily. A single scan is stale quickly, so we set a recurring cadence.'),
  ('Dumping findings on engineers', 'Handing over an unfiltered export breeds resentment and gets ignored. We group findings by cause and give each team a short, actionable list.')],
 'who': 'A vulnerability assessment is for teams that run servers, cloud accounts or applications and cannot say with confidence what is unpatched. Common triggers are a compliance request, a customer asking for scan evidence, a newly disclosed flaw in software you use, or a growing estate nobody has fully mapped. It is a lighter, broader check than a penetration test.'},
'endpoint': {
 'involved': [
  ('Inventory every device', 'We list laptops, desktops, servers and mobile devices, their operating systems, owners and patch levels. Unmanaged and forgotten machines are the usual weak point, so finding them comes first.'),
  ('Set a secure baseline', 'We define settings every device should meet: disk encryption, screen lock, host firewall, automatic updates, limited admin rights and approved software. The baseline is written to be enforced by tooling, not left to memory.'),
  ('Deploy protection and device management', 'We select and configure endpoint detection and response, plus device management for your mix of Windows, macOS and Linux. Policies are rolled out in stages so work is not disrupted.'),
  ('Prepare for lost devices and incidents', 'We set up remote lock and wipe, isolation of a suspect machine and a short runbook for staff. When a laptop is stolen or malware appears, people know what to do.')],
 'mistakes': [
  ('Relying on antivirus alone', 'Signature-based antivirus misses many modern attacks. Detection of suspicious behavior, plus patching and limited privileges, covers much more.'),
  ('Giving everyone local admin rights', 'It makes support easier and malware far more powerful. We remove it and provide a simple way to request software.'),
  ('Forgetting personal and contractor devices', 'Unmanaged devices that reach company data undermine every other control. We set clear rules and technical limits for them.')],
 'who': 'Endpoint security is for companies whose staff work on laptops, remote or in offices, and who cannot say which devices are encrypted, patched or protected. The trigger is often a stolen laptop, a malware incident, a move to remote work, or an insurer or customer asking about device controls. It reduces the most common route into a business.'},
'monitoring': {
 'involved': [
  ('Decide what needs watching', 'We start from the risks that matter to you: logins, admin actions, data access, cloud changes and key applications. Collecting everything is expensive and noisy, so the list of log sources is chosen deliberately.'),
  ('Collect and centralize the logs', 'Logs from cloud accounts, identity systems, endpoints, networks and applications are gathered into one searchable place such as a SIEM or a log platform. We handle retention, time sync and access so the data can be trusted later.'),
  ('Write detections and tune the noise', 'We write alert rules for behavior worth a human look, such as impossible travel logins or new admin accounts. Rules are tuned against your own normal activity until alerts are few and meaningful.'),
  ('Run triage and response', 'Each alert has a runbook saying who looks, what to check and when to escalate. We can operate this as an ongoing service or train your team to do it.')],
 'mistakes': [
  ('Alerting on everything', 'Hundreds of daily alerts teach people to ignore them. We aim for a short list that someone actually investigates.'),
  ('Collecting logs nobody reads', 'Storage without detection and ownership only helps after the damage. Every source we add has a purpose and a person responsible.'),
  ('Having no response plan', 'An alert at 2 a.m. is useless if nobody knows who acts. We agree roles, contact paths and first steps in advance.')],
 'who': 'Security monitoring suits companies that have tools producing logs but nobody watching them, or that depend on a small IT team that cannot cover nights and weekends. Triggers include an incident discovered late, customer demands for monitoring, or growth that outpaces manual checks. You get visibility into suspicious activity while it can still be stopped.'},
'threat-detection': {
 'involved': [
  ('Map the threats that apply to you', 'Attackers differ by industry, size and technology. We identify which groups and techniques are realistic for your business, using public sources and frameworks such as MITRE ATT&CK as a common vocabulary.'),
  ('Choose useful intelligence feeds', 'We select a small set of intelligence sources, free and commercial, that fit your stack and avoid duplicate noise. Indicators such as malicious addresses and domains are matched against your own logs.'),
  ('Build detections for attacker behavior', 'Indicators go stale quickly, so we also write detections for behavior: unusual credential use, odd process chains, data staging. We test them against simulated activity to confirm they fire.'),
  ('Keep the detections current', 'New techniques appear constantly. We set a review routine that retires weak rules, adds new ones and reports what was detected, what was missed and what to change.')],
 'mistakes': [
  ('Treating feeds as the whole answer', 'Subscribing to a feed without matching it to your systems produces noise. Intelligence only helps when connected to your own telemetry.'),
  ('Never testing detections', 'A rule that has never fired may not work at all. We test with simulated attacks so gaps appear before a real one.'),
  ('Copying generic rules unchanged', 'Default rules ignore how your business behaves. We adapt them to your normal activity to reduce false alarms.')],
 'who': 'Threat intelligence and detection engineering is for organizations that already collect logs and want to find real attacks in them. Triggers include a missed incident, a targeted campaign against your sector, or a security team drowning in generic alerts. It turns raw data into detections that reflect the attackers most likely to come after you.'},
'blockchain': {
 'involved': [
  ('Test whether you need a ledger', 'Most problems do not need a blockchain; a normal database is cheaper, faster and easier to run. We ask who must share the data, who distrusts whom, and whether an ordinary system with audit logs would do. If it would, we say so.'),
  ('Choose the network and design', 'If a ledger fits, we pick between a public chain, a layer-2 network or a permissioned one based on cost, privacy, finality and who will run nodes. Data that must stay private or be deleted is kept off-chain.'),
  ('Write and test smart contracts', 'Contracts are small, deliberately simple and tested heavily, including unit, fuzz and scenario tests. Deployed code is hard to change, so we plan upgrade paths and access controls before launch.'),
  ('Audit, deploy and support', 'We arrange independent review for contracts holding value, deploy in stages and build the wallet and application layers around them. Monitoring and key management are set up for the long term.')],
 'mistakes': [
  ('Adding a blockchain to look modern', 'It brings cost, slower performance and complexity. We use one only where shared, tamper-evident records between parties solve a real problem.'),
  ('Putting sensitive data on-chain', 'On-chain data is public or permanent in ways that conflict with privacy duties. We store only hashes or references and keep the rest elsewhere.'),
  ('Skipping independent review', 'A single bug in a contract can lose funds permanently. Independent review and staged rollout are part of the plan, not extras.')],
 'who': 'Blockchain development is for teams with a specific need, such as multi-party record keeping, tokenized assets or on-chain settlement, where participants cannot rely on one trusted operator. The trigger is usually a proposed pilot or partner request. A ledger is the right tool in only some cases, and we start by testing whether yours is one.'},
'iot': {
 'involved': [
  ('Define the device and data needs', 'We clarify what is sensed or controlled, how often, how much power the device has and what happens when connectivity drops. These constraints decide hardware, protocol and cost before any code is written.'),
  ('Build firmware and connectivity', 'Firmware is written for the chosen board and tested on real hardware. We use suitable protocols such as MQTT, BLE, LoRaWAN or cellular, with secure boot and signed updates where the hardware allows.'),
  ('Build the gateway and cloud link', 'Gateways translate between devices and your cloud, buffer data during outages and enforce device identity. We connect to platforms such as AWS IoT Core or Azure IoT Hub, or to your own broker.'),
  ('Provision, update and monitor the fleet', 'A prototype of one device is easy; a thousand in the field is not. We build provisioning, remote updates, health reporting and a plan for replacing failed units.')],
 'mistakes': [
  ('Ignoring over-the-air updates', 'Devices that cannot be updated stay vulnerable and buggy for life. Safe remote updates are designed in from the first prototype.'),
  ('Using shared default credentials', 'One leaked password then exposes every device. Each device gets its own identity and revocable keys.'),
  ('Assuming connectivity is reliable', 'Networks drop, and devices still need to behave. We design for buffering, retries and sensible offline behavior.')],
 'who': 'IoT development suits companies building connected products or adding sensors to equipment, vehicles, buildings or processes. The trigger is usually a prototype that works on a desk and must now work reliably in the field, or an existing fleet that is hard to update and monitor. We cover firmware, connectivity and the cloud side together.'},
'integration-iot': {
 'involved': [
  ('Model the telemetry and its use', 'We list the sensors, message formats, rates and the questions people want answered, such as alerts, trends or reports. This sets storage, retention and cost before anything is built.'),
  ('Ingest data reliably at scale', 'Messages arrive through a broker or IoT hub into a queue or stream, with validation, deduplication and handling of late or out-of-order data. Bad messages are kept for inspection, not silently dropped.'),
  ('Store it for fast querying', 'Time-series data goes into storage suited to it, such as a time-series database or a lakehouse table, with raw data kept cheaply and recent data indexed for speed. Retention and downsampling rules control cost.'),
  ('Add dashboards and alerting', 'We build views for operators and alerts for conditions such as a sensor going silent or a threshold being crossed. Alerts name an owner and link to the data behind them.')],
 'mistakes': [
  ('Storing every reading forever at full rate', 'Costs grow quickly and queries slow down. We set retention and downsampling to match how the data is used.'),
  ('Ignoring device time and clocks', 'Devices report wrong or drifting timestamps, which corrupts trends. We record both device and arrival time and handle gaps.'),
  ('Building dashboards without alert ownership', 'A chart nobody watches catches nothing. Each alert has a named recipient and a defined action.')],
 'who': 'An IoT data platform is for companies already collecting sensor or device data in scattered files or a basic cloud service who now need it stored, searchable and acted on. The trigger is a growing fleet, a customer asking for reports, or an outage nobody noticed. It turns a stream of readings into something your team can query and trust.'},
'ui-ux': {
 'involved': [
  ('Research the users and the problem', 'We talk to real users, review analytics and support tickets, and study how people do the task today. This replaces opinions in the room with evidence about what people need.'),
  ('Map flows and structure', 'We define the key journeys, the screens they need and how information is organized. Flow diagrams and low-fidelity wireframes let us fix confusing steps while they are still cheap to change.'),
  ('Design and prototype the interface', 'Visual design follows the structure: layout, typography, color, states and accessibility. We build clickable prototypes so stakeholders and users can try the product before any code exists.'),
  ('Test with users and hand off', 'We test prototypes with representative users, adjust, then deliver organized design files, specifications and annotations. Developers get what they need to build without guessing, and we stay available for questions.')],
 'mistakes': [
  ('Designing from opinions instead of users', 'The loudest stakeholder is rarely the typical user. Even five short interviews change many decisions.'),
  ('Treating accessibility as a later task', 'Color contrast, keyboard use and screen reader support are costly to retrofit. We design to WCAG guidelines from the start.'),
  ('Handing off pictures without states', 'Screens that omit errors, empty and loading states leave developers to improvise. We design those states too.')],
 'who': 'UI/UX design is for teams launching a new product, redesigning one that users find confusing, or struggling with low sign-up or completion rates. The trigger is often rising support tickets, poor reviews or a development team building from vague sketches. Good design work reduces rework by settling the interface before expensive engineering starts.'},
'cx': {
 'involved': [
  ('Map the customer journey', 'We lay out every step a customer takes from first contact through purchase, support and renewal, across channels. Each step is paired with what the customer is trying to do and what they actually experience.'),
  ('Gather evidence of friction', 'We combine product analytics, support tickets, call notes, survey comments and session recordings where allowed. Patterns show where people give up, repeat themselves or contact support.'),
  ('Prioritize the fixes', 'Problems are ranked by how many customers they affect and how costly they are to you and to them. We separate quick wins, like confusing wording, from larger changes that need engineering.'),
  ('Change, measure and repeat', 'We help implement the highest-value changes, define the measures that show whether they worked, and set a routine to keep reviewing. Customer experience improves through steady correction, not one redesign.')],
 'mistakes': [
  ('Relying on a single satisfaction score', 'A number alone does not say what to fix. We pair scores with comments, behavior data and support reasons.'),
  ('Fixing one channel in isolation', 'A polished website does not help if the phone queue or the invoice email frustrates people. We look at the whole journey.'),
  ('Ignoring front-line staff', 'Support and sales teams know where customers struggle. We include them early so findings are practical.')],
 'who': 'CX optimization suits companies seeing customers abandon sign-up, churn after onboarding, or flood support with the same questions. The trigger is usually a stalled conversion rate, a rise in complaints, or a leadership question about why customers leave. It focuses effort on the specific places where experience is failing people.'},
'design-systems': {
 'involved': [
  ('Audit the existing interface', 'We inventory the buttons, forms, colors and patterns already in your product and find the duplicates and inconsistencies. This shows what the system must cover and what can be retired.'),
  ('Define tokens and foundations', 'Colors, type scales, spacing and other basic values are captured as design tokens shared by designers and code. Changing a value in one place then updates every product that uses it.'),
  ('Build documented components', 'We create reusable components in design tools and in code, such as React, covering states, responsive behavior and accessibility. Each one comes with usage guidance and examples so teams choose it correctly.'),
  ('Set governance and adoption', 'A system dies without ownership. We define how teams request changes, how versions are released and how existing screens move over gradually, rather than through a risky rewrite.')],
 'mistakes': [
  ('Building everything before anyone uses it', 'A huge library that ships late may not match real needs. We start with the components used most and grow from there.'),
  ('Keeping design and code separate', 'When design files and code drift apart, the system stops being trusted. Shared tokens and matching component names keep them aligned.'),
  ('Leaving it without an owner', 'Without a maintainer, exceptions pile up and consistency fades. We agree on roles and a contribution process from the start.')],
 'who': 'A design system is for companies with several products, squads or developers building screens that look and behave differently. The trigger is slow delivery because teams keep rebuilding the same parts, or a rebrand that is painful to apply everywhere. It gives designers and developers a shared set of parts and rules.'},
}

_MORE = {
'consulting': ['We keep the interviews short and the notes plain, so nobody has to translate them later.', 'Gaps are described by what could happen because of them, not by a framework clause number.', 'Anything that needs a purchase is marked clearly, so you can judge cost before agreeing to it.', 'The handover includes a simple routine for reviewing the plan each quarter as the business changes.'],
'risk-assessment': ['Owners confirm the list, which often turns up systems that finance or product teams adopted without telling IT.', 'Where we are unsure, we mark the finding as unconfirmed rather than presenting a guess as fact.', 'The same scale is applied to every risk, so a leader can compare a data leak with a long outage fairly.', 'We also note which risks depend on each other, because fixing one root cause can close several items at once.'],
'penetration-testing': ['Testing can run against a staging copy, or production with extra care, whichever you prefer.', 'Where a tool finds a flaw, we confirm it by hand so you are not chasing false alarms.', 'Findings are described so a developer can reproduce them in minutes and understand why they matter.', 'We keep the evidence and the fix list in one place, so the same issues are not argued about twice.'],
'vulnerability-assessment': ['Cloud accounts, containers and third-party libraries are included, not only traditional servers.', 'Each result is marked as confirmed, accepted risk or false positive, so the list stays honest over time.', 'Where a patch is not possible, we suggest a workaround such as network restriction or disabling a feature.', 'We also track how long fixes take, which shows whether the process is working or stalling.'],
'endpoint': ['Contractor and personal machines are flagged separately, since they need different rules.', 'We test the baseline on a small pilot group first and adjust it before it reaches everyone.', 'Staff get a short, plain guide covering what is installed and why, which cuts support requests.', 'We also test the runbook with a mock lost-laptop exercise, so gaps show up before a real incident.'],
'monitoring': ['Cloud audit logs and identity logs usually give the most value for the least effort, so they come first.', 'Clock differences and missing fields are fixed at this stage, since they make later investigations unreliable.', 'We keep a record of every rule change, so you can see why an alert exists and who approved it.', 'After each real alert we review what happened and improve the rule or the runbook.'],
'threat-detection': ['The result is a short profile of likely attackers, not a long report of every threat in the world.', 'We prefer a few well-chosen sources your team will actually read over a dozen that nobody opens.', 'Simulated attacks follow known techniques and run in a safe way against test or agreed systems.', 'A short monthly note tells you which detections fired, which were noisy and which new ones were added.'],
'blockchain': ['The comparison is written down, so you can show partners and executives why a ledger was or was not chosen.', 'Throughput, fees and the cost of running nodes are checked early, because they can rule an option out.', 'We keep logic on-chain to the minimum needed, because every extra line is extra risk.', 'Plans for lost keys, paused contracts and incident response are agreed before real value is involved.'],
'iot': ['Battery life, radio range and unit cost are weighed together, since improving one usually costs another.', 'Test builds run on actual devices in realistic conditions such as heat, weak signal and power loss.', 'Gateways can also run simple local rules, so a device keeps working when the cloud cannot be reached.', 'Documentation covers manufacturing, installation and support, so your operations team is not left guessing.'],
'integration-iot': ['This keeps the design proportionate, so you do not pay for a platform sized far beyond your device count.', 'Schemas are versioned, so adding a new device type does not break older consumers of the data.', 'Retention is set per data type, since raw readings, hourly summaries and event records need different lifetimes.', 'We also connect the data to the systems that act on it, such as maintenance tickets or billing.'],
'ui-ux': ['Findings are summarized in plain language with quotes and clips, so the whole team sees the same evidence.', 'We test the flow on mobile and desktop, because many problems appear only on one of them.', 'Components are named consistently, which makes later reuse and a design system far easier.', 'Test results feed straight back into the design, and we record which changes came from which observation.'],
'cx': ['A single page showing the journey with its problems marked is often enough to start useful conversations.', 'Sample sizes and sources are stated, so you know how much weight each finding deserves.', 'Fixes that need no engineering, like clearer emails or shorter forms, are often delivered first.', 'Measures are agreed before the change, so a result is compared to a clear starting point.'],
'design-systems': ['The audit often shows how many near-identical variants exist, which makes the case for consolidation.', 'Accessibility checks such as contrast and focus order are built into each component once, then inherited everywhere.', 'Each component documents when not to use it, which prevents misuse as much as explaining correct use.', 'Teams can adopt the system one screen at a time, so delivery of new features continues in parallel.'],
}
for _k, _extra in _MORE.items():
    DEEP[_k]['involved'] = [(h, t + ' ' + e) for (h, t), e in zip(DEEP[_k]['involved'], _extra)]
