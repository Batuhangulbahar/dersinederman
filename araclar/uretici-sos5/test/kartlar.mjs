// Sosyal 5 konu kartlarını (keşif) tarayıcıda dener. Kullanım: node araclar/uretici-sos5/test/kartlar.mjs <çıktı klasörü> [N ...]
// Her kartın her sekmesi: taşma, kesilen yazı, 44 px altı düğme. Etkinlikler, sorular, ilerleme, şıkların karışması, azaltılmış hareket, konsol.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const out = process.argv[2], uniteler = process.argv.length > 3 ? process.argv.slice(3) : ['1', '2', '3'], port = 9541;
const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
fs.mkdirSync(out, { recursive: true });
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + path.resolve(out, 'prof-kart'), '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const bekle = ms => new Promise(r => setTimeout(r, ms));
let sekmeler;
for (let i = 0; i < 40 && !sekmeler; i++) { await bekle(300); try { sekmeler = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { /* tarayıcı açılıyor */ } }
const ws = new WebSocket(sekmeler.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let no = 0; const bek = {}; let hata = 0;
const yaz = (iyi, ...m) => { if (!iyi) hata++; console.log(iyi ? 'TAMAM' : 'HATA ', ...m); };
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { bek[m.id]?.(m); delete bek[m.id]; } else if (m.method === 'Runtime.exceptionThrown') yaz(false, 'konsol', m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); else if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) yaz(false, 'konsol', m.params.args.map(a => a.value || a.description).join(' ')); };
const gonder = (method, params = {}) => new Promise(r => { bek[++no] = r; ws.send(JSON.stringify({ id: no, method, params })); });
const ev = async x => { const r = await gonder('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) yaz(false, 'betik', r.result.exceptionDetails.exception?.description); return r.result.result?.value; };
const cek = async ad => fs.writeFileSync(path.join(out, ad + '.png'), Buffer.from((await gonder('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'));
await gonder('Runtime.enable'); await gonder('Page.enable');
const medya = az => gonder('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: az ? 'reduce' : 'no-preference' }] });
for (const n of uniteler) {
  const adres = pathToFileURL(path.join(KOK, `sos5-unite${n}/ogr-kesif-sos5-unite${n}.html`)).href;
  const git = async (h = '') => { await gonder('Page.navigate', { url: 'about:blank' }); await gonder('Page.navigate', { url: adres + h }); await bekle(900); };
  await medya(true); await git(); await ev('localStorage.clear()');
  for (const [w, h] of [[1280, 720], [1920, 1080], [390, 844]]) {
    await gonder('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 500 });
    await git();
    const r = await ev(`(async()=>{const s=[],b=ms=>new Promise(r=>setTimeout(r,ms));for(let i=1;i<=9;i++){document.querySelectorAll('#chips a')[i-1].click();await b(60);const k=document.querySelector(i<9?'#h'+i:'#son'),t=[...k.querySelectorAll('.secici button')];
      for(const x of t.length?t:[null]){if(x){x.click();await b(40);}const yer='kart '+i+(x?' '+x.textContent:'');
        if(document.documentElement.scrollWidth>innerWidth)s.push(yer+': sayfa taşıyor');
        k.querySelectorAll('p,li,h2,h3,legend,.btn,.sik,.kart,.pusula div,input,select').forEach(e=>{const q=e.getBoundingClientRect();if(!q.width)return;if(e.scrollWidth>e.clientWidth+2&&!e.matches('input,select'))s.push(yer+': kesik '+e.textContent.trim().slice(0,30));if(q.right>innerWidth+1&&i<9)s.push(yer+': sağdan taşan '+e.textContent.trim().slice(0,30));if(e.matches('.btn,.sik,input,select')&&q.height<43.5)s.push(yer+': küçük '+e.textContent.trim().slice(0,20));});}}
      return s})()`);
    yaz(!r.length, `alan ${n} · ${w}×${h} · kart düzeni`, r.slice(0, 6).join(' | '));
  }
  await gonder('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
  await git();
  const e = await ev(`(async()=>{const o={},b=ms=>new Promise(r=>setTimeout(r,ms));
    o.cizim=[...document.querySelectorAll('[data-cizim]')].filter(f=>!f.querySelector('svg')).map(f=>f.dataset.cizim);
    o.yanilgi=[...document.querySelectorAll('.yanilgi')].filter(k=>{const d=k.querySelector('button');if(!d)return true;d.click();return !k.querySelector('.dogrusu').textContent}).length;
    o.ilk=[...document.querySelectorAll('.soru')].filter(f=>{const q=[...f.querySelectorAll('.sik')];let i=0;for(;i<q.length;i++){q[i].click();if(q[i].classList.contains('dogru'))break}f.dataset.i=i;return i===0}).length;
    o.soru=document.querySelectorAll('.soru').length;o.dogru=document.querySelectorAll('.sik.dogru').length;
    o.etkinlik={};document.querySelectorAll('[id$="Kap"]').forEach(k=>{if(k.querySelector('button[data-i]')){k.querySelectorAll('button[data-i]').forEach(x=>x.click());o.etkinlik[k.id]=k.querySelectorAll('[aria-pressed=true]').length===k.querySelectorAll('button').length;return}
      [...k.children].forEach(r=>{for(const x of r.querySelectorAll('button'))if(!x.disabled&&!r.querySelector('.birincil'))x.click()});const m=(document.getElementById(k.id.replace('Kap','Ozet'))||{}).textContent.match(/(\\d+)\\/(\\d+)/);o.etkinlik[k.id]=!!m&&m[1]===m[2]});
    document.querySelectorAll('[data-okundu]').forEach(x=>x.click());await b(50);o.ilerleme=document.getElementById('ilerSayi').textContent;
    o.hareket=document.querySelector('[data-hareket]').textContent;document.querySelector('[data-hareket]').click();o.acti=document.documentElement.classList.contains('hareket');
    const kirik=[];for(const a of document.querySelectorAll('a[href]'))if(!a.getAttribute('href').startsWith('#'))kirik.push(a.getAttribute('href'));o.bag=kirik;return o})()`);
  yaz(!e.cizim.length, `alan ${n} · çizimler`, e.cizim.join(' '));
  yaz(!e.yanilgi, `alan ${n} · "Doğrusu ne?" kutuları`, e.yanilgi);
  yaz(e.dogru === e.soru && e.ilk < e.soru * .75, `alan ${n} · sorular: ${e.dogru}/${e.soru}, doğru şık ilk sırada ${e.ilk}`);
  yaz(Object.values(e.etkinlik).every(Boolean), `alan ${n} · etkinlikler`, JSON.stringify(e.etkinlik));
  yaz(e.ilerleme === '8/8', `alan ${n} · ilerleme ${e.ilerleme}`);
  yaz(e.hareket === 'Hareketi aç' && e.acti, `alan ${n} · hareket düğmesi`);
  const kirik = e.bag.filter(b => !fs.existsSync(path.join(KOK, `sos5-unite${n}`, b.split('#')[0])));
  yaz(!kirik.length, `alan ${n} · bağlantılar`, kirik.join(' '));
  await ev('localStorage.clear()'); await medya(false);
  for (const h of ['#h1', '#h4', '#h7']) { await git(h); await bekle(900); await cek(`alan${n}-${h.slice(1)}`); }
}
console.log(hata ? `${hata} hata` : 'hepsi temiz');
ws.close(); chrome.kill(); process.exit(hata ? 1 : 0);
