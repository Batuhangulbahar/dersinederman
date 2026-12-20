// Doğru şık harflerini A/B/C/D arasında dengeler ("I, II, III" sorularına dokunmaz).
// Kullanım: node balance.js veri/veriN.js   -> dengelenmiş veri dosyasını stdout'a yazar.
const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(process.argv[2],'utf8');
const i=src.indexOf('var SORULAR = [');
const head=src.slice(0,i);
const Q=vm.runInNewContext(src+';SORULAR',{});
let seed=12345;const rnd=()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296};
const L=['A','B','C','D'];const cnt={A:0,B:0,C:0,D:0};
Q.forEach(q=>{if(q.ifadeler)cnt[q.dogru]++});
Q.forEach(q=>{
  if(q.ifadeler)return;
  const min=Math.min(...L.map(l=>cnt[l]));const cand=L.filter(l=>cnt[l]===min);
  const t=cand[Math.floor(rnd()*cand.length)];cnt[t]++;
  const others=L.filter(l=>l!==q.dogru);
  for(let k=others.length-1;k>0;k--){const j=Math.floor(rnd()*(k+1));[others[k],others[j]]=[others[j],others[k]]}
  const pos=L.filter(l=>l!==t);const map={};map[q.dogru]=t;others.forEach((o,k)=>map[o]=pos[k]);
  const sec={},not={};
  Object.keys(q.sec).forEach(o=>sec[map[o]]=q.sec[o]);
  Object.keys(q.not).forEach(o=>not[map[o]]=q.not[o]);
  q.sec={A:sec.A,B:sec.B,C:sec.C,D:sec.D};q.not={};L.filter(l=>not[l]).forEach(l=>q.not[l]=not[l]);q.dogru=t;
});
process.stdout.write(head+'var SORULAR = [\n'+Q.map(q=>JSON.stringify(q)).join(',\n')+'\n];\n');
console.error(JSON.stringify(cnt));
