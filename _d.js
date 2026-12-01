const fs=require('fs');const s=fs.readFileSync('data.js','utf8');
const G=JSON.parse(s.match(/window\.GROUPS\s*=\s*([\s\S]*?);\s*$/)[1]);
const [a,b]=process.argv.slice(2).map(Number);
let n=0;G.forEach(g=>g.cards.forEach((c,i)=>{if(n>=a&&n<b){console.log(`\n#${n} ${g.id}[${i}] ${c.nick}\nNAME: ${c.name}\nSTATUS: ${(c.status||'').slice(0,500)}\nSTAGE:${c.stage||''}`);(c.msgs||[]).forEach((m,k)=>console.log(` MSG${k}: `+(typeof m==='string'?m:JSON.stringify(m)).replace(/\n/g,' / ').slice(0,420)));}n++}));
