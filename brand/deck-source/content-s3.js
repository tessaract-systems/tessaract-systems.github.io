const I = require('./intro.js');
const F='Freight Quote Desk  ·  Tessaract Systems';
module.exports={title:'Freight Quote Desk — Tessaract Systems',out:'Tessaract-Freight-Quote-Desk.pptx',slides:[
{t:'title',title:'Quote requests become\ndraft replies.',sub:'Requests and your rate sheets in, priced draft replies out, every rate dated. A person approves and sends.',
 notes:'Lead with control and with dating the rates — the two things this buyer cares about. Then ask how long a quote takes to go back out, and how many never go out at all. The second half of that question opens the call.'},
{t:'quote',foot:F,title:'“They’d already booked it by the time we replied.”',body:'Four forwarders got the email. One replied in an hour. Your better rate arrived next morning and it didn’t matter.',
 notes:'Read it, stop, ask if it has happened. Every forwarder has this story. Get theirs — the specific lane and the specific account — you will use it later.'},
{t:'quote',foot:F,title:'How many requests never get answered at all?',body:'Not slow. Never. They arrive in a busy hour and quietly expire. Most forwarders cannot tell you the number.',
 notes:'The most valuable ninety seconds in the deck. Unlike response-time arguments it needs no win-rate comparison — an unanswered request had a zero per cent chance. Ask them to guess, then ask how they would check. Do not put a number on this: we have no measured basis for one, and their own guess is more persuasive than our statistic would be.'},
{t:'steps',foot:F,hi:3,title:'Read, find the rate, date it, flag what’s stale',items:[
 ['Read','the request, including the forwarded chain where the real ask is three replies down.'],
 ['Extract','lane, mode, commodity, weight and volume, container type, Incoterm, required dates.'],
 ['Find the rate','across your carrier sheets and contracts, selecting by effective date.'],
 ['Date everything.','Every rate and surcharge carries its source file and its age on the draft.'],
 ['Flag','anything past your staleness threshold, missing or ambiguous. No rate is ever invented.'],
 ['Draft and log','the reply, so response time and the never-answered rate become measurable.']],
 note:'It does not predict rates. It tells you how old the one it used is. The failure you are worried about is quoting confidently off a superseded sheet — that is the one it is built to stop.',
 notes:'Spend the time on dating and flagging. Surcharges are where forwarders tell us the real errors live.'},
{t:'statement',title:'If cost per quote is your only problem,\nkeep your offshore team.',body:'We are more expensive per quote than people in Manila, and we will not pretend otherwise. What changes is response time, consistency, and the rate logic staying with you when a contract ends.',
 notes:'The most important slide in this deck. Say it before they do. A buyer with an offshore team has heard every vendor pretend that comparison does not exist, and conceding it honestly buys more credibility than any feature. If their only metric is cost per quote, recommend they stay as they are.'},
{t:'compare',foot:F,title:'Your numbers, and the one we leave blank',
 left:{head:'WHAT WE WILL SHOW YOU',items:['Requests never answered at all','Margin lost to stale rates','Quoting labour — stated last, because it is the smallest line','Response time, median and 90th percentile']},
 right:{head:'WHAT WE WILL NOT SHOW YOU',items:['Revenue lost to slow quotes, unless you have win rates for fast and slow','Any ceiling presented as a loss','A number from an industry report we cannot source']},
 note:'The requests that were never answered are the cleanest line in the model, and almost nobody measures them.',
 notes:'Build it live. Lead with unanswered requests, then stale rates. Put labour last and say plainly it is the smallest number — that pre-empts the offshore argument rather than waiting for it.'},
{t:'steps',foot:F,hi:0,title:'We check your TMS licence before we quote',items:[
 ['Week zero, every time.','What we can write depends on your licence tier and your partner. It is the most common blocker in your industry.'],
 ['No pre-built connector','to CargoWise, Magaya, Descartes, Riege Scope or Softlink. Integration is scoped per engagement.'],
 ['We will talk to your partner directly','if you prefer. They are usually the fastest route to a straight answer.'],
 ['If it is blocked,','we tell you during the assessment and stop. That costs you nothing.']],
 note:'Rate sources work the same way: shared drives, SharePoint, email attachments, carrier portals where permitted.',
 notes:'Raising this first signals we have done this before. Treat their consultant as a potential channel, not an obstacle.'},
{t:'ladder',foot:F,title:'Twenty requests and your rate sheets',items:[
 ['20-request test','Real requests plus the rate sheets you would have used. We show the drafts — and which rates were already stale.','Free  ·  2 days','free'],
 ['Assessment','Two weeks across your systems and processes. Yours to keep.','Free  ·  2 weeks','free'],
 ['Go-live','One desk, in production, against an agreed baseline and target.','4–6 weeks',''],
 ['Run and improve','Monitoring, changes and new work, or a clean handover.','Monthly','']],
 note:'The rate sheets are the unusual part of the ask. Without them we would only be proving we can read an email.',
 notes:'The “which rates were already stale” line is what makes buyers say yes. Most suspect they are quoting off old sheets and nobody has ever shown them. Name who pulls the requests and who pulls the rate sheets — often two different people.'},
{t:'statement',title:'No logo slide.\nEvery client is under NDA.',body:'No forwarding reference, and no quoting precedent anywhere. We would rather show you drafts against your own requests than somebody else’s logo.',
 notes:'Be straight. The published document-intake blueprint is adjacent, not equivalent. Offer founding-client terms.'},
I.whoWeAre(F),

I.whatWeDo(F),

I.whatWeBring(F),
{t:'close',title:'Send twenty requests and your rate sheets.',body:'NDA first. Two business days later you’ll see the drafts, and how old the rates were that you’d have quoted from.',
 notes:'Two owners means two chances to stall — get both names and a date.'}]};
