const { buildDeck } = require('./build.js');
(async () => {
  for (const f of process.argv.slice(2)) {
    const spec = require('./' + f);
    const out = await buildDeck(spec);
    console.log('built', out);
  }
})().catch(e => { console.error(e); process.exit(1); });
