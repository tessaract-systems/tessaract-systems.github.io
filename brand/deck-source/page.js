// Renders one-pager specs to HTML. Print with Chrome, then CHECK THE PAGE
// COUNT -- a "one-pager" that prints two pages is a bug, not a long one-pager.
const fs = require('fs'); const { renderOnePager } = require('./onepager.js');
for (const f of process.argv.slice(2)) {
  const spec = require('./' + f);
  const name = spec.out.replace(/\.pdf$/, '');
  fs.writeFileSync(name + '.html', renderOnePager(spec));
  console.log(name + '.html');
}
