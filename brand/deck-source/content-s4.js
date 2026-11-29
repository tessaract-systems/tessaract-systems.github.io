const I = require('./intro.js');
const F='Freight Document Desk  ·  Tessaract Systems';
module.exports={title:'Freight Document Desk — Tessaract Systems',out:'Tessaract-Freight-Document-Desk.pptx',slides:[
{t:'title',title:'The invoice said 440.\nThe packing list said 442.',sub:'Documents read, checked against each other, posted to your TMS. Anything that disagrees stops before it reaches a filing.',
 notes:'Open with the mismatch, not the company. It is the entire product in one line and every forwarder recognises it. Then ask: does anyone check those against each other before it is filed, or is it by eye at the end of the day?'},
{t:'statement',title:'Reading the documents\nwas never the hard part.',body:'Extraction tools read one document at a time. They don’t compare three and stop. That is why the last one you bought changed nothing.',
 notes:'If they have bought an IDP tool before, this slide wins the meeting — they have already paid to learn this distinction. Ask what they bought and what happened. Do not name their failed vendor as the villain.'},
{t:'cards',foot:F,cols:2,title:'Where it actually costs you',items:[
 ['A quantity mismatch nobody compared','Filed at 440. Surfaced as a CBP query four months later, when the file was cold and the shipper had stopped replying.'],
 ['Sixty carriers, sixty BOL layouts','And the ones that arrive as a photo of a printout are the worst.'],
 ['Carrier invoices paid unchecked','Nobody compared it to the quoted rate or the BOL weight. It was $340. It happens most weeks and nobody adds it up.'],
 ['One person checks the file at 6pm','By eye, against a deadline, at the end of a long day.']],
 notes:'Ask which is most true. The carrier-invoice line often gets the strongest reaction because it is money and nobody owns it.'},
{t:'steps',foot:F,hi:4,title:'Split, classify, extract, cross-check, post or stop',items:[
 ['Split','multi-document PDFs and group them into a set per shipment.'],
 ['Classify','each document — commercial invoice, packing list, BOL, arrival notice, certificate of origin, carrier invoice.'],
 ['Extract','the fields that matter for each type.'],
 ['Cross-check the set:','quantities, weights, values, HS codes, consignee, port pairs, container numbers, Incoterms.'],
 ['Never average.','A disagreement is a flag. Nothing is inferred or silently reconciled.'],
 ['Audit the carrier invoice','against the quoted rate and the BOL weight, flagging variances.'],
 ['Post or hold.','Clean sets go to your TMS. Anything flagged waits, with both values and their source documents side by side.']],
 note:'Every forwarder has met a system that quietly picked one value. This one stops.',
 notes:'Spend the time on the cross-check and on “it never averages”. The carrier-invoice audit is the part several buyers treat as paying for the desk on its own.'},
{t:'statement',title:'It will not file your entries.\nWe won’t build that.',body:'A person reviews and files, every time. If a supplier offers you unattended filing, ask whose licence is on the entry when it’s wrong.',
 notes:'Say this before the compliance person asks, especially if a licensed broker is on the call — their personal licence is on every entry and they are waiting to find out whether we understand that. Declining to build something is a strong trust signal and costs us nothing. Do not soften this into “configurable”.'},
{t:'compare',foot:F,title:'Money already spent, not revenue you might have made',
 left:{head:'WHAT THIS COUNTS',items:['Amendments and post-filing corrections','Demurrage on a held container','Carrier invoices overpaid','Time per document set']},
 right:{head:'WHY THAT MATTERS',items:['No ceilings and no hypotheticals','No assumption about what you would have won','These are costs you already carry — they are just not added up anywhere','Your discrepancy rate stays blank until we measure it']},
 note:'Sending this offshore makes the labour line smaller. It does nothing to the other two, because a second person keying at speed is not a cross-check.',
 notes:'The strongest value model of our four solutions, and worth saying why out loud. Build it live from their inputs. Leave the discrepancy rate blank if they do not know it.'},
{t:'steps',foot:F,hi:0,title:'Posting into your TMS needs more privilege than reading',items:[
 ['Week zero, every time.','Document write access is a bigger ask than read access for rates. We settle it before quoting.'],
 ['No pre-built connector','to CargoWise, Magaya, Descartes, Riege Scope or Softlink.'],
 ['Your own cloud account,','your region, your policies. No operators of ours sit in your document flow.'],
 ['If it is blocked,','we tell you during the assessment and stop, at no cost.']],
 note:'For a forwarder handling customer commercial data under NDA, “nobody else’s staff sees your documents” is usually worth more than a price comparison.',
 notes:'Engage their TMS partner earlier than you would for the Quote Desk, and ask them to define the permitted integration rather than presenting one.'},
{t:'ladder',foot:F,title:'Twenty complete document sets. Two days.',items:[
 ['20-set test','Twenty whole shipments — invoice, packing list, BOL together. Roughly 60–80 files.','Free  ·  2 days','free'],
 ['Assessment','Two weeks across your systems and processes. Yours to keep.','Free  ·  2 weeks','free'],
 ['Go-live','One desk, in production, against an agreed baseline and target.','4–6 weeks',''],
 ['Run and improve','Monitoring, changes and new work, or a clean handover.','Monthly','']],
 note:'Not twenty documents — twenty sets. A single document cannot show a cross-check, and the cross-check is the product.',
 notes:'Explain the unusual ask clearly. Then the promise that makes people say yes: we expect to find at least one discrepancy nobody knew about. That is a prediction, not a claim about accuracy, and it is usually right because nobody has looked.'},
{t:'statement',title:'If it finds nothing,\nwe’ll tell you that.',body:'Twenty clean sets means either your people are catching these or the sample was lucky. We are not going to talk you into a problem you do not have.',
 notes:'No competitor can copy this, and talking past a clean result would earn the churn that follows. Say it plainly and mean it. If the test is clean, offer to look at carrier invoice variances instead, or leave it.'},
I.whoWeAre(F),

I.whatWeDo(F),

I.whatWeBring(F),
{t:'close',title:'Send twenty shipments’ worth of documents.',body:'NDA first. Two business days later you’ll see what it caught — including, most likely, something nobody had noticed.',
 notes:'One ask. Twenty sets grouped by shipment, from last month. If they will only send loose documents, explain again why the set is the point — that re-explanation is itself the pitch.'}]};
