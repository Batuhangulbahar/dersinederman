/* 8. sınıf Matematik · Sayı Adaları: 3B motor (kamera, etiketler, ekranlar, panel). Dersler ada1-3.js, metin ve sorular veri.js içinde. Ağ isteği yok. */
(function(){
'use strict';
const T3=THREE, V=(x=0,y=0,z=0)=>new T3.Vector3(x,y,z), $=s=>document.querySelector(s);
const DIK=innerWidth/innerHeight<.8; // telefon: harita yukarıdan aşağıya dizilir
const AZ=matchMedia('(prefers-reduced-motion: reduce)').matches;
const D=window.DD={V,AZ,DIK};

/* ---------- yardımcılar ---------- */
D.renk=h=>new T3.Color(h).convertSRGBToLinear();
D.rng=s=>()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};
D.gurultu=function(tohum){
  const r=D.rng(tohum),P=new Float32Array(65536);for(let i=0;i<65536;i++)P[i]=r();
  const y=t=>t*t*(3-2*t),at=(a,b)=>P[((b&255)<<8)|(a&255)];
  const v=(a,b)=>{const i=Math.floor(a),j=Math.floor(b),u=y(a-i),w=y(b-j);return (at(i,j)*(1-u)+at(i+1,j)*u)*(1-w)+(at(i,j+1)*(1-u)+at(i+1,j+1)*u)*w;};
  return(a,b,o=4)=>{let s=0,f=1,g=.5,n=0;for(let i=0;i<o;i++){s+=v(a*f+i*17,b*f+i*31)*g;n+=g;f*=2;g*=.5;}return s/n;};
};
D.doku=function(w,h,fn,piksel){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
  const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;t.anisotropy=4;if(piksel){t.magFilter=T3.NearestFilter;t.minFilter=T3.LinearMipmapLinearFilter;}return t;};
D.yuvarlakKup=function(r=.1,n=5){const g=new T3.BoxGeometry(1,1,1,n,n,n),p=g.attributes.position,N=g.attributes.normal,v=V(),i=V(),k=.5-r;
  for(let a=0;a<p.count;a++){v.fromBufferAttribute(p,a);
    // kenar halkalarını köşe yarıçapına yaklaştır
    ['x','y','z'].forEach(e=>{const s=Math.sign(v[e]),m=Math.abs(v[e]);if(m<.499&&m>.5-1.01/n)v[e]=s*k;});
    i.copy(v).clampScalar(-k,k);v.sub(i);if(v.lengthSq()>0)v.normalize();N.setXYZ(a,v.x,v.y,v.z);v.multiplyScalar(r).add(i);p.setXYZ(a,v.x,v.y,v.z);}
  return g;};
D.mesh=function(geo,mat,x,y,z,ana){const m=new T3.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);m.castShadow=m.receiveShadow=true;if(ana)ana.add(m);return m;};
D.kiris=function(m,a,b,kalin){const d=b.clone().sub(a),L=Math.max(d.length(),1e-4);m.position.copy(a).addScaledVector(d,.5);m.scale.set(kalin,L,kalin);m.quaternion.setFromUnitVectors(V(0,1,0),d.divideScalar(L));m.visible=L>.01;};
const yumusak=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;

/* sayı ve metin biçimleri */
D.say=n=>String(Math.round(n*100)/100).replace('-','−').replace('.',',');
D.us=n=>`<sup>${D.say(n)}</sup>`;
D.kes=(p,q)=>`${p<0?'−':''}<span class="fr"><span class="u">${Math.abs(p)}</span><span class="a">${q}</span></span>`;
D.kok=n=>`<span class="kok">√<span class="ic">${n}</span></span>`;
D.par=n=>n<0?`(${D.say(n)})`:D.say(n);
D.dogru=(m,n)=>m?`${m===1?'':m===-1?'−':D.say(m)}x${n?` ${n>0?'+':'−'} ${D.say(Math.abs(n))}`:''}`:D.say(n);

/* hedefe yumuşak giden parçalar */
class Kayan{
  constructor(hiz=7){this.h=hiz;this.l=new Map();}
  git(m,p,s,r,gecik=0){let k=this.l.get(m);const ilk=!k;if(ilk)this.l.set(m,k={});k.p=p||k.p||m.position.clone();k.s=(typeof s==='number'?V(s,s,s):s)||k.s||m.scale.clone();k.r=r||k.r||[m.rotation.x,m.rotation.y,m.rotation.z];k.t=AZ?0:gecik;if(ilk)this.koy(m,k,1);}
  hemen(m){const k=this.l.get(m);if(k)this.koy(m,k,1);}
  koy(m,k,a){m.position.lerp(k.p,a);m.scale.lerp(k.s,a);['x','y','z'].forEach((e,i)=>m.rotation[e]+=(k.r[i]-m.rotation[e])*a);}
  tik(dt){const a=AZ?1:1-Math.exp(-dt*this.h);this.l.forEach((k,m)=>{if(k.t>0){k.t-=dt;return;}this.koy(m,k,a);});}
}
D.Kayan=Kayan;

/* ---------- hareketli küp havuzu ---------- */
class Kupler{
  constructor(geo,mat,adet,ana){this.m=new T3.InstancedMesh(geo,mat,adet);this.m.castShadow=this.m.receiveShadow=true;this.m.frustumCulled=false;ana.add(this.m);
    this.it=[];const b=new T3.Color(1,1,1);for(let i=0;i<adet;i++){this.it.push({p:V(),y:0,s:V(),p0:V(),y0:0,s0:V(),p1:V(),y1:0,s1:V(),t:9,sure:1,yay:0});this.m.setColorAt(i,b);}
    this.o=new T3.Object3D();this.canli=true;}
  git(i,p,s,yaw=0,renk=null,gecik=0,yay=0,sure=.55){const k=this.it[i];if(k.s.x<.001)k.p.copy(p),k.y=yaw;
    k.p0.copy(k.p);k.s0.copy(k.s);k.y0=k.y;k.p1.copy(p);k.s1.copy(s);k.y1=yaw;k.t=AZ?sure:-gecik;k.sure=sure;k.yay=AZ?0:yay;if(renk){this.m.setColorAt(i,renk);this.m.instanceColor.needsUpdate=true;}this.canli=true;}
  sakla(i){const k=this.it[i];if(k.s1.x>0||k.s.x>0)this.git(i,k.p,V(),k.y,null,0,0,.2);}
  guncelle(dt){if(!this.canli)return;let c=false;const o=this.o;
    this.it.forEach((k,i)=>{k.t=Math.min(k.t+dt,k.sure);const a=yumusak(Math.max(0,k.t/k.sure));if(k.t<k.sure)c=true;
      k.p.lerpVectors(k.p0,k.p1,a);k.s.lerpVectors(k.s0,k.s1,a);k.y=k.y0+(k.y1-k.y0)*a;
      o.position.copy(k.p);o.position.y+=Math.sin(Math.PI*a)*k.yay;o.rotation.y=k.y;o.scale.copy(k.s);o.updateMatrix();this.m.setMatrixAt(i,o.matrix);});
    this.m.instanceMatrix.needsUpdate=true;this.canli=c;}
}

D.Kupler=Kupler;

/* ---------- dersler ---------- */
D.dersler={};D.ders=(id,o)=>D.dersler[id]=o;
const ANAHTAR='dd-mat8-3d';let kayit={};try{kayit=JSON.parse(localStorage.getItem(ANAHTAR))||{};}catch(_){}
const kaydet=()=>{try{localStorage.setItem(ANAHTAR,JSON.stringify(kayit));}catch(_){}};

/* ---------- iskelet ---------- */
D.basla=function(T,VERI){
  document.body.innerHTML=`
  <canvas id="tuval" role="img" aria-label="Döndürülebilir 3B sahne"></canvas>
  <div id="etiketler"></div>
  <header id="ust"><a class="marka" href="#" aria-label="Sayı Adaları, haritaya dön"><b>${T.ad}</b><span>8. sınıf Matematik</span></a>
    <nav aria-label="Site"><a href="../index.html#/sinif/8/mat">Dersime Derman</a></nav></header>
  <main id="karsila"><h1>${T.slogan}</h1><p>${T.aciklama}</p></main>
  <aside id="panel" hidden></aside>
  <div id="perde"></div>`;
  let rnd;
  try{rnd=new T3.WebGLRenderer({canvas:$('#tuval'),antialias:true,powerPreference:'high-performance'});}
  catch(e){document.body.classList.add('duz');$('#karsila').innerHTML='<h1>3B sahne açılamadı</h1><p>Bu tarayıcı 3B sahneyi desteklemiyor. Konuları yazılı anlatımdan okuyabilirsin:</p><ul>'+VERI.map((t,i)=>`<li><a href="../mat8-unite${i+1}/ogr-kesif-mat8-unite${i+1}.html">${t.ad}</a></li>`).join('')+'</ul>';return;}
  rnd.setPixelRatio(Math.min(devicePixelRatio||1,1.75));rnd.outputEncoding=T3.sRGBEncoding;rnd.shadowMap.enabled=true;rnd.shadowMap.type=T3.PCFSoftShadowMap;
  const sahne=new T3.Scene(),kam=new T3.PerspectiveCamera(T.fov||38,1,.1,400);D.rnd=rnd;
  const ortamTik=T.ortam(sahne,D);

  /* kamera: hedefin çevresinde döner, panelin kapatmadığı alana ortalanır */
  const K={h:V(),y:0,e:.4,m:20,H:V(),Y:0,E:.4,Z:1,g:null,bos:{x:0,y:0,w:1,h:1},ox:0,oy:0};
  let W=1,Hh=1,ekran='harita',tema=-1,ders=null,dersNo=-1;
  function olc(){W=innerWidth;Hh=innerHeight;rnd.setSize(W,Hh,false);kam.aspect=W/Hh;
    const ust=$('#ust').getBoundingClientRect().bottom,p=$('#panel'),b={x:0,y:ust,w:W,h:Hh-ust};
    if(!p.hidden){const r=p.getBoundingClientRect();if(r.width>W*.6)b.h=r.top-ust;else b.w=r.left;}
    else b.h=$('#karsila').getBoundingClientRect().top-ust;
    b.h=Math.max(b.h,120);K.bos=b;}
  const uzaklik=g=>{const t=2*Math.tan(kam.fov*Math.PI/360);return Math.max(g.boy/(t*K.bos.h/Hh),g.en/(t*K.bos.w/Hh));};
  function bak(g,anlik){K.g=g;K.H.copy(g.hedef);K.Y=g.yaw;K.E=g.egim;K.Z=1;olc();if(anlik){K.h.copy(K.H);K.y=K.Y+(AZ?0:.3);K.e=K.E;K.m=uzaklik(g)*(AZ?1:1.4);}}
  function kamera(dt){const a=AZ?1:1-Math.exp(-dt*4.2);K.h.lerp(K.H,a);K.y+=(K.Y-K.y)*a;K.e+=(K.E-K.e)*a;K.m+=(uzaklik(K.g)*K.Z-K.m)*a;
    const ox=W/2-(K.bos.x+K.bos.w/2),oy=Hh/2-(K.bos.y+K.bos.h/2);K.ox+=(ox-K.ox)*a;K.oy+=(oy-K.oy)*a;
    const y=K.y+(K.sal||0);kam.position.set(K.h.x+Math.sin(y)*Math.cos(K.e)*K.m,K.h.y+Math.sin(K.e)*K.m,K.h.z+Math.cos(y)*Math.cos(K.e)*K.m);kam.lookAt(K.h);
    kam.setViewOffset(W,Hh,K.ox,K.oy,W,Hh);kam.updateMatrixWorld();}
  addEventListener('resize',olc);

  /* dokunma ve fare */
  const el=rnd.domElement,parmak=new Map();let yol=0,ara=0;const isin=new T3.Raycaster();
  el.addEventListener('pointerdown',e=>{parmak.set(e.pointerId,[e.clientX,e.clientY]);yol=0;try{el.setPointerCapture(e.pointerId);}catch(_){}});
  el.addEventListener('pointermove',e=>{const o=parmak.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];parmak.set(e.pointerId,[e.clientX,e.clientY]);yol+=Math.abs(dx)+Math.abs(dy);
    if(parmak.size===2){const [a,b]=[...parmak.values()],m=Math.hypot(a[0]-b[0],a[1]-b[1]);if(ara)K.Z=Math.min(1.5,Math.max(.55,K.Z*ara/m));ara=m;return;}
    const s=K.g.serbest||[1.2,.45];K.Y=Math.max(K.g.yaw-s[0],Math.min(K.g.yaw+s[0],K.Y-dx*.007));K.E=Math.max(Math.max(.03,K.g.egim-s[1]),Math.min(1.35,K.g.egim+s[1],K.E+dy*.005));});
  const birak=e=>{const tek=parmak.size===1;parmak.delete(e.pointerId);ara=0;if(!tek||yol>=7||ekran==='ders'||e.type!=='pointerup')return;
    isin.setFromCamera(new T3.Vector2(e.clientX/W*2-1,1-e.clientY/Hh*2),kam);const h=isin.intersectObjects(harita.grup,true)[0];if(!h)return;
    let n=h.object,durak,ada;while(n){if(n.userData.durak!==undefined)durak=n.userData.durak;if(n.userData.ada!==undefined)ada=n.userData.ada;n=n.parent;}
    if(ekran==='tema'&&ada===tema&&durak!==undefined)git(`t${ada+1}h${durak+1}`);else if(ada!==tema)git('t'+(ada+1));};
  el.addEventListener('pointerup',birak);el.addEventListener('pointercancel',birak);
  el.addEventListener('wheel',e=>{e.preventDefault();K.Z=Math.min(1.5,Math.max(.55,K.Z*(1+e.deltaY*.0008)));},{passive:false});

  /* sahneye bağlı yazılar */
  const yazilar=[],kutu=$('#etiketler'),gec=V();
  D.etiket=function(ic,ana,p,sinif='',dugme){const d=document.createElement(dugme?'button':'div');if(dugme){d.type='button';d.onclick=dugme;}d.className='etiket '+sinif;d.innerHTML=ic;kutu.appendChild(d);
    const o={d,ana,p,acik:true,son:ic,yaz(h){if(h!==o.son){o.son=h;d.innerHTML=h;}return o;},koy(x,y,z){o.p.set(x,y,z);return o;}};yazilar.push(o);return o;};
  function yaziCiz(){for(const o of yazilar){let g=o.acik,n=o.ana;while(n&&g){g=n.visible;n=n.parent;}if(g){gec.copy(o.p);o.ana.localToWorld(gec).project(kam);g=gec.z<1;}
    if(g!==o.g){o.g=g;o.d.style.display=g?'':'none';}if(g){let x=(gec.x+1)/2*W;const y=(1-gec.y)/2*Hh;if(o.d.tagName==='BUTTON'){const w=o.d.offsetWidth/2+8;x=Math.max(w,Math.min(W-w,x));}o.d.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;}}}

  /* ---------- sahneler ---------- */
  const hg=new T3.Group();sahne.add(hg);const harita=T.harita(hg,D);
  harita.grup.forEach((g,i)=>g.userData.ada=i);
  const zemin=[0,1,2].map(()=>null);
  const say=i=>VERI[i].dersler.filter(d=>kayit[`t${i+1}${d.id}`]).length;
  const dugum=harita.nokta.map((p,i)=>D.etiket('',hg,p,'dugum',()=>git('t'+(i+1))));
  const haritaYaz=()=>{dugum.forEach((d,i)=>d.yaz(`<small>${i+1}. Tema</small><b>${VERI[i].ad}</b><span>★ ${say(i)} / 8</span>`));VERI.forEach((t,i)=>t.dersler.forEach((d,j)=>harita.durak(i,j,!!kayit[`t${i+1}${d.id}`])));};
  haritaYaz();

  /* ---------- ekranlar (adres çubuğundaki # ile) ---------- */
  const git=h=>{if(location.hash.slice(1)===h)yonlen();else location.hash=h;};
  let sira=0;
  function gecis(f){const p=$('#perde'),n=++sira;if(AZ){f();return;}p.className='kapa';setTimeout(()=>{if(n!==sira)return;f();requestAnimationFrame(()=>p.className='ac');},360);}
  function yonlen(ilk){const m=/^t([1-3])(?:h([1-8]))?$/.exec(location.hash.slice(1)),t=m?+m[1]-1:-1,h=m&&m[2]?+m[2]-1:-1;
    if(h>=0){const f=()=>dersAc(t,h);ilk===true?f():gecis(f);}
    else if(t>=0){const f=a=>temaAc(t,a);ilk===true||ekran==='ders'?(ilk===true?f(true):gecis(()=>f(true))):f(false);}
    else{const f=a=>haritaAc(a);ilk===true?f(true):ekran==='ders'?gecis(()=>f(true)):f(false);}}
  addEventListener('hashchange',yonlen);
  addEventListener('keydown',e=>{if(e.key==='Escape'){if(ekran==='ders')git('t'+(tema+1));else if(ekran==='tema')git('');}});
  function sakla(){if(ders)ders.g0.visible=false;ders=null;zemin.forEach(z=>{if(z)z.g.visible=false;});hg.visible=true;}
  function haritaAc(anlik){const eski=tema;sakla();ekran='harita';tema=-1;document.body.className='';$('#panel').hidden=true;$('#karsila').hidden=false;dugum.forEach(d=>d.acik=true);harita.yakinda(false);haritaYaz();bak(harita.gorunum(),anlik);document.title='Sayı Adaları · 8. sınıf Matematik';if(eski>=0)requestAnimationFrame(()=>requestAnimationFrame(()=>dugum[eski].d.focus({preventScroll:true})));}
  function temaAc(i,anlik){sakla();ekran='tema';tema=i;document.body.className='temada';$('#karsila').hidden=true;dugum.forEach(d=>d.acik=false);harita.yakinda(true);haritaYaz();
    const p=$('#panel'),t=VERI[i];p.hidden=false;p.scrollTop=0;
    p.innerHTML=`<div class="bas"><button type="button" class="geri">← Adalar</button><p class="tema">${i+1}. Tema</p><h2 tabindex="-1">${t.ad}</h2><p class="ozet">Sıradaki taşa bas, dersi aç. İki soruyu da çözünce taş altına döner.</p></div>
    <ol class="duraklar">${t.dersler.map((d,j)=>`<li><a href="#t${i+1}${d.id}"${kayit[`t${i+1}${d.id}`]?' class="tamam"':''}><i>${j+1}</i><span>${d.ad}</span>${kayit[`t${i+1}${d.id}`]?'<em aria-label="tamamlandı">★</em>':''}</a></li>`).join('')}</ol>
    <a class="teshis" href="../mat8-unite${i+1}/ogr-teshis-mat8-unite${i+1}.html"><b>Kırık Halka testi</b><span>Bu temada hangi konuda takıldığını bul.</span></a>`;
    p.querySelector('.geri').onclick=()=>git('');bak(harita.yakin(i),anlik);document.title=`${t.ad} · Sayı Adaları`;p.querySelector('h2').focus({preventScroll:true});}
  function dersAc(i,j){const v=VERI[i].dersler[j],d=D.dersler[`t${i+1}${v.id}`];sakla();ekran='ders';tema=i;dersNo=j;ders=d;
    if(!zemin[i]){const g=new T3.Group();sahne.add(g);T.dersZemin(g,D,i);zemin[i]={g};}
    if(!d.g0){d.g0=new T3.Group();sahne.add(d.g0);d.kur(d.g0);}
    d.g0.visible=true;hg.visible=false;zemin[i].g.visible=true;document.body.className='derste';$('#karsila').hidden=true;panelKur(i,j,v,d);bak(d.gorunum,true);document.title=`${v.ad} · Sayı Adaları`;$('#panel h2').focus({preventScroll:true});}

  function panelKur(i,j,v,d){const p=$('#panel'),kimlik=`t${i+1}${v.id}`,ds=VERI[i].dersler;p.hidden=false;p.scrollTop=0;
    p.innerHTML=`<div class="bas"><button type="button" class="geri">← Dersler</button><p class="tema">${i+1}. Tema · ${j+1}. ders</p><h2 tabindex="-1">${v.ad}</h2><p class="ozet">${d.ozet}</p></div>
    <div class="alet"><div class="kontrol"></div><output class="sonuc" aria-live="polite"></output><p class="not"></p></div>
    <p class="yanilgi"><b>Dikkat</b> ${d.dikkat}</p>
    <details class="anlatim"><summary>Konu anlatımı ve çözümlü örnek</summary><div>${v.anlatim}<h3>Örnek</h3><p>${v.ornek}</p><h3>Çözümlü örnek</h3>${v.cozum}<h3>Doğru sanılan yanlış</h3><p>${v.yanilgi}</p></div></details>
    <section class="yokla" aria-label="Kendini yokla"><h3>Kendini yokla</h3></section>
    <nav class="gec" aria-label="Dersler arası">${j?`<a href="#t${i+1}${ds[j-1].id}">← ${ds[j-1].kisa}</a>`:'<span></span>'}${j<7?`<a class="ileri" href="#t${i+1}${ds[j+1].id}">${ds[j+1].kisa} →</a>`:`<a class="ileri" href="../mat8-unite${i+1}/ogr-teshis-mat8-unite${i+1}.html">Kırık Halka testi →</a>`}</nav>`;
    p.querySelector('.geri').onclick=()=>git('t'+(i+1));
    const kk=p.querySelector('.kontrol'),tazele=[],say=D.say;
    const yenile=()=>{p.querySelector('.sonuc').innerHTML=d.ciz();const n=d.not?d.not():'';p.querySelector('.not').innerHTML=n;p.querySelector('.not').hidden=!n;tazele.forEach(f=>f());};
    d.kontrol().forEach((k,q)=>{const s=document.createElement('div');s.className='satir '+k.t+(k.genis?' genis':'');kk.appendChild(s);
      if(k.t==='sec'){s.innerHTML=`<span class="ad">${k.ad}</span><div class="grup" role="group" aria-label="${k.ad}"></div>`;k.sec.forEach(([deger,t])=>{const b=document.createElement('button');b.type='button';b.innerHTML=t;b.onclick=()=>{k.ver(deger);yenile();};s.lastChild.appendChild(b);tazele.push(()=>b.setAttribute('aria-pressed',k.al()===deger));});}
      if(k.t==='adim'){s.innerHTML=`<span class="ad">${k.ad}</span><div class="grup" role="group" aria-label="${k.duz||k.ad}"><button type="button" aria-label="Azalt">−</button><b></b><button type="button" aria-label="Artır">+</button></div>`;const [e,a]=s.querySelectorAll('button'),w=x=>{k.ver(Math.round((k.al()+x)*100)/100);yenile();};e.onclick=()=>w(-(k.adim||1));a.onclick=()=>w(k.adim||1);tazele.push(()=>{s.querySelector('b').innerHTML=k.yaz?k.yaz(k.al()):say(k.al());e.disabled=k.al()<=k.min();a.disabled=k.al()>=k.max();});}
      if(k.t==='kaydir'){s.innerHTML=`<label class="ad" for="k${q}">${k.ad}</label><input id="k${q}" type="range"><b></b>`;const r=s.querySelector('input');r.oninput=()=>{k.ver(Math.round(+r.value*100)/100);yenile();};tazele.push(()=>{r.min=k.min();r.max=k.max();r.step=k.adim||1;r.value=k.al();const y=k.yaz?k.yaz(k.al()):say(k.al());s.querySelector('b').innerHTML=y;r.setAttribute('aria-valuetext',y);});}
      if(k.t==='dugme')k.dugmeler.forEach(b0=>{const b=document.createElement('button');b.type='button';b.className=b0.ana?'ana':'';b.onclick=()=>{b0.yap();yenile();};s.appendChild(b);tazele.push(()=>b.textContent=typeof b0.ad==='function'?b0.ad():b0.ad);});});
    const bitti=new Set();
    v.yokla.forEach((s,q)=>{const f=document.createElement('fieldset'),r=D.rng(i*997+j*131+q*17+5);f.innerHTML=`<legend>${q+1}. ${s.q}</legend><div class="sik"></div><p class="donut" role="status"></p>`;
      s.s.map((t,x)=>[t,x,r()]).sort((a,b)=>a[2]-b[2]).forEach(([t,x])=>{const b=document.createElement('button');b.type='button';b.innerHTML=t;b.onclick=()=>{const o=x===s.d;f.querySelectorAll('.sik button').forEach(z=>z.className='');b.className=o?'iyi':'kotu';
        if(o)bitti.add(q);let y=o?`<b>Doğru.</b> ${s.a}`:`<b>Olmadı.</b> İpucu: ${s.i}`;if(o&&bitti.size===v.yokla.length&&!kayit[kimlik]){kayit[kimlik]=1;kaydet();y+=' <b>★ Yıldızı kaptın!</b>';}f.querySelector('.donut').innerHTML=y;};f.querySelector('.sik').appendChild(b);});
      p.querySelector('.yokla').appendChild(f);});
    yenile();}

  /* ---------- döngü ---------- */
  let son=performance.now(),top=0;
  function dongu(now){requestAnimationFrame(dongu);const dt=Math.min((now-son)/1000,.05);son=now;if(document.hidden)return;if(!AZ)top+=dt;
    K.sal=ekran==='harita'?Math.sin(top*.16)*harita.salla:0;
    ortamTik(top,dt);if(ekran==='ders'){if(ders.tik)ders.tik(dt,top);}else harita.tik(top,dt);kamera(dt);rnd.render(sahne,kam);yaziCiz();}
  yonlen(true);requestAnimationFrame(dongu);
  D.durum=()=>({ekran,tema,ders:dersNo,ucgen:rnd.info.render.triangles,cagri:rnd.info.render.calls});
};
})();
