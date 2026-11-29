const F = 'Order Desk  ·  Tessaract Systems';
module.exports = {
  title: 'Order Desk — Tessaract Systems',
  out: 'Tessaract-Order-Desk.pptx',
  slides: [
    { t:'title', title:'Your POs become sales orders.\nYour people stop typing.',
      sub:'Email, PDF, Excel, a fax, a photo from a phone — into your ERP as validated sales orders. Exceptions go to a person.',
      notes:'Open with the promise and nothing else. They know who we are or they would not be on the call. Say the one sentence, then ask: before I go further, how do orders actually reach you today? Let them answer for two minutes. Everything after this slide should use their words, not ours.' },

    { t:'quote', foot:F, title:'“Two of my people don’t sell anything until eleven o’clock.”',
      body:'Orders arrive six ways. Every customer’s layout is different. One person knows the part numbers. She retires in March.',
      notes:'This is their slide, not ours. Read the quote, then stop talking. If it is not true for them, ask which of the pains is. Do not defend the slide — replace it. The goal is for them to say that is us out loud before any solution appears. If they describe a pain we have not got, write it down verbatim and use it for the rest of the call.' },

    { t:'cards', foot:F, cols:2, title:'If two of these are true, we should talk',
      items:[
        ['“Every customer’s PO looks different.”','PDFs, spreadsheets, scans, phone photos. When a customer upgrades their system the layout changes overnight and whatever was working stops working.'],
        ['“Our customers don’t use our part numbers.”','Somebody has to know that 4471-B is SKU 10029. One person knows most of them.'],
        ['“We shipped the wrong thing and nobody could tell me how often.”','The errors are invisible until they are expensive.'],
        ['“In season we fall behind and orders sit overnight.”','Volume doubles for eleven weeks. The desk cannot flex.']],
      notes:'Do not read the cards. Ask which one is most true and let them talk. Whichever they pick becomes the thread for the rest of the meeting.' },

    { t:'steps', foot:F, hi:5, title:'Watch, read, match, validate, post — and stop when unsure',
      items:[
        ['Watch.','A shared mailbox, a folder, or both. Nothing changes for your customers.'],
        ['Read.','Every attachment type you receive, including scans and phone photos. Layout changes are expected, not a failure case.'],
        ['Match.','Customer part numbers to your SKUs, from your cross-reference table and your order history. Unmatched lines become exceptions, never guesses.'],
        ['Validate.','Against your rules: customer exists, SKU active, price within tolerance, ship-to on file.'],
        ['Post.','Into your ERP as a sales order, under an ERP user account you create and control.'],
        ['Queue.','Anything below your confidence threshold goes to a person with the document, the values and the reason side by side.']],
      note:'The sixth step is the one that matters. Most buyers here have been burned by a tool that was confident and wrong. The failure mode we design for is stopping, not guessing — and you set the threshold.',
      notes:'Walk the six steps in under ninety seconds. Spend the time on step six. The selling point is not accuracy, it is the designed failure mode. It stops. It does not guess. Then: you set the threshold, and you can move it once you have seen real numbers.' },

    { t:'statement', title:'It is supposed to stop.\nThat’s the feature.',
      body:'You set the confidence threshold. Below it, nothing posts. The exception queue shows the document, the extracted values and the reason, together.',
      notes:'Address the daily user directly here, by name if they are on the call. Their fear is being blamed for the machine’s mistakes and ending up checking its work. Say: the queue is the job, it should be smaller than the typing was, and when it is not, that is a number we both watch. Also name the layoff question before they do — not naming it is what kills these deals quietly.' },

    { t:'compare', foot:F, title:'What it costs you today, in your numbers',
      left:{head:'WHAT WE NEED FROM YOU', items:['Orders a day arriving outside EDI','Minutes to key one, start to finish','Fully loaded hourly cost of that person','How many come back wrong','What a mis-ship costs when it ships']},
      right:{head:'WHAT COMES OUT', items:['Annual keying cost','Annual rework cost','Cost of mis-ships that escape','Your cost per order','The same, at a touchless rate you choose']},
      note:'We do not open with an industry statistic. The published figures run from $5 to $100 per order, they all come from vendors selling automation, and they cite each other.',
      notes:'Do not bring a filled-in example to a first call. Fill it in live with their inputs, even roughly. Invite them to push every number down — a model that survives their scepticism is worth more than a big total. Flag the finding that usually surprises them: the mis-ships that escape often cost more than all the typing.' },

    { t:'steps', foot:F, hi:-1, title:'We write into your ERP, as a user you control',
      items:[
        ['No pre-built connector.','We will not pretend otherwise. Integration is scoped once we have seen your licence.'],
        ['A documented API,','a sanctioned file import, or a permitted database write — whichever your ERP and licence allow.'],
        ['As an account you create.','You scope it, and you can revoke it.'],
        ['Full audit record.','What was read, what was written, which rules ran, who approved.']],
      note:'Commonly seen here: NetSuite, Acumatica, Dynamics 365 Business Central, Epicor Prophet 21 and Eclipse, SYSPRO, Sage 100 and X3, Infor CSD. If your licence blocks third-party writes, we will tell you during the assessment and stop — that costs you nothing.',
      notes:'This slide exists to be believed, not to impress. Competitors claim ERP support; we say plainly that integration is scoped per engagement. The gatekeeper’s first question is always which ERP user account we write as — answer it before they ask. If their ERP partner has to approve, offer to bring them in early; they are a potential partner, not an obstacle.' },

    { t:'ladder', foot:F, title:'Twenty documents. Two days. Then you decide.',
      items:[
        ['20-document test','Send 20 real POs. Per-field results on your own documents, including what failed.','Free  ·  2 days','free'],
        ['Assessment','Two weeks across your systems. A ranked plan with an honest estimate against each item. Yours to keep.','Free  ·  2 weeks','free'],
        ['Go-live','One desk, in production, against a baseline and target we agree first.','4–6 weeks',''],
        ['Run and improve','Monitoring, changes and new work. Or we hand it over and your team runs it.','Monthly','']],
      note:'Half at signature, half at go-live. Fixed price for the agreed scope. Changes get a short change note with a fixed price, approved before anything starts.',
      notes:'This is the only ask in the deck. Make it small and concrete: twenty documents, two business days, no commitment, and they keep the report. Head off the obvious — can we send them without an NDA? No, we sign yours first. Can you anonymise them? Yes, but real ones tell you more. Ask who can pull twenty POs from the mailbox this week.' },

    { t:'statement', title:'We don’t have a logo slide,\nand here’s why.',
      body:'Every client is under NDA. We publish no names and no numbers. We would rather show you results on your own documents than somebody else’s logo.',
      notes:'Turn the weakness into the position, honestly, and do not oversell it. We have no distributor reference and that is a real gap — say so. What we can offer: published case studies describing architecture and decisions, and the test on their documents. If they need a reference call, offer the founding-client arrangement. Never imply a customer exists in this vertical.' },

    { t:'stats', foot:F, title:'Ten senior engineers. Fixed scope. You own it.',
      items:[['10','Engineers, most with 8 to 15 years each behind them'],
             ['4','Stages owned end to end, from ingestion pipelines to live agents'],
             ['6+','Data platforms and clouds we build on natively, with no preferred vendor'],
             ['0','Licences resold. We are paid to engineer, never to place a product']],
      note:'The people who scope your project are the people who build it. There is no account manager between you and the engineering.',
      notes:'Keep this short — it is reassurance, not the argument. The three things that matter to this buyer: seniority, because they have been burned by juniors learning on their money; fixed scope, because they have been burned by overruns; and ownership, because they have been burned by lock-in. One sentence each, then move to the ask. Do not read the slide.' },

    { t:'close', title:'Send us twenty POs this week.',
      body:'We’ll sign your NDA first. Two business days later you’ll have a report on your own documents — including the ones it failed on, and why. Then decide.',
      notes:'One ask, repeated from the ladder slide, with the next physical action named: who pulls the documents, from which mailbox, by when. Get a date before the call ends. If they will not commit to twenty documents, the deal is not real yet — find out what is actually in the way rather than scheduling a follow-up to re-present.' },
  ],
};
