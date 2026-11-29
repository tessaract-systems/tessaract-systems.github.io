const I = require('./intro.js');
const F='Quote Desk  ·  Tessaract Systems';
module.exports={title:'Quote Desk — Tessaract Systems',out:'Tessaract-Quote-Desk.pptx',slides:[
{t:'title',title:'RFQs become draft quotes.\nYour rep still presses send.',sub:'Requests in, priced drafts out, matched to your catalogue. Nothing reaches a customer without a person.',
 notes:'Lead with the control, not the speed. A sales VP’s first instinct is that this takes pricing out of his hands, and if that thought forms he stops listening. Say “your rep still presses send” in the first fifteen seconds. Then ask how long a quote takes to go back out, and use their answer for the rest of the call.'},
{t:'quote',foot:F,title:'“We lost it because we were slow, not because we were expensive.”',body:'The same RFQ went to three distributors. One came back in four hours. You came back Thursday. Price never entered into it.',
 notes:'Read it and stop. Then: has that happened to you, and would you know if it had? Most cannot tell you — which is the opening for the next slide. Do not rush past the silence.'},
{t:'quote',foot:F,title:'Your bottleneck is one person,\nand everyone knows her name.',body:'The hard quotes all route to the same specialist. The queue forms behind her. When she is away it stops.',
 notes:'This lands in almost every distributor and it is a kinder entry than “your team is slow”. Ask who that person is in their business. Naming her makes the next slides concrete, and it tells you whether she is on the call or needs to be. If she is not involved, the deal will die quietly at the review.'},
{t:'steps',foot:F,hi:2,title:'Read, match, price, flag, draft',items:[
 ['Read','the request — email body, PDF, spreadsheet, a photographed spec, a bill of materials.'],
 ['Match','each line to your catalogue using your cross-reference table, specs and quote history.'],
 ['Show options, not guesses.','Ambiguous lines are presented with their evidence for the rep to choose, never resolved silently.'],
 ['Price','from your ERP price lists, contract pricing and volume breaks, checked against your margin floor.'],
 ['Draft','the quote in your format, every assumption visible, uncertain lines marked and unpriced.'],
 ['Log it,','so quote volume, turnaround and win rate finally become measurable.']],
 note:'The failure mode that frightens this buyer is a confident wrong price. The desk hands your rep an incomplete draft rather than a complete guess, and the margin floor is a hard stop, not a warning.',
 notes:'Spend the time on the third step. Then the margin floor — hard stop, not a warning.'},
{t:'statement',title:'It drafts. You send.\nThe margin floor is yours.',body:'No quote leaves without a rep approving it. Overrides are captured rather than lost, so a rep’s pricing judgement becomes data on where your rules are wrong.',
 notes:'The most important slide for the economic buyer. Three commitments, said slowly. Then the override point: today a rep’s judgement disappears into an email; here it is recorded. That reframes the tool from replacing judgement to finally capturing it.'},
{t:'compare',foot:F,title:'What it’s worth, with the revenue line left out',
 left:{head:'WHAT WE WILL SHOW YOU',items:['Quoting labour, from your own inputs','Margin lost to quote errors','Quote turnaround, median and 90th percentile','Quotes per rep per day']},
 right:{head:'WHAT WE WILL NOT SHOW YOU',items:['Revenue lost to slow quotes — until you can give us a win rate','Any figure that needs an assumption in our favour','A target for win rate. We make it measurable, not better']},
 note:'Most distributors cannot produce a win rate. A vendor who fills that number in anyway is guessing in their own favour.',
 notes:'This is a credibility slide. Every competitor inflates the revenue line. We deliberately suppress it and say why. The restraint sells harder than the figure would.'},
{t:'steps',foot:F,hi:-1,title:'We read your pricing. We don’t invent it.',items:[
 ['ERP price lists,','contract pricing and volume breaks — read from wherever they already live.'],
 ['No pre-built connector.','Integration is scoped once we have seen your licence and your ERP partner has agreed.'],
 ['Read access to contract pricing','is a bigger ask than the item master. We raise it early rather than at the technical review.'],
 ['If pricing is discretionary and undocumented,','the desk cannot infer it, and we will say so during the assessment.']],
 note:'Commonly seen here: NetSuite, Acumatica, Dynamics 365 Business Central, Epicor Prophet 21 and Eclipse, SYSPRO, Sage 100 and X3.',
 notes:'Same honesty as the Order Desk. Raise the contract-pricing permission before the gatekeeper does.'},
{t:'ladder',foot:F,title:'Twenty RFQs you’ve already quoted',items:[
 ['20-RFQ comparison','From your sent folder. We see the requests, not your quotes, until after we have drafted.','Free  ·  2 days','free'],
 ['Assessment','Two weeks across your systems, ending in a ranked plan. Yours to keep.','Free  ·  2 weeks','free'],
 ['Go-live','One desk, in production, against a baseline and target agreed first.','4–6 weeks',''],
 ['Run and improve','Monitoring, changes and new work, or a clean handover.','Monthly','']],
 note:'You will see where we matched what your rep did, where we differed and who was right, and where we refused to price.',
 notes:'Stronger than the Order Desk version of this ask, because they already quoted these — there is a ground truth to compare against. Make that explicit. Ask who can pull twenty from the sent folder.'},
{t:'statement',title:'No logo slide.\nEvery client is under NDA.',body:'We publish no names and no numbers. A quote desk would also be our first — we have built order and document agents, not quoting. We would rather tell you that than dress something up.',
 notes:'Be straight that we have no quote-desk reference at all, not in distribution, not anywhere. The published blueprints cover order intake and document intake. Do not let this slide imply otherwise. Offer the founding-client arrangement.'},
I.whoWeAre(F),

I.whatWeDo(F),

I.whatWeBring(F),
{t:'close',title:'Send twenty RFQs you’ve already quoted.',body:'We’ll sign your NDA first. Two business days later you’ll see how our drafts compare to what your rep actually sent — including where we were wrong.',
 notes:'One ask, with the comparison framing repeated because it is the strongest thing we have. Name who pulls the files and by when.'}]};
