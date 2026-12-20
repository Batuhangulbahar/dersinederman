// Tarayıcı denetimi (headless Chrome, DevTools protokolü). Kullanım: node tarayici.mjs <N> <çıktı klasörü>
// Konsol hataları, etkileşimler, 44 px dokunma hedefi, yatay taşma, 16 px yazı, ekran görüntüleri.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const N=process.argv[2], out=process.argv[3], port=9500+Number(N);
const HERE=path.dirname(fileURLToPath(import.meta.url));
const ROOT=process.env.REPO_ROOT||path.resolve(HERE,'../../..');
const CHROME=process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe';
const base=pathToFileURL(path.join(ROOT,'sos5-unite'+N)).href+'/';
fs.mkdirSync(out,{recursive:true});
const chrome=spawn(CHROME,['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+out+'/prof'+N,'--no-first-run','about:blank'],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,2500));
const tabs=await (await fetch('http://127.0.0.1:'+port+'/json')).json();
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
await new Promise(r=>ws.onopen=r);
let id=0;const pend={};let logs=[];
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pend[m.id]){pend[m.id](m);delete pend[m.id]}else if(m.method==='Runtime.exceptionThrown')logs.push('EXC '+JSON.stringify(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text));else if(m.method==='Runtime.consoleAPICalled'&&['error','warning'].includes(m.params.type))logs.push('CON '+m.params.args.map(a=>a.value||a.description).join(' '));};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async(x)=>{const r=await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});return r.result.result?.value??JSON.stringify(r.result.exceptionDetails)};
await send('Runtime.enable');await send('Page.enable');
const bekle=ms=>new Promise(r=>setTimeout(r,ms));
const nav=async(f)=>{await send('Page.navigate',{url:base+f});await bekle(900);};
async function shot(name,w,h,dark,sel){
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<500});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:dark?'dark':'light'}]});
  if(sel)await ev(`(document.querySelector('${sel}')||document.body).scrollIntoView({block:'center'})`);else await ev('scrollTo(0,0)');
  await bekle(350);
  const s=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(out+'/'+name+'.png',Buffer.from(s.result.data,'base64'));
}
const lint=`(()=>{const o={};o.tasma=document.documentElement.scrollWidth-innerWidth;
o.kucukDokunma=[...document.querySelectorAll('button,.chips a,select,input[type=text],a.btn')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.height<43.5||r.width<43.5)&&!e.hidden}).map(e=>(e.textContent||e.id).trim().slice(0,20)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height));
o.kucukYazi=[...new Set([...document.querySelectorAll('body *:not(svg *):not(script):not(style)')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize)).filter(s=>s<16))];return JSON.stringify(o)})()`;
const res={};
/* --- keşif --- */
await send('Emulation.setDeviceMetricsOverride',{width:390,height:800,deviceScaleFactor:1,mobile:true});
await nav(`ogr-kesif-sos5-unite${N}.html`);
await ev(`localStorage.clear()`);await nav(`ogr-kesif-sos5-unite${N}.html`);
res.kesifYukleme=logs.slice();
res.kesifLint=await ev(lint);
// ortak etkileşimler: tüm düğmeleri sırayla dene
res.etkilesim=await ev(`(async()=>{
  const r={};
  document.querySelectorAll('[id$="Kap"]').forEach(k=>{
    if(k.querySelector('button[data-i]')){const b=[...k.querySelectorAll('button[data-i]')];b.forEach(x=>x.click());r[k.id]='işaretle '+b.filter(x=>x.getAttribute('aria-pressed')==='true').length+'/'+b.length;return;}
    const rows=[...k.children];let tur=0;
    rows.forEach(row=>{const bs=[...row.querySelectorAll('button')];for(const b of bs){if(!b.disabled&&!row.querySelector('.birincil'))b.click();}});
    const oz=document.getElementById(k.id.replace('Kap','Ozet'));r[k.id]=oz?oz.textContent:'?';
  });
  // yoklama
  let yk=0,tm=0;document.querySelectorAll('[data-yokla]').forEach(k=>{k.querySelectorAll('fieldset').forEach(f=>{tm++;[...f.querySelectorAll('.sik')].forEach(b=>{if(!b.disabled)b.click()});if(f.querySelector('.sik.dogru'))yk++;});});
  r.yoklama=yk+'/'+tm;
  document.querySelectorAll('[data-okundu]').forEach(b=>b.click());
  r.ilerleme=document.getElementById('ilerSayi').textContent;
  const il=document.getElementById('ozIl');if(il){il.value='Deneme';il.dispatchEvent(new Event('input'));document.getElementById('ozKom').value='Komşu';document.getElementById('ozKom').dispatchEvent(new Event('input'));r.ozet=document.getElementById('ozCikti').textContent;}
  return JSON.stringify(r);})()`);
res.kesifSonra=logs.slice();
await shot('kesif-ust',390,800,false);
await shot('kesif-h2-koyu',390,800,true,'#h2');
await shot('kesif-masaustu',1100,800,false,'#h3');
/* --- teşhis --- */
logs=[];
await send('Emulation.setDeviceMetricsOverride',{width:390,height:800,deviceScaleFactor:1,mobile:true});
await nav(`ogr-teshis-sos5-unite${N}.html`);
await ev(`localStorage.clear()`);await nav(`ogr-teshis-sos5-unite${N}.html`);
res.teshisLint=await ev(lint);
await shot('teshis-giris',390,800,false);
res.teshisAkis=await ev(`(async()=>{
  const w=ms=>new Promise(r=>setTimeout(r,ms));
  document.getElementById('b-teshis').click();await w(150);let n=0;
  while(n<30){const sec=document.querySelector('label.secenek input');if(!sec)break;
    const q=document.querySelector('label.secenek');q.click();await w(60);
    const ilerle=document.getElementById('b-ilerle');if(!ilerle||ilerle.disabled)break;ilerle.click();await w(80);n++;
    const sonraki=[...document.querySelectorAll('button')].find(b=>/Sonraki|Devam|Soruya geç/i.test(b.textContent)&&!b.disabled);if(sonraki){sonraki.click();await w(60);} }
  return 'soru adımı '+n+' | başlık: '+(document.querySelector('h1,h2')||{}).textContent+' | kod: '+((document.querySelector('.kod')||{}).textContent||'-');})()`);
await shot('teshis-sonuc',390,800,false);
res.teshisYukleme=logs.slice();
/* --- efektler: paketler yüklü mü, reduced-motion'da shader/konfeti kapalı mı, konsol hatası 0 --- */
const efektTara=`(()=>({anime:typeof window.anime==='object',confetti:typeof window.confetti==='function',three:typeof window.THREE,vanta:!!(window.VANTA&&window.VANTA.WAVES),
  bantCanvas:document.querySelectorAll('#bant canvas').length,konfetiCanvas:document.querySelectorAll('canvas').length-document.querySelectorAll('#bant canvas').length}))()`;
logs=[];
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
await nav(`ogr-kesif-sos5-unite${N}.html`);await bekle(900);
res.efektNormal=await ev(efektTara);
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await nav(`ogr-kesif-sos5-unite${N}.html`);await bekle(900);
res.efektAzaltilmis=await ev(efektTara);
await ev(`document.querySelectorAll('[data-okundu]').forEach(b=>b.click())`);await bekle(300);
res.azaltilmisKonfeti=await ev(`document.querySelectorAll('canvas').length`);
await nav(`ogr-teshis-sos5-unite${N}.html`);
res.teshisPaketler=await ev(`JSON.stringify({anime:typeof window.anime,confetti:typeof window.confetti,three:typeof window.THREE})`);
res.efektKonsol=logs.slice();
res.efektKontrol=(res.efektAzaltilmis.bantCanvas===0&&res.azaltilmisKonfeti===0&&res.efektKonsol.length===0&&res.efektNormal.anime&&res.efektNormal.confetti&&res.efektNormal.vanta)?'TAMAM':'HATA';
/* --- kontrast: alan renginde ana üstünde ana-metin >= 4.5, metin/zemin ve metin/açık tonlar >= 7, soluk >= 4.5 --- */
const kontrastJs=`(()=>{const cs=getComputedStyle(document.documentElement);const v=n=>cs.getPropertyValue(n).trim();
const c=document.createElement('canvas').getContext('2d');
const rgb=x=>{c.fillStyle='#000';c.fillStyle=x;const h=c.fillStyle;if(h[0]==='#')return [1,3,5].map(i=>parseInt(h.substr(i,2),16));const m=h.match(/[\d.]+/g).map(Number);return m.slice(0,3)};
const L=x=>{const [r,g,b]=rgb(x).map(u=>{u/=255;return u<=.03928?u/12.92:Math.pow((u+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const oran=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const t2=getComputedStyle(document.querySelector('.ornek,.chips a,.kart')||document.body).backgroundColor;
const r={alan:document.documentElement.dataset.alan,
 anaUzeriAnaMetin:oran(v('--ana'),v('--ana-metin')),metinZemin:oran(v('--metin'),v('--zemin')),metinYuzey:oran(v('--metin'),v('--yuzey')),
 metinAcik:oran(v('--metin'),v('--acik')),metinOrta:oran(v('--metin'),v('--orta')),metinBant:oran(v('--metin'),v('--bant')),
 soluk:oran(v('--soluk'),v('--zemin')),anaYuzey:oran(v('--ana'),v('--yuzey')),dogru:oran(v('--dogru'),v('--dogru-acik')),yanlis:oran(v('--yanlis'),v('--yanlis-acik'))};
return r})()`;
res.kontrast={};
for(const koyu of [false,true]){
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:koyu?'dark':'light'}]});
  await nav(`ogr-kesif-sos5-unite${N}.html`);
  const k=await ev(kontrastJs);const o=typeof k==='string'?JSON.parse(k):k;
  res.kontrast[koyu?'koyu':'acik']=Object.fromEntries(Object.entries(o).map(([a,b])=>[a,typeof b==='number'?Math.round(b*10)/10:b]));
  const esik={anaUzeriAnaMetin:4.5,metinZemin:7,metinYuzey:7,metinAcik:7,metinOrta:7,metinBant:7,soluk:4.5,anaYuzey:4.5,dogru:4.5,yanlis:4.5};
  for(const [a,m] of Object.entries(esik)) if(o[a]<m) (res.kontrastHata??=[]).push((koyu?'koyu ':'acik ')+a+' '+o[a].toFixed(2)+' < '+m);
}
res.kontrastKontrol=res.kontrastHata?'HATA':'TAMAM';
console.log(JSON.stringify(res,null,1));
chrome.kill();process.exit(0);
