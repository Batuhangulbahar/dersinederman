// node araclar/test/ders3d.mjs <depo kökü> <fen8|mat8> <çıktı klasörü>: bütün 3B dersleri adım adım gezer (yanlış ve doğru cevap), konsol/taşma/yıldız denetler
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const kok = process.argv[2], ad = process.argv[3], out = process.argv[4] || 'ders-test', port = ad === 'fen8' ? 9551 : 9552; fs.mkdirSync(out, { recursive: true });
const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + out + '/prof', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const bek = ms => new Promise(r => setTimeout(r, ms)); let t; for (let i = 0; i < 40 && !t; i++) { await bek(300); try { t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch {} }
const ws = new WebSocket(t.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let no = 0; const p = {}; let log = [];
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { p[m.id]?.(m); delete p[m.id]; } else if (m.method === 'Runtime.exceptionThrown') log.push('HATA ' + (m.params.exceptionDetails.exception?.description || '').slice(0, 250)); else if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) log.push('KONSOL ' + m.params.args.map(a => a.value || a.description).join(' ').slice(0, 200)); };
const S = (method, params = {}) => new Promise(r => { p[++no] = r; ws.send(JSON.stringify({ id: no, method, params })); }), ev = async x => { const r = await S('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) log.push('EV ' + r.result.exceptionDetails.exception?.description?.slice(0, 250)); return r.result.result?.value; };
await S('Runtime.enable'); await S('Page.enable'); const adres = pathToFileURL(`${kok}/${ad}/index.html`).href; let toplam = 0, iyi = 0;
for (const [w, h] of [[1280, 720], [390, 844]]) { await S('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 500 });
  for (let u = 1; u <= 3; u++) for (let d = 1; d <= 8; d++) { const id = `t${u}h${d}`; log = []; await S('Page.navigate', { url: 'about:blank' }); await S('Page.navigate', { url: adres + '#' + id }); await bek(700);
    const r = await ev(`(async()=>{const b=ms=>new Promise(r=>setTimeout(r,ms));if(!window.DD)return{yok:1};if(!document.querySelector('#panel.adimli'))return{yok:1};const o={s:[],adim:0};
      for(let g=0;g<14;g++){const P=document.querySelector('#panel'),G=P.querySelector('.govde');o.adim++;await b(90);const yer='adım '+o.adim;
        const tek=G.querySelectorAll('.tek button');if(tek.length){for(let k=0;k<12&&!tek[1].disabled;k++){tek[1].click();await b(25)}for(let k=0;k<14&&!tek[0].disabled;k++){tek[0].click();await b(15)}if(!G.querySelector('.kural b'))o.s.push(yer+' kural açılmadı')}
        const ey=G.querySelector('.eylem');if(ey){ey.click();await b(60);ey.click();await b(60);}
        const sik=[...G.querySelectorAll('.sik button')];if(sik.length){for(const x of sik){x.click();await b(50);if(x.className==='iyi')break}if(!G.querySelector('.sik .iyi'))o.s.push(yer+' doğru şık yok')}
        const so=P.querySelector('.sonra');let k=0;while(k++<8&&/Çözmeye başla|Sonraki satır/.test(so.textContent)){so.click();await b(60)}
        if(G.scrollHeight>G.clientHeight+3&&getComputedStyle(G).overflowY==='hidden')o.s.push(yer+' yazı kesik');if(P.scrollWidth>P.clientWidth+2)o.s.push(yer+' panel taşıyor');
        if(/undefined|NaN/.test(P.textContent+document.querySelector('#etiketler').textContent))o.s.push(yer+' bozuk yazı');
        if(/Sıradaki ders|testi/.test(so.textContent)){o.durum=G.querySelector('.durum')?.textContent.slice(0,24);break}so.click()}return o})()`);
    if (r?.yok) { if (w > 500) console.log(id, 'yazılı anlatım'); continue; } toplam++; const s = [...(r?.s || ['yanıt yok']), ...log]; if (!s.length && r.durum?.startsWith('★')) iyi++; else console.log(w, id, r?.adim, r?.durum, s.slice(0, 4).join(' | ')); } }
console.log(`${ad}: ${iyi}/${toplam} ders gezisi temiz`); ws.close(); ch.kill(); process.exit(0);
