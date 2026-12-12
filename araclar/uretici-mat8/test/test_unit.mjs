import { spawn } from 'node:child_process';
import fs from 'node:fs';
const N=process.argv[2], out=process.argv[3], port=9400+Number(N);
import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE=path.dirname(fileURLToPath(import.meta.url));
const ROOT=process.env.REPO_ROOT||path.resolve(HERE,'../../..');
const CHROME=process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe';
const base=pathToFileURL(path.join(ROOT,'mat8-unite'+N)).href+'/';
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
const nav=async(f)=>{await send('Page.navigate',{url:base+f});await new Promise(r=>setTimeout(r,900));await ev("window.$=s=>document.querySelector(s)")};
const res={};
const lint=`(()=>{const o={};o.tasma=document.documentElement.scrollWidth-innerWidth;
o.kucukDokunma=[...document.querySelectorAll('button,.chips a,select,input[type=range],input[type=text],a.btn,summary')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.height<43.5||r.width<43.5)&&!e.hidden}).map(e=>(e.textContent||e.id).trim().slice(0,20)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height));
o.kucukYazi=[...new Set([...document.querySelectorAll('body *:not(svg *):not(script):not(style)')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize)).filter(s=>s<16))];return JSON.stringify(o)})()`;
async function shot(name,w,h,dark,sel){
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<500});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:dark?'dark':'light'}]});
  if(sel)await ev(`document.querySelector('${sel}').scrollIntoView({block:'center'})`);else await ev('scrollTo(0,0)');
  await new Promise(r=>setTimeout(r,350));
  const s=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(out+'/'+name+'.png',Buffer.from(s.result.data,'base64'));
}
/* ===== KEŞİF ===== */
await send('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});
await nav('ogr-kesif-mat8-unite'+N+'.html');
res.kesif_sections=await ev(`[...document.querySelectorAll('section.halka')].map(s=>s.id).join(',')+' yokla:'+document.querySelectorAll('.soru').length`);
res.kesif_lint360=await ev(lint);
// tum yokla: dogru sik tikla
res.kesif_yokla=await ev(`(()=>{let ok=0,tot=0;document.querySelectorAll('.soru').forEach(f=>{tot++;f.querySelectorAll('.sik')[0].click();});return 'ilk sik tiklandi '+tot})()`);
res.kesif_okundu=await ev(`(()=>{document.querySelector('[data-okundu="h1"]').click();return ilerSayi.textContent+' '+localStorage.getItem('dd-mat8u${N}-okundu-h1')})()`);
res.kesif_extra=await ev(window_extra_placeholder());
function window_extra_placeholder(){return fs.existsSync(path.join(HERE,'extra'+N+'.js'))?fs.readFileSync(path.join(HERE,'extra'+N+'.js'),'utf8'):'1'}
await send('Emulation.setDeviceMetricsOverride',{width:900,height:800,deviceScaleFactor:1,mobile:false});
res.kesif_lint900=await ev(lint);
res.kesif_konsol=logs.splice(0);
for(const sel of (process.env.SHOTS||'').split(',').filter(Boolean)){
  await shot('kesif-'+sel.replace('#','')+'-genis',900,900,false,sel);
  await shot('kesif-'+sel.replace('#','')+'-mobil-koyu',390,860,true,sel);
}
/* ===== TEŞHİS ===== */
await send('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});
await nav('ogr-teshis-mat8-unite'+N+'.html');
res.teshis_n=await ev('SORULAR.length+" soru; halka basina: "+HAL.map((_,h)=>SORULAR.filter(q=>q.h===h).length).join(",")');
res.teshis_lint360=await ev(lint);
const sim=(flaw)=>`(()=>{ $('#basla').click(); let g=0, log=[];
  while(!$('#soruEkrani').hidden && g++<80){
    const c=ddCur(), q=SORULAR[c.qi];
    let k=c.siklar.findIndex(o=>${flaw}===q.h?!o.d:!!o.d);
    document.querySelectorAll('#siklar .sik')[k].click();
    log.push('h'+(q.h+1)+(${flaw}===q.h?'x':'o'));
    $('#siradaki').click();
  }
  const d=ddDurum();
  return JSON.stringify({log:log.join(' '),st:d.st.join(''),kirik:d.kirik,bitti:d.bitti,sonucGorunur:!$('#sonucEkrani').hidden,kod:$('#kodMetin').textContent,ozet:$('.sonuc-kutu h3').textContent})})()`;
const N8=8;
res.hepsiniBilen=await ev(sim(-1));
const kodHepsi=JSON.parse(res.hepsiniBilen).kod;
await ev(`$('.yeniden').click()`);
res.coz_hepsiniBilen=await ev(`(()=>{const d=coz(${JSON.stringify(kodHepsi)});return JSON.stringify(d)})()`);
res.flaws=[];
for(let f=0;f<N8;f++){
  await nav('ogr-teshis-mat8-unite'+N+'.html');
  const raw=await ev(sim(f));let r;try{r=JSON.parse(raw)}catch(e){console.log('RAW',raw);throw e}if(!r.kod){console.log('RAW',raw)}
  // kod coz aynı durum mu
  const c=JSON.parse(await ev(`JSON.stringify(coz(${JSON.stringify(r.kod)}))`));
  const d=JSON.parse(await ev(`JSON.stringify(ddDurum().st)`));
  const same=JSON.stringify(c.st)===JSON.stringify(d);
  // UI kod çözümü
  await ev(`$('.yeniden').click();document.querySelector('details').open=true;$('#kodGiris').value=${JSON.stringify(r.kod.toLowerCase())};$('#kodCoz').click()`);
  const ui=await ev(`document.querySelector('#kodSonuc .sonuc-kutu h3')?.textContent||document.querySelector('#kodSonuc').textContent`);
  res.flaws.push(`flaw h${f+1}: kirik=h${r.kirik===null?'-':r.kirik+1} ${r.kirik===f?'OK':'HATA'} st=${r.st} kod=${r.kod} kodDurumAyni=${same} ui="${ui}"`);
}
// hatalı kod
res.hataliKod=await ev(`JSON.stringify([coz('AAAAAAAA'),coz('12'),coz('0000-000'+'1')])`);
// serbest mod
await nav('ogr-teshis-mat8-unite'+N+'.html');
res.serbest=await ev(`(()=>{ $('#serbest').click(); let g=0,n=0; while(!$('#soruEkrani').hidden&&g++<30){const c=ddCur();document.querySelectorAll('#siklar .sik')[c.siklar.findIndex(o=>!!o.d)].click();n++;$('#siradaki').click()} return n+' soru; kirik='+ddDurum().kirik+' st='+ddDurum().st.join('')+' kod='+$('#kodMetin').textContent})()`);
// ekran görüntüleri
await nav('ogr-teshis-mat8-unite'+N+'.html');
await ev(`$('#basla').click()`);
await shot('teshis-soru-mobil',390,860,false);
await ev(`(()=>{const c=ddCur();document.querySelectorAll('#siklar .sik')[c.siklar.findIndex(o=>!o.d)].click();$('#ipucuBtn')})()`);
await shot('teshis-yanlis-koyu',390,860,true);
await ev(`(()=>{let g=0;while(!$('#soruEkrani').hidden&&g++<80){const c=ddCur();if(!c.cevaplandi){const q=SORULAR[c.qi];document.querySelectorAll('#siklar .sik')[c.siklar.findIndex(o=>q.h===2?!o.d:!!o.d)].click()}$('#siradaki').click()}})()`);
await shot('teshis-sonuc-genis',900,900,false);
res.teshis_konsol=logs.splice(0);
console.log(JSON.stringify(res,null,1));
chrome.kill();process.exit(0);
