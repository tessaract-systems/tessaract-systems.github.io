// Render each slide as a standalone page so Chrome --screenshot can capture it.
const fs=require('fs'); const {renderHTML}=require('./html.js');
const spec=require('./'+process.argv[2]);
const full=renderHTML(spec);
const head=full.slice(0,full.indexOf('<body>')+6);
const slides=full.slice(full.indexOf('<body>')+6, full.lastIndexOf('</body>')).trim().split('\n</div>\n').map((x,i,a)=>i<a.length-1?x+'\n</div>':x);
const parts=full.match(/<div class="s [\s\S]*?<\/div>\n(?=<div class="s |$)/g) || [];
// simpler: split on the known slide wrapper boundary
const body=full.slice(full.indexOf('<body>')+6, full.lastIndexOf('</body>'));
const chunks=[]; let depth=0,start=-1;
for(let i=0;i<body.length;i++){
  if(body.startsWith('<div class="s ',i)){ if(depth===0) start=i; depth++; i+=13; continue; }
  if(body.startsWith('<div',i)){ if(depth>0) depth++; i+=3; continue; }
  if(body.startsWith('</div>',i)){ if(depth>0){ depth--; if(depth===0){ chunks.push(body.slice(start,i+6)); } } i+=5; continue; }
}
const dir=process.argv[3]||'qa'; fs.mkdirSync(dir,{recursive:true});
chunks.forEach((c,i)=>fs.writeFileSync(`${dir}/s${String(i+1).padStart(2,'0')}.html`, head+c+'</body></html>'));
console.log(chunks.length+' slide files in '+dir);
