const fs=require('fs'); const {renderHTML}=require('./html.js');
for (const f of process.argv.slice(2)) {
  const spec=require('./'+f);
  const name=spec.out.replace(/\.pptx$/,'');
  fs.writeFileSync(name+'.html', renderHTML(spec));
  console.log(name+'.html');
}
