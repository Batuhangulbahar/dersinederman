const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(process.argv[2],'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(t=>t.includes('DD_SOS5'));
const w={};vm.runInNewContext(js,{window:w,globalThis:w,console});
const A=w.DD_SOS5;const H=A.HALKA_ID;let bad=0;const err=m=>{console.log('HATA',m);bad++};
const cnt={};A.SORULAR.forEach(q=>{cnt[q.dogru]=(cnt[q.dogru]||0)+1;
 ['A','B','C','D'].forEach(k=>{if(!q.sec[k])err(q.id+' sik '+k);if(k!==q.dogru&&!(q.not&&q.not[k]))err(q.id+' not '+k)});
 if(new Set(Object.values(q.sec)).size!==4)err(q.id+' tekrar');if(!q.ip||!q.ac)err(q.id+' ip/ac');
 if(q.sekil&&!A.SEKIL[q.sekil])err(q.id+' sekil yok');
 if(q.ifadeler&&!q.son)err(q.id+' son yok');});
H.forEach(h=>{const c=A.SORULAR.filter(q=>q.h===h);if(c.length<3)err(h+' az soru');if(![1,2,3].every(z=>c.some(q=>q.z===z)))err(h+' zorluk eksik');});
console.log('soru',A.SORULAR.length,'harf',JSON.stringify(cnt),'kod',A.kodUret({}) );
for(let i=0;i<6561;i++){let d={},x=i;H.forEach(h=>{d[h]=x%3;x=Math.floor(x/3)});const r=A.kodCoz(A.kodUret(d).toLowerCase());if(!r.gecerli||H.some(h=>r.durum[h]!==d[h])){err('kod '+i);break}}
function seeded(s){return()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
function yanlis(q,tags){const ks=Object.keys(q.not).filter(k=>!tags||tags.includes(q.not[k][0]));return ks.length?ks[0]:null}
function run(f,N=200){const res={};let mx=0;for(let s=1;s<=N;s++){const o=A.yeniTeshis(seeded(s));let q;while((q=o.siradaki()))o.cevapla(q.id,f(q),false);const r=o.sonuc();res[r.kirik]=(res[r.kirik]||0)+1;mx=Math.max(mx,r.sayi);
  const c=A.kodCoz(r.kod);if(!c.gecerli||H.some(h=>c.durum[h]!==r.durum[h]))err('kod uyusmaz');}return [res,mx]}
let [r,m]=run(q=>q.dogru);console.log('bilen',JSON.stringify(r),'maks',m);
H.forEach(h=>{[r,m]=run(q=>q.h===h?yanlis(q):q.dogru);const ok=r[h]===200;if(!ok)err('strict '+h);console.log('strict',h,JSON.stringify(r),'maks',m)});
[r,m]=run(q=>yanlis(q));console.log('hepsi yanlis',JSON.stringify(r),'maks',m);
// etiket öğrencileri
const tags={};A.SORULAR.forEach(q=>Object.values(q.not).forEach(([t])=>{(tags[t]=tags[t]||new Set()).add(q.h)}));
Object.entries(tags).forEach(([t,hs])=>{if(t==='bilgi-eksik')return;const qs=A.SORULAR.filter(q=>Object.values(q.not).some(n=>n[0]===t)).length;[r,m]=run(q=>yanlis(q,[t])||q.dogru);
 console.log('etiket',t.padEnd(18),'sorularda',qs,'halkalar',[...hs].join(','),'->',JSON.stringify(r),'maks',m)});
console.log(bad?'HATA '+bad:'TAMAM');
