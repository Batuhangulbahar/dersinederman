/* fen8/veri.js dosyasını üretir: 3B derslerin adları ve ikişer sorusu.
     node araclar/uretici-fen8/veri3d.js
   Sorular veri1..3.js (teşhis bankası) içinden gelir. Varsayılan: halkanın şekilsiz, tablosuz ilk iki sorusu.
   secim1..3.json ile değişir: {"h3":{"kisa":"Işık açısı","sorular":["h3-1",{"q":"…","s":["doğru","yanlış","yanlış"],"d":0,"a":"açıklama","i":"ipucu"}]}} */
const fs=require('fs'),path=require('path'),vm=require('vm');
const oku=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const uniteler=[1,2,3].map(n=>{
  const c={};vm.createContext(c);vm.runInContext(oku(`veri/veri${n}.js`),c);
  let secim={};try{secim=JSON.parse(oku(`secim${n}.json`));}catch(e){if(e.code!=='ENOENT')throw e;}
  const cevir=s=>{const k=Object.keys(s.sec);return{q:s.kok+(s.ifadeler?`<ol>${s.ifadeler.map(x=>`<li>${x}</li>`).join('')}</ol>`:'')+(s.son?` ${s.son}`:''),s:k.map(x=>s.sec[x]),d:k.indexOf(s.dogru),a:s.ac,i:s.ip};};
  return{ad:c.UNITE.ad,dersler:c.HALKA_ID.map(h=>{const o=secim[h]||{},banka=c.SORULAR.filter(s=>s.h===h);
    const l=o.sorular||banka.filter(s=>!s.sekil&&!s.tablo&&!s.ifadeler).slice(0,2).map(s=>s.id);
    return{id:h,kisa:o.kisa||c.HALKALAR[h].ad.split(/[:(,]/)[0].trim(),ad:c.HALKALAR[h].ad,yokla:l.map(x=>{if(typeof x!=='string')return x;const s=banka.find(b=>b.id===x);if(!s)throw Error(`ünite ${n}: ${x} yok`);return cevir(s);})};})};});
fs.writeFileSync(path.join(__dirname,'../../fen8/veri.js'),'/* Üretilen dosya: elle değiştirme. Kaynak: araclar/uretici-fen8 (veri1-3.js, secim1-3.json), üretici: veri3d.js */\nDD.VERI='+JSON.stringify(uniteler,null,1).replace(/<\//g,'<\\/')+';\n');
uniteler.forEach((u,i)=>console.log(`${i+1}. ${u.ad}:`,u.dersler.map(d=>`${d.id}=${d.yokla.length}`).join(' ')));
