# -*- coding: utf-8 -*-
"""Ortak üretici: kesif ve teşhis sayfalarını üniteye özel verilerden üretir."""
import re, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
BASE_CSS = open(os.path.join(HERE, 'base.css'), encoding='utf-8').read()

EXTRA_CSS = """
sup,sub{font-size:.95em; line-height:0}
sup{position:relative; top:-.45em; vertical-align:baseline}
sub{position:relative; top:.3em; vertical-align:baseline}
.fr{display:inline-flex; flex-direction:column; vertical-align:middle; text-align:center; font-size:1em; line-height:1.25; margin:0 .15em}
.fr .u{border-bottom:1.5px solid currentColor; padding:0 .25em}
.fr .a{padding:0 .25em}
.kok{white-space:nowrap}
.kok .ic{border-top:1.5px solid currentColor; padding:0 .12em}
.m{white-space:nowrap}
.cozum{background:var(--dogru-acik); border-left:5px solid var(--dogru); border-radius:12px; padding:.75rem .9rem; margin:.9rem 0}
.cozum strong:first-child{display:block}
.sayidog{display:block; width:100%; height:auto}
.sonuc-kutu{border:2px solid var(--ana); border-radius:var(--yaricap); padding:1rem; background:var(--yuzey); margin:1rem 0}
.durum{display:inline-block; min-width:5.5rem; text-align:center; border-radius:999px; padding:0 .6rem; font-size:1rem; border:1px solid var(--cizgi)}
.durum.ok{background:var(--dogru-acik); color:var(--dogru); border-color:var(--dogru)}
.durum.kirik{background:var(--yanlis-acik); color:var(--yanlis); border-color:var(--yanlis)}
.durum.yok{color:var(--soluk)}
.liste{list-style:none; padding:0; margin:.5rem 0}
.liste li{display:flex; gap:.6rem; align-items:center; flex-wrap:wrap; padding:.35rem 0; border-bottom:1px solid var(--cizgi)}
.kod{font-family:ui-monospace,Consolas,monospace; font-size:1.4rem; letter-spacing:.12em; font-weight:700; background:var(--ana-acik); border-radius:10px; padding:.3rem .8rem; display:inline-block}
input[type=text]{font:inherit; min-height:44px; padding:.2rem .6rem; border-radius:10px; border:1px solid var(--ana); background:var(--yuzey); color:var(--metin); width:12rem; text-transform:uppercase}
.sik .harf{display:inline-block; min-width:1.6rem; font-weight:700; color:var(--ana)}
.ilerleme-soru{color:var(--soluk)}
.gizli{display:none}
"""

def m(s):
    """Mini matematik işaretlemesi -> HTML. ^(..) üst, _(..) alt, {a|b} kesir, √(..) kök."""
    s = re.sub(r'<(?=[\s0-9−=])', '&lt;', s)
    s = re.sub(r'√(\{[^{}]*\})', lambda mo: '√(' + mo.group(1) + ')', s)
    s = re.sub(r'√\(([^()]*)\)', r'<span class="kok">√<span class="ic">\1</span></span>', s)
    s = re.sub(r'√([0-9a-zA-Z]+)', r'<span class="kok">√<span class="ic">\1</span></span>', s)
    s = re.sub(r'\^\(([^()]*)\)', r'<sup>\1</sup>', s)
    s = re.sub(r'\^(−?[0-9a-zA-Z]+)', r'<sup>\1</sup>', s)
    s = re.sub(r'_\(([^()]*)\)', r'<sub>\1</sub>', s)
    s = re.sub(r'_([0-9a-zA-Z]+)', r'<sub>\1</sub>', s)
    for _ in range(3):
        s = re.sub(r'\{([^{}|]*)\|([^{}|]*)\}', r'<span class="fr"><span class="u">\1</span><span class="a">\2</span></span>', s)
    return s

def mj(o):
    """veri yapısındaki tüm metinlere m() uygula"""
    if isinstance(o, str): return m(o)
    if isinstance(o, list): return [mj(x) for x in o]
    if isinstance(o, dict): return {k: (mj(v) if isinstance(v, (str, list, dict)) else v) for k, v in o.items()}
    return o

def js(o):
    return json.dumps(o, ensure_ascii=False).replace('</', '<\\/')

def head(title, extra=''):
    return f'''<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>{title}</title>
<!-- Taslak: içerik öğretmen kontrolünden geçmeden yayına alınmaz. Tek dosya, internetsiz; dış kaynak yok. -->
<style>
{BASE_CSS}{EXTRA_CSS}{extra}
</style>
</head>
'''

# ------------------------------------------------------------------ KEŞİF
KESIF_JS = r"""
(function(){
'use strict';
var ON=%(ON)s, H=%(H)s;
var $=function(s,k){return (k||document).querySelector(s)};
var $$=function(s,k){return Array.prototype.slice.call((k||document).querySelectorAll(s))};
var NS='http://www.w3.org/2000/svg';
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function sayi(x,o){return x.toFixed(o===undefined?1:o).replace('.',',')}
function ls(f){try{return f()}catch(e){return null}}
var okunan={};
function oku(){H.forEach(function(h){okunan[h]=ls(function(){return localStorage.getItem(ON+'okundu-'+h)})==='1'})}
function ciz(){
  var n=0;
  H.forEach(function(h){
    if(okunan[h])n++;
    var b=$('[data-okundu="'+h+'"]');
    b.setAttribute('aria-pressed',okunan[h]?'true':'false');
    b.textContent=okunan[h]?'✓ Okudum (geri almak için dokun)':'Bu halkayı okudum';
    $('#chips a[href="#'+h+'"]').classList.toggle('okundu',okunan[h]);
  });
  $('#ilerSayi').textContent=n+'/'+H.length;
  var c=$('#ilerCubuk');c.setAttribute('aria-valuenow',n);c.firstElementChild.style.width=(n/H.length*100)+'%%';
}
$$('[data-okundu]').forEach(function(b){
  b.addEventListener('click',function(){
    var h=b.getAttribute('data-okundu');okunan[h]=!okunan[h];
    ls(function(){localStorage.setItem(ON+'okundu-'+h,okunan[h]?'1':'0')});ciz();
  });
});
$('#sifirla').addEventListener('click',function(){
  if(!window.confirm('Okundu işaretlerinin hepsi silinsin mi?'))return;
  H.forEach(function(h){okunan[h]=false;ls(function(){localStorage.removeItem(ON+'okundu-'+h)})});ciz();
});
oku();ciz();
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        $$('#chips a').forEach(function(a){a.removeAttribute('aria-current')});
        var a=$('#chips a[href="#'+e.target.id+'"]');
        a.setAttribute('aria-current','true');
        var ch=$('#chips');
        if(ch.scrollWidth>ch.clientWidth){ch.scrollLeft=a.offsetLeft-ch.clientWidth/2+a.offsetWidth/2}
      }
    });
  },{rootMargin:'-30%% 0px -60%% 0px'});
  $$('section.halka').forEach(function(s){io.observe(s)});
}
/* kendini yokla */
var SORU=%(SORU)s;
$$('[data-yokla]').forEach(function(kutu){
  var h=kutu.getAttribute('data-yokla');
  SORU[h].forEach(function(q,qi){
    var fs=document.createElement('fieldset');fs.className='soru';
    var lg=document.createElement('legend');lg.innerHTML=(qi+1)+'. '+q.q;fs.appendChild(lg);
    var ipB=document.createElement('button');ipB.type='button';ipB.className='btn';ipB.textContent='İpucu';
    var gec=document.createElement('p');gec.className='geri';gec.setAttribute('aria-live','polite');
    var yanlisSay=0,bitti=false;
    var ipuT=document.createElement('p');ipuT.className='geri i';ipuT.hidden=true;ipuT.innerHTML='İpucu: '+q.i;
    var gosB=document.createElement('button');gosB.type='button';gosB.className='btn';gosB.textContent='Cevabı göster';
    var btns=q.s.map(function(t,i){
      var b=document.createElement('button');b.type='button';b.className='sik';b.innerHTML='<span class="harf">'+'ABCD'[i]+')</span> '+t;
      b.addEventListener('click',function(){
        if(bitti)return;
        if(i===q.d){
          bitti=true;b.classList.add('dogru');
          gec.className='geri d';gec.innerHTML='Doğru. '+q.a;
          btns.forEach(function(x){x.disabled=true});ipB.hidden=true;ipuT.hidden=true;
          if(gosB.parentNode)gosB.parentNode.removeChild(gosB);
        }else{
          yanlisSay++;b.classList.add('yanlis');b.disabled=true;
          gec.className='geri y';gec.textContent='Henüz değil. Bir kez daha düşün; ipucuna bakabilirsin.';
          ipuT.hidden=false;
          if(yanlisSay>=2&&!gosB.parentNode){fs.appendChild(gosB)}
        }
      });
      fs.appendChild(b);return b;
    });
    gosB.addEventListener('click',function(){
      bitti=true;btns.forEach(function(x,i){x.disabled=true;if(i===q.d)x.classList.add('dogru')});
      gec.className='geri i';gec.innerHTML='Cevap: '+'ABCD'[q.d]+'. '+q.a;ipB.hidden=true;ipuT.hidden=true;
      if(gosB.parentNode)gosB.parentNode.removeChild(gosB);
    });
    ipB.addEventListener('click',function(){ipuT.hidden=!ipuT.hidden});
    fs.appendChild(ipB);fs.appendChild(ipuT);fs.appendChild(gec);
    kutu.appendChild(fs);
  });
});
%(EKJS)s
})();
"""

def kesif_page(U):
    """U: dict(no, tema, kod, title, halkalar=[{id,ad,sinif,html(anlatim), ornek, cozum, yanilgi, yokla:[...] , dene:html}], ekjs, ekcss)"""
    n = U['no']
    hs = U['halkalar']
    chips = ''.join(f'<a href="#{h["id"]}"><span class="no">H{i+1}</span> {h["kisa"]} <span class="ok" aria-hidden="true">✓</span></a>\n      ' for i, h in enumerate(hs))
    secs = ''
    for i, h in enumerate(hs):
        sec = f'''<!-- ============ {h["id"].upper()} ============ -->
<section class="halka" id="{h["id"]}" aria-labelledby="{h["id"]}b">
  <h2 id="{h["id"]}b"><span class="no">H{i+1}</span>{h["ad"]}</h2>
  {m(h["anlatim"])}
'''
        if h.get('dene'):
            sec += h['dene'] + '\n'
        sec += f'''  <div class="ornek"><strong>Örnek</strong>{m(h["ornek"])}</div>
  <div class="cozum"><strong>Çözümlü örnek</strong>{m(h["cozum"])}</div>
  <div class="yanilgi"><strong>Doğru sanılan yanlış</strong>{m(h["yanilgi"])}</div>
'''
        for k in h.get('kontrol', []):
            sec += f'  <!-- KONTROL: {k} -->\n'
        sec += f'''  <div class="yokla" data-yokla="{h["id"]}"><h3>Kendini yokla</h3></div>
  <div class="sag-alt"><button type="button" class="btn okundu-btn" data-okundu="{h["id"]}" aria-pressed="false">Bu halkayı okudum</button></div>
</section>

'''
        secs += sec
    soru = {h['id']: mj(h['yokla']) for h in hs}
    script = KESIF_JS % dict(ON=js(f'dd-mat8u{n}-'), H=js([h['id'] for h in hs]), SORU=js(soru), EKJS=U.get('ekjs', ''))
    out = head(f'8. Sınıf Matematik · {U["tema"]} · Keşfet', U.get('ekcss', ''))
    out += f'''<body>
<a class="atla" href="#icerik">İçeriğe geç</a>

<header class="ust">
  <span class="rozet">Taslak · öğretmen kontrolü bekliyor</span>
  <h1>{U["tema"]} · Keşfet</h1>
  <p class="giris">8. sınıf Matematik, {n}. ünite ({U["kod"]}). Halkaları sırayla oku, dokun ve dene, kendini yokla. Hiçbir yere ad yazman gerekmez; ilerlemen yalnız bu cihazda kalır.</p>
</header>

<nav class="menu" aria-label="Halka içindekiler">
  <div class="menu-ic">
    <div class="ilerleme">
      <span>Okunan: <b id="ilerSayi">0/{len(hs)}</b></span>
      <div class="cubuk" role="progressbar" aria-label="Okunan halka sayısı" aria-valuemin="0" aria-valuemax="{len(hs)}" aria-valuenow="0" id="ilerCubuk"><i></i></div>
      <button type="button" class="btn" id="sifirla">Sıfırla</button>
    </div>
    <div class="chips" id="chips">
      {chips}
    </div>
  </div>
</nav>

<main id="icerik">

{secs}</main>
<footer>
  <p>Halkaları okuduktan sonra teşhis testine geç: <a href="ogr-teshis-mat8-unite{n}.html">Kırık Halka teşhisi</a>.</p>
  <p class="not">Bu sayfa taslaktır; içerik öğretmen kontrolünden geçmeden yayına alınmaz. Program: Türkiye Yüzyılı Maarif Modeli, 8. sınıf Matematik ({U["kod"]}).</p>
</footer>
<script>{script}</script>
</body>
</html>
'''
    return out

# ------------------------------------------------------------------ TEŞHİS
TESHIS_JS = r"""
(function(){
'use strict';
var UNITE=%(UNITE)s, ON=%(ON)s, KESIF=%(KESIF)s;
var HAL=%(HAL)s;          /* [{id,ad}] sıra = zincir sırası, her halkanın önkoşulu bir önceki halkadır */
var SORULAR=%(SORULAR)s;  /* [{h:0..N-1, q, s:[{t,d,n}], i, a}] */
window.SORULAR=SORULAR; window.HAL=HAL;
var N=HAL.length, BASLA=%(BASLA)s;
var $=function(s,k){return (k||document).querySelector(s)};
var $$=function(s,k){return Array.prototype.slice.call((k||document).querySelectorAll(s))};
function ls(f){try{return f()}catch(e){return null}}
function karistir(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

/* ============ ÖĞRETMEN KODU ============
   Ad içermez. 35 bit durum -> 7 karakter + 1 kontrol karakteri = 8 karakter (XXXX-XXXX).
   Alfabe (32): 0-9 ve I,L,O,U dışındaki harfler. Bit düzeni (baştan sona):
     ünite(2) | halka durumları 8x2=16 (0 sorulmadı, 1 tamam, 2 kırık) | doğru(6) | soru(6) | mod(1: 0 uyarlamalı, 1 serbest) | ipucu(4)
   Kontrol karakteri: ilk 7 karakter değerlerinin (2i+1) ağırlıklı toplamı mod 32. Tek karakter hatasını her zaman yakalar. */
var ALF='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function kontrolHane(v){var t=0;for(var i=0;i<v.length;i++)t+=v[i]*(2*i+1);return t%%32}
/* kodla(durum) -> 'XXXX-XXXX'. durum={u,st:[N sayı 0-2],dogru,soru,mod,ipucu} */
function kodla(d){
  var x=0;
  function it(v,b){x=x*Math.pow(2,b)+Math.max(0,Math.min(Math.pow(2,b)-1,v|0))}
  it(d.u,2);for(var i=0;i<8;i++)it(d.st[i]||0,2);it(d.dogru,6);it(d.soru,6);it(d.mod,1);it(d.ipucu,4);
  var v=[];for(var k=0;k<7;k++){v.unshift(x%%32);x=Math.floor(x/32)}
  v.push(kontrolHane(v));
  var s=v.map(function(c){return ALF[c]}).join('');
  return s.slice(0,4)+'-'+s.slice(4);
}
/* coz(kod) -> durum nesnesi ya da {hata:'...'} */
function coz(kod){
  var s=String(kod||'').toUpperCase().replace(/[\s-]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1');
  if(s.length!==8)return {hata:'Kod 8 karakter olmalı.'};
  var v=[];for(var i=0;i<8;i++){var p=ALF.indexOf(s[i]);if(p<0)return {hata:'Kodda geçersiz karakter var: '+s[i]};v.push(p)}
  if(kontrolHane(v.slice(0,7))!==v[7])return {hata:'Kod yanlış yazılmış (kontrol hanesi tutmuyor). Bir daha dene.'};
  var x=0;for(var k=0;k<7;k++)x=x*32+v[k];
  function al(b){var p=Math.pow(2,b);var r=x%%p;x=Math.floor(x/p);return r}
  var ip=al(4),mod=al(1),soru=al(6),dg=al(6),st=[];
  for(var j=7;j>=0;j--)st[j]=al(2);
  var u=al(2);
  return {u:u,st:st,dogru:dg,soru:soru,mod:mod,ipucu:ip};
}
window.kodla=kodla;window.coz=coz;

/* ============ DURUM ============ */
var S=null;
function yeni(mod){
  S={mod:mod,st:[],gecmis:[],ipucu:0,kuyruk:[],yon:'yukari',bitti:false,kirik:null,
     cur:BASLA,sorulan:{},sonuclar:{}};
  for(var i=0;i<N;i++)S.st[i]=0;
  if(mod==='serbest'){
    var pool=[];HAL.forEach(function(_,h){pool.push(karistir(SORULAR.map(function(q,i){return q.h===h?i:-1}).filter(function(i){return i>=0})))});
    var sec=[];var turlar=karistir(HAL.map(function(_,i){return i}));
    turlar.forEach(function(h){if(pool[h].length)sec.push(pool[h].shift())});
    var kalan=karistir(turlar);var gi=0;
    while(sec.length<10&&gi<200){var h=kalan[gi%%kalan.length];gi++;if(pool[h].length)sec.push(pool[h].shift())}
    S.kuyruk=karistir(sec).slice(0,10);
  }
}
function halkaSorulari(h){return SORULAR.map(function(q,i){return q.h===h?i:-1}).filter(function(i){return i>=0})}
function siradakiSoru(){
  if(S.mod==='serbest'){return S.kuyruk.length?S.kuyruk.shift():null}
  var h=S.cur,asked=S.sorulan[h]||[];
  var hs=halkaSorulari(h);
  for(var i=0;i<hs.length;i++)if(asked.indexOf(hs[i])<0)return hs[i];
  return null;
}
/* uyarlamalı: bir halkanın sonucu */
function halkaDegerlendir(h){
  var r=S.sonuclar[h]||[];var n=r.length,c=r.filter(Boolean).length;
  if(n>=2&&c===2&&n===2)return 'gecti';
  if(n>=2&&c===0)return 'kaldi';
  if(n>=3)return c>=2?'gecti':'kaldi';
  return null;
}
function bUcuDene(){ /* A evresi yukarı doğru bitti: başlangıç halkasının altındaki sorulmamış halkaları sırayla (h1'den) doğrula */
  if(S.yon==='yukari'&&S.st[BASLA]===1&&BASLA>0&&!S.fazB){S.fazB=true;S.kirikA=S.kirik;S.kirik=null;S.bitti=false;S.cur=0;return true}
  return false;
}
function ilerlet(){ /* bir cevaptan sonra akışı yönet; true: yeni soru, false: bitti */
  if(S.mod==='serbest'){
    if(!S.kuyruk.length){bitirSerbest();return false}
    return true;
  }
  var h=S.cur,d=halkaDegerlendir(h);
  if(d===null)return true;
  if(S.fazB){ /* B evresi: h1'den başlangıç halkasına kadar sırayla; ilk kırık halka son sonuçtur */
    if(d==='gecti'){
      S.st[h]=1;
      if(h+1>=BASLA){S.kirik=S.kirikA;S.bitti=true;return false}
      S.cur=h+1;return true;
    }
    S.st[h]=2;S.kirik=h;S.bitti=true;return false;
  }
  if(d==='gecti'){
    S.st[h]=1;
    if(S.yon==='asagi'){S.kirik=h+1;S.bitti=true;return false}
    if(h>=N-1){S.bitti=true;S.kirik=null;return bUcuDene()}
    S.cur=h+1;return true;
  }else{
    S.st[h]=2;
    if(h===0){S.kirik=0;S.bitti=true;return false}
    if(S.st[h-1]===1){S.kirik=h;S.bitti=true;return bUcuDene()}
    S.yon='asagi';S.cur=h-1;return true;
  }
}
function bitirSerbest(){
  S.bitti=true;
  for(var h=0;h<N;h++){
    var r=S.sonuclar[h]||[];if(!r.length){S.st[h]=0;continue}
    var c=r.filter(Boolean).length;S.st[h]=(c*2>=r.length)?1:2;
  }
  var ilk=S.st.indexOf(2);S.kirik=ilk>=0?ilk:null;
}

/* ============ ARAYÜZ ============ */
var ekran={giris:$('#giris'),soru:$('#soruEkrani'),sonuc:$('#sonucEkrani')};
function goster(k){for(var a in ekran)ekran[a].hidden=(a!==k);window.scrollTo(0,0);var b=ekran[k].querySelector('h2');if(b){b.setAttribute('tabindex','-1');b.focus({preventScroll:true})}}
var cur={qi:null,siklar:null,cevaplandi:false,ipucuAcik:false};
function soruGoster(qi){
  var q=SORULAR[qi];cur={qi:qi,siklar:karistir(q.s),cevaplandi:false,ipucuAcik:false};
  var no=S.gecmis.length+1;
  $('#sNo').textContent='Soru '+no+(S.mod==='serbest'?' / 10':'');
  $('#sKonu').textContent='Konu: '+HAL[q.h].ad;
  $('#sMetin').innerHTML=q.q;
  var kutu=$('#siklar');kutu.innerHTML='';
  cur.siklar.forEach(function(o,i){
    var b=document.createElement('button');b.type='button';b.className='sik';
    b.innerHTML='<span class="harf">'+'ABCD'[i]+')</span> '+o.t;
    b.addEventListener('click',function(){cevapla(i)});kutu.appendChild(b);
  });
  $('#ipucuMetin').hidden=true;$('#ipucuMetin').innerHTML='İpucu: '+q.i;
  $('#ipucuBtn').hidden=false;$('#geriBildirim').hidden=true;$('#siradaki').hidden=true;
  goster('soru');
  $('#sMetin').setAttribute('tabindex','-1');
}
function cevapla(i){
  if(cur.cevaplandi)return;cur.cevaplandi=true;
  var q=SORULAR[cur.qi],o=cur.siklar[i],dogru=!!o.d;
  var bt=$$('#siklar .sik');
  bt.forEach(function(b,k){b.disabled=true;if(cur.siklar[k].d)b.classList.add('dogru');else if(k===i)b.classList.add('yanlis')});
  var gb=$('#geriBildirim');gb.hidden=false;
  gb.innerHTML=(dogru?'<p class="geri d"><b>Doğru.</b> ':'<p class="geri y"><b>Henüz değil.</b> Yanılgı notu: '+o.n+'</p><p class="geri i">')+'Çözüm: '+q.a+'</p>';
  $('#ipucuBtn').hidden=true;$('#ipucuMetin').hidden=true;
  var h=q.h;
  (S.sorulan[h]=S.sorulan[h]||[]).push(cur.qi);
  (S.sonuclar[h]=S.sonuclar[h]||[]).push(dogru);
  S.gecmis.push({qi:cur.qi,h:h,dogru:dogru,not:dogru?null:o.n,ipucu:cur.ipucuAcik});
  if(cur.ipucuAcik)S.ipucu++;
  var devam=ilerlet();
  var sb=$('#siradaki');sb.hidden=false;sb.textContent=devam?'Sonraki soru':'Sonucu gör';
  sb.focus();
}
$('#ipucuBtn').addEventListener('click',function(){cur.ipucuAcik=true;$('#ipucuMetin').hidden=false});
$('#siradaki').addEventListener('click',function(){
  if(S.bitti){sonucGoster();return}
  var qi=siradakiSoru();if(qi===null){S.bitti=true;sonucGoster();return}
  soruGoster(qi);
});
function baslat(mod){yeni(mod);var qi=siradakiSoru();soruGoster(qi)}
$('#basla').addEventListener('click',function(){baslat('uyarlamali')});
$('#serbest').addEventListener('click',function(){baslat('serbest')});
$$('.yeniden').forEach(function(b){b.addEventListener('click',function(){goster('giris')})});

function durumDuzenle(){
  var dogru=S.gecmis.filter(function(g){return g.dogru}).length;
  return {u:UNITE,st:S.st.slice(),dogru:dogru,soru:S.gecmis.length,mod:S.mod==='serbest'?1:0,ipucu:S.ipucu};
}
function kirikHalka(st){var i=st.indexOf(2);return i>=0?i:null}
function sonucCiz(d,gecmis,kutu){
  var kirik=kirikHalka(d.st);kutu=kutu||$('#sonucIcerik');
  var h='';
  if(kirik!==null){
    h+='<div class="sonuc-kutu"><h3 style="margin-top:0">Önce H'+(kirik+1)+': '+HAL[kirik].ad+'</h3>'+
       '<p>Önce bu halkayı çalış, sonra bir üstüne geç.</p>'+
       '<p><a class="btn birincil" style="display:inline-flex;align-items:center;text-decoration:none" href="'+KESIF+HAL[kirik].id+'">3B derste H'+(kirik+1)+'\'e git</a></p></div>';
  }else if(d.st.indexOf(1)>=0){
    h+='<div class="sonuc-kutu"><h3 style="margin-top:0">Kontrol edilen halkaların hepsi tamam</h3><p>Zinciri sağlam görünüyor. Serbest denemeyle farklı sorularda kendini sınayabilirsin.</p></div>';
  }else{
    h+='<div class="sonuc-kutu"><h3 style="margin-top:0">Henüz sonuç yok</h3></div>';
  }
  h+='<h3>Halka durumu</h3><ul class="liste">';
  HAL.forEach(function(x,i){
    var s=d.st[i],t=s===1?'Tamam':s===2?'Kırık':'Sorulmadı',c=s===1?'ok':s===2?'kirik':'yok';
    h+='<li><span class="durum '+c+'">'+t+'</span> <span><b>H'+(i+1)+'</b> '+x.ad+'</span>'+
       (s===2?' <a href="'+KESIF+x.id+'">Konuya git</a>':'')+'</li>';
  });
  h+='</ul>';
  h+='<p>'+d.soru+' sorudan '+d.dogru+' doğru'+(d.ipucu?' · ipucu kullanılan soru: '+d.ipucu:'')+(d.mod?' · serbest deneme':' · uyarlamalı teşhis')+'.</p>';
  if(gecmis){
    var notlar=[];gecmis.forEach(function(g){if(g.not&&notlar.indexOf(g.not)<0)notlar.push(g.not)});
    if(notlar.length){h+='<h3>Dikkat etmen gereken yanılgılar</h3><ul>';notlar.forEach(function(n){h+='<li>'+n+'</li>'});h+='</ul>'}
  }
  kutu.innerHTML=h;
}
function sonucGoster(){
  var d=durumDuzenle();sonucCiz(d,S.gecmis);
  var k=kodla(d);$('#kodMetin').textContent=k;
  ls(function(){localStorage.setItem(ON+'son',JSON.stringify({t:Date.now(),kod:k}))});
  goster('sonuc');
}
$('#kopyala').addEventListener('click',function(){
  var k=$('#kodMetin').textContent;
  try{navigator.clipboard.writeText(k).then(function(){$('#kopyaDurum').textContent='Kopyalandı.'},function(){$('#kopyaDurum').textContent='Kodu elle yaz: '+k})}catch(e){$('#kopyaDurum').textContent='Kodu elle yaz: '+k}
});
/* öğretmen: kod çöz */
function kodCoz(){
  var d=coz($('#kodGiris').value),c=$('#kodSonuc');
  if(d.hata){c.innerHTML='<p class="geri y">'+d.hata+'</p>';return}
  if(d.u!==UNITE){c.innerHTML='<p class="geri y">Bu kod başka bir ünitenin testine ait (ünite '+d.u+').</p>';return}
  c.innerHTML='';var kap=document.createElement('div');c.appendChild(kap);
  sonucCiz(d,null,kap);
}
$('#kodCoz').addEventListener('click',kodCoz);
$('#kodGiris').addEventListener('keydown',function(e){if(e.key==='Enter')kodCoz()});
var son=ls(function(){return JSON.parse(localStorage.getItem(ON+'son')||'null')});
if(son&&son.kod){$('#sonKod').hidden=false;$('#sonKodMetin').textContent=son.kod}
$('#sonKodGoster').addEventListener('click',function(){$('#kodGiris').value=$('#sonKodMetin').textContent;kodCoz();$('#kodGiris').scrollIntoView()});
window.ddDurum=function(){return S};window.ddCur=function(){return cur};
})();
"""

def teshis_page(U):
    n = U['no']
    hs = U['halkalar']
    sor = []
    for h_i, h in enumerate(hs):
        for q in h['sorular']:
            opts = []
            for j, t in enumerate(q['s']):
                opts.append({'t': t, 'd': 1 if j == q['d'] else 0, 'n': q['n'][j] if j != q['d'] else ''})
            sor.append({'h': h_i, 'q': q['q'], 's': opts, 'i': q['i'], 'a': q['a']})
    sor = mj(sor)
    hal = [{'id': h['id'], 'ad': m(h['ad'])} for h in hs]
    script = TESHIS_JS % dict(UNITE=n, ON=js(f'dd-mat8u{n}-'), KESIF=js(f'../mat8/index.html#t{n}'),
                              HAL=js(hal), SORULAR=js(sor), BASLA=U.get('basla', 3))
    out = head(f'8. Sınıf Matematik · {U["tema"]} · Kırık Halka teşhisi')
    out += ''.join(f'<!-- KONTROL: {k} -->\n' for k in U.get('kontrol_teshis', []))
    out += f'''<body>
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust">
  <span class="rozet">Taslak · öğretmen kontrolü bekliyor</span>
  <h1>{U["tema"]} · Kırık Halka teşhisi</h1>
</header>
<main id="icerik" style="max-width:820px;margin:0 auto;padding:0 1rem 3rem">

<section id="giris" class="halka">
  <h2>Hangi halkadan başlamalısın?</h2>
  <p>Birkaç LGS tarzı soruyla konu zincirindeki zayıf halkayı buluruz. Yanılırsan sorular bir önceki halkaya iner; doğru yaparsan yukarı çıkar. Sonunda "önce şu halkayı çalış" diye bir sonuç alırsın. Ad yazman gerekmez; sonuç yalnız bu cihazda kalır.</p>
  <div class="satir">
    <button type="button" class="btn birincil" id="basla">Teşhisi başlat</button>
    <button type="button" class="btn" id="serbest">10 soruluk serbest deneme</button>
    <a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="../mat8/index.html#t{n}">Önce 3B dersler</a>
  </div>
  <p class="not">Her soruda ipucu isteyebilirsin. İpucu cevabı söylemez.</p>
  <p id="sonKod" hidden>Bu cihazdaki son sonuç kodu: <span class="kod" id="sonKodMetin"></span> <button type="button" class="btn" id="sonKodGoster">Çöz</button></p>
  <details style="margin-top:1rem"><summary style="min-height:44px;display:flex;align-items:center;cursor:pointer">Öğretmen: kod çöz</summary>
    <div class="satir"><label for="kodGiris">Öğrencinin kodu:</label> <input type="text" id="kodGiris" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX" aria-describedby="kodYardim"> <button type="button" class="btn" id="kodCoz">Çöz</button></div>
    <p class="not" id="kodYardim">8 karakterlik kod öğrencinin adını içermez; yalnız halka durumlarını ve doğru sayısını taşır.</p>
    <div id="kodSonuc" aria-live="polite"></div>
  </details>
</section>

<section id="soruEkrani" class="halka" hidden>
  <h2 id="sNo" style="font-size:1.1rem">Soru</h2>
  <p class="ilerleme-soru" id="sKonu"></p>
  <p id="sMetin" style="font-size:1.1rem"></p>
  <div id="siklar"></div>
  <div class="satir"><button type="button" class="btn" id="ipucuBtn">İpucu</button></div>
  <p class="geri i" id="ipucuMetin" hidden></p>
  <div id="geriBildirim" aria-live="polite" hidden></div>
  <div class="sag-alt"><button type="button" class="btn birincil" id="siradaki" hidden>Sonraki soru</button></div>
</section>

<section id="sonucEkrani" class="halka" hidden>
  <h2>Sonuç</h2>
  <div id="sonucIcerik"></div>
  <h3>Öğretmen kodu</h3>
  <p>Bu kodu öğretmenine verirsen sonucunu görebilir. Kod adını içermez.</p>
  <p><span class="kod" id="kodMetin"></span> <button type="button" class="btn" id="kopyala">Kopyala</button> <span id="kopyaDurum" aria-live="polite"></span></p>
  <div class="satir"><button type="button" class="btn birincil yeniden">Yeniden başla</button></div>
</section>
</main>
<footer>
  <p>Konu anlatımı: <a href="../mat8/index.html#t{n}">3B dersler</a> ya da <a href="ogr-kesif-mat8-unite{n}.html">yazılı anlatım</a>. Program: Türkiye Yüzyılı Maarif Modeli, 8. sınıf Matematik ({U["kod"]}).</p>
  <p class="not">Taslak; içerik öğretmen kontrolünden geçmeden yayına alınmaz.</p>
</footer>
<script>{script}</script>
</body>
</html>
'''
    return out


# ------------------------------------------------------------------ README
PROGRAM_OZET = '''## Program: 8. sınıf Matematik, ilk üç tema (Türkiye Yüzyılı Maarif Modeli)

Kaynak (resmî): <https://tymm.meb.gov.tr/ogretim-programlari/ortaokul-matematik-dersi/9> (8. sınıf dizin sayfası; 12 Aralık 2026'da okundu). Sayfaların güncelleme tarihleri 24–28.08.2026'dır.

> **Not:** Bu programın 2026-27'de 8. sınıfa uygulandığı, ekip kaptanının (Batu) beyanıyla esas alındı; TYMM sayfaları uygulama yılını açıkça yazmıyor. Bazı ders siteleri bu yıl 8. sınıfta hâlâ 2018 programının işlendiğini yazıyor (resmî olmayan kaynaklar). Karar: Yeni Maarif (TYMM) programı esas. Klasör adları `mat8-unite1…3`, sırasıyla 1., 2., 3. **tema**dır.

| Klasör | Tema (ders saati) | Öğrenme çıktıları (kod: başlık) | Kaynak |
|---|---|---|---|
| `mat8-unite1` | Sayılar ve Nicelikler (38) | MAT.8.1.1 üslü ifadeler (taban rasyonel, üs tam sayı) · MAT.8.1.2 kareköklü ifadeler · MAT.8.1.3 rasyonel / irrasyonel sayılar · MAT.8.1.4 gerçek sayılar ve sayı aralıkları | <https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/472> |
| `mat8-unite2` | Cebirsel Düşünme ve Değişimler (42) | MAT.8.2.1 dik koordinat sistemi · MAT.8.2.2 doğrusal ilişkiler ve doğrusal fonksiyonlar · MAT.8.2.3 iki doğrusal fonksiyonun birbirine göre durumu · MAT.8.2.4 doğrusal fonksiyon problemleri ve algoritma | <https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/473> |
| `mat8-unite3` | Geometrik Şekiller (39) | MAT.8.3.1 üçgende açı-kenar ilişkisi · MAT.8.3.2 üçgen eşitsizliği · MAT.8.3.3 eş üçgen oluşturmak için yeterli elemanlar · MAT.8.3.4 benzer üçgen oluşturmak için yeterli elemanlar · MAT.8.3.5 Pisagor bağıntısı · MAT.8.3.6 açı-kenar, üçgen eşitsizliği ve Pisagor problemleri | <https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/474> |

Programın sonraki temaları (bu çalışmada kapsam dışı): 4. Geometrik Nicelikler · 5. Dönüşüm · 6. İstatistiksel Araştırma Süreci · 7. Veriden Olasılığa.

'''

def readme(U):
    n = U['no']; hs = U['halkalar']
    s = f'# 8. sınıf Matematik · {n}. tema: {U["tema"]} ({U["kod"]})\n\n> Taslak. Bilimsel/matematiksel içerik öğretmen kontrolünden geçmeden yayına alınmaz.\n\n'
    if n == 1:
        s += PROGRAM_OZET
    else:
        s += f'Program ve kaynak bilgisi için bkz. [`../mat8-unite1/README.md`](../mat8-unite1/README.md). Bu klasör **{n}. tema**dır: {U["tema"]}. Kaynak: <{U["kaynak"]}>. Programın 2026-27\'de 8. sınıfa uygulandığı Batu\'nun beyanıyla esas alındı; TYMM sayfası uygulama yılını açıkça yazmıyor.\n\n'
    s += f'## Öğrenme çıktıları ({U["tema"]})\n\n' + '\n'.join(f'- **{k}** {t}' for k, t in U['kazanim']) + '\n\n'
    s += f'''| Dosya | Kim için | Ne yapar |
|---|---|---|
| `ogr-kesif-mat8-unite{n}.html` | Öğrenci | Konu anlatımı (örnek, çözümlü örnek, yanılgı kutusu, ipuçlu "kendini yokla") + "Dokun ve dene" etkileşimleri |
| `ogr-teshis-mat8-unite{n}.html` | Öğrenci / öğretmen | LGS tarzı {sum(len(h["sorular"]) for h in hs)} soru, uyarlamalı Kırık Halka teşhisi, 10 soruluk serbest deneme, öğretmen kodu |

İki sayfa da **tek dosya HTML**, internetsiz çalışır (dış CDN, yazı tipi, görsel yok), öğrenci adı istemez, sonuç yalnız cihazda (`localStorage`, önek `dd-mat8u{n}-`) kalır.

## Konu zinciri (iki sayfanın ortak sözleşmesi)

Halka kimlikleri iki sayfada **aynen** kullanılır. Teşhis sonucu "Önce H3'ü çalış" derken 3B derslerdeki aynı halkaya (`../mat8/index.html#t{n}h3`) bağlantı verir; yazılı anlatımda karşılığı `#h3` bölümüdür. Zincirde her halkanın önkoşulu bir önceki halkadır (sınıf sütunu, halkanın ilk öğrenildiği sınıf düzeyini gösterir).

| Kimlik | Halka | Önkoşul (sınıf) | Sık yanılgı |
|---|---|---|---|
''' + '\n'.join(f'| `{h["id"]}` | {re.sub("<[^>]+>", "", m(h["ad"]))} | {h["sinif"]} | {h["yan_kisa"]} |' for h in hs) + f'''

## Teşhis testinin tasarımı

- **{sum(len(h["sorular"]) for h in hs)} soru**, her halkada {len(hs[0]["sorular"])} soru; her sorunun 4 şıkkı, **tek doğru** cevabı var; her yanlış şıkkın yanılgı notu, her sorunun ipucu ve kısa çözümü var.
- **Uyarlamalı akış:** H{U.get("basla", 3) + 1} halkasından başlar. Bir halka 2 soruyla yoklanır (ikisi doğru → geçti, ikisi yanlış → kaldı, biri doğru biri yanlış → 3. soru karar verir). Geçerse bir üst halkaya çıkar; kalırsa bir **önkoşul** halkasına iner. Kalan halkanın altındaki halka geçmişse kırık halka orasıdır. Yukarı çıkıp hepsini geçen öğrenci için, başlangıç halkasının altındaki halkalar H1'den başlayarak sırayla doğrulanır.
- **Serbest deneme:** her halkadan en az bir soru olmak üzere 10 soru; halkada doğru oranı %50'nin altındaysa "kırık" işaretlenir.
- **Öğretmen kodu (`XXXX-XXXX`, 8 karakter, ad içermez):** 35 bit durum → 7 karakter + 1 kontrol karakteri. Alfabe: `0123456789ABCDEFGHJKMNPQRSTVWXYZ` (I, L, O, U yok). Bit düzeni: ünite(2) · halka durumları 8×2 (0 sorulmadı, 1 tamam, 2 kırık) · doğru(6) · soru(6) · mod(1) · ipucu(4). Kontrol karakteri: ilk 7 değerin (2i+1) ağırlıklı toplamı mod 32. `kodla(durum)` ve `coz(kod)` sayfa betiğinde ayrı, belgeli iki fonksiyondur. Kodu çözme: sayfadaki "Öğretmen: kod çöz" bölümü.
'''
    ks = []
    for h in hs:
        for k in h.get('kontrol', []):
            ks.append(f'- {h["id"]}: {k}')
    ks += [f'- teşhis: {k}' for k in U.get('kontrol_teshis', [])]
    s += '\n## Öğretmenin kontrol etmesi gerekenler (`<!-- KONTROL -->` işaretleri)\n\n' + ('\n'.join(ks) if ks else '- (yok)') + '\n'
    return s
