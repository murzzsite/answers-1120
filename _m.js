const fs=require('fs');const s=fs.readFileSync('data.js','utf8');
const G=JSON.parse(s.match(/window\.GROUPS\s*=\s*([\s\S]*?);\s*$/)[1]);
const map={0:['t',11930],1:['t',17098],2:['c',-5185400487],3:['t',7073],4:['t',19530],5:['t',15066],6:['t',17247],7:['t',16732],8:['t',7820],9:['c',-5112619360],10:['c',-4872144942],11:['c',-5550616564],12:['c',-5187209236],13:['c',-4374426008],14:['c',-5335063031],15:['c',-5348685809],16:['c',-5452633224],17:['c',-4473006269],18:['t',15546],21:['t',4588],22:['t',934],23:['t',8223],24:['t',17959],25:['t',17398],26:['t',9471],27:['c',-5491862798],28:['c',-5012137130],30:['t',20473],32:['c',-5297476980],33:['c',-4315563755],34:['c',-5244148198],35:['t',11363]};
// indices: need global idx. compute from groups
let n=0;const out=[];const norm=x=>x.replace(/\s+/g,' ').toLowerCase();
G.forEach(g=>g.cards.forEach((c,i)=>{out.push({n,g:g.id,c})}));
// g_send starts at index 3
const idx=(g,i)=>out.findIndex(o=>o.g===g&&o.c===G.find(x=>x.id===g).cards[i]);
const M={};
const send={0:['t',7073],1:['t',19530],2:['t',15066],3:['t',17247],4:['t',16732],5:['t',7820],6:['c',-5112619360],7:['c',-4872144942],8:['c',-5550616564],9:['c',-5187209236],10:['c',-4374426008],11:['c',-5335063031],12:['c',-5348685809],13:['c',-5452633224],14:['c',-4473006269],15:['t',15546],18:['t',4588],19:['t',934],20:['t',8223],21:['t',17959],22:['t',17398],23:['t',9471],24:['c',-5491862798],25:['c',-5012137130],27:['t',20473],29:['c',-5297476980],30:['c',-4315563755],31:['c',-5244148198],32:['t',11363]};
const spec=[];
function add(g,i,k,id){const c=G.find(x=>x.id===g).cards[i];spec.push({key:g+i,k,id,sn:(c.msgs||[]).map(m=>{let t=typeof m==='string'?m:(m.t||'');t=t.replace(/^@\S+\s*/,'').replace(/^[^\n]*\(@[^)]*\)\n/,'');return norm(t).slice(20,70)})});}
add('g_urgent',0,'t',11930);add('g_urgent',1,'t',17098);add('g_urgent',2,'c',-5185400487);
Object.entries(send).forEach(([i,v])=>add('g_send',+i,v[0],v[1]));
[['g_transfer',0,'t',7759],['g_transfer',1,'c',-5359494317],['g_transfer',2,'c',-5056320739],['g_transfer',3,'t',10607],['g_transfer',4,'t',448],['g_transfer',5,'c',-3908877414],['g_bots',0,'t',17461],['g_sites',0,'t',17300],['g_action',0,'t',1652],['g_action',1,'t',11001],['g_action',2,'t',18954],['g_action',3,'t',17454],['g_action',4,'t',11812],['g_action',5,'t',14360],['g_action',6,'t',7765],['g_action',7,'t',8124],['g_action',8,'t',3887],['g_action',11,'t',2851],['g_action',15,'c',-5486733689],['g_action',16,'t',19915]].forEach(a=>add(...a));
fs.writeFileSync('_spec.json',JSON.stringify(spec));console.log(JSON.stringify(spec).length)
