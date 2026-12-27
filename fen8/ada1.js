/* 1. ünite · Mevsimler ve İklim: haritadaki ada süsü ve derslerin 3B sahneleri. Alanlar README'de. */
(function(){
'use strict';
const D=DD,T3=THREE,T=D.T,V=D.V,P=D.P;
const PI=Math.PI,EGIK=23.5*PI/180;

/* ---------- ortak: Güneş ve ekseni hep aynı yöne (+x) eğik Dünya ---------- */
let yuzey;
const dunyaDoku=()=>yuzey||(yuzey=D.doku(256,128,c=>{c.fillStyle='#3f9fd8';c.fillRect(0,0,256,128);const r=D.rng(7);c.fillStyle='#6cbf52';
  for(let i=0;i<9;i++){const x=r()*256,y=26+r()*76;for(let j=0;j<7;j++){c.beginPath();c.arc(x+(r()-.5)*34,y+(r()-.5)*24,4+r()*10,0,7);c.fill();}}
  c.fillStyle='#fff';c.fillRect(0,0,256,11);c.fillRect(0,117,256,11);c.fillRect(0,62,256,4);}));
function dunya(ana,r){const g=new T3.Group(),e=new T3.Group();ana.add(g);g.add(e);e.rotation.z=-EGIK;
  const top=D.mesh(new T3.SphereGeometry(r,36,24),new T3.MeshStandardMaterial({map:dunyaDoku(),roughness:.8,emissive:D.renk('#14324f')}),0,0,0,e);
  D.mesh(new T3.CylinderGeometry(r*.07,r*.07,r*2.9,10),T.govde(P.MUR),0,0,0,e);
  return{g,e,top};}
function gunes(ana,r){const g=new T3.Group();ana.add(g);const mat=new T3.MeshBasicMaterial({color:D.renk('#ffc93c')});
  g.add(new T3.Mesh(new T3.SphereGeometry(r,32,24),mat));g.add(new T3.Mesh(new T3.SphereGeometry(r*1.22,32,24),P.cam('#ffd970',.28)));
  const uc=new T3.ConeGeometry(r*.14,r*.42,8),turuncu=new T3.MeshBasicMaterial({color:D.renk('#f59e0b')});
  for(let i=0;i<10;i++){const a=i/10*PI*2,m=new T3.Mesh(uc,turuncu);m.position.set(Math.cos(a)*r*1.5,Math.sin(a)*r*1.5,0);m.rotation.z=a-PI/2;g.add(m);}
  return g;}

/* ---------- haritadaki 1. adanın süsü ---------- */
T.adaSus[0]=grup=>{const k=new T3.Group();k.position.set(0,1.25,-.6);grup.add(k);
  const g=gunes(k,.5),d=dunya(k,.34),yol=D.mesh(new T3.TorusGeometry(1.55,.035,8,64),T.govde('#fffdf6'),0,0,0,k);yol.rotation.x=PI/2;
  D.mesh(new T3.CylinderGeometry(.09,.16,1.2,10),T.govde('#c98f55'),0,-.75,0,k);
  const tik=t=>{const a=t*.35+.5;d.g.position.set(Math.cos(a)*1.55,0,-Math.sin(a)*1.55);d.top.rotation.y=t;g.rotation.z=t*.15;};tik(0);return tik;};

/* ---------- t1h3 · Işınların geliş açısı ----------
   Işın demetinin eni 2 karedir ve 12 parça enerji taşır. Yerle θ açısı yapınca 2 / sin θ kareye düşer.
   Ekrandaki açılar 90, 42, 30, 19 derece; çizimde tam kare veren değerler (90; 41,8; 30; 19,5) kullanılır.
   KONTROL: birim yüzeye düşen enerji ∝ sin θ basitleştirmesidir (atmosfer soğurması yok). Açı "yerle yapılan açı"dır (dik = 90°);
   ders kitabındaki "geliş açısı" tanımıyla eşleştirilmeli. */
const KARE={90:2,42:3,30:4,19:6},BAS={2:-1,3:-2,4:-2,6:-3},Y0=.22,ISI={6:'#ff8a5c',4:'#ffac74',3:'#ffc892',2:'#ffe0ba'},BOS='#e6dccb';
const boy=a=>2.95-.2*Math.sin(a); // demetin uzunluğu
D.ders('t1h3',{
 kur(g){
  /* 1) zemin ve ışın demeti */
  const I=this.I=new T3.Group();g.add(I);
  P.kutu(I,P.MUR,8.2,.2,1.9,0,.05,0,P.DUZ);this.kare=[...Array(8)].map((_,i)=>P.kutu(I,BOS,.93,.14,1.7,i-3.5,Y0-.07,0,P.DUZ));
  const geo=new T3.BufferGeometry();geo.setAttribute('position',new T3.BufferAttribute(new Float32Array(24),3));geo.setIndex([0,1,3,0,3,2, 4,5,7,4,7,6, 0,2,6,0,6,4, 1,3,7,1,7,5]);
  this.demet=new T3.Mesh(geo,new T3.MeshBasicMaterial({color:D.renk('#ffd24a'),transparent:true,opacity:.3,depthWrite:false,side:T3.DoubleSide}));this.demet.frustumCulled=false;I.add(this.demet);
  const sari=new T3.MeshBasicMaterial({color:D.renk('#f59e0b')}),sil=new T3.CylinderGeometry(1,1,1,8),ok=new T3.ConeGeometry(.12,.3,12),nokta=new T3.SphereGeometry(.11,12,10);
  this.isinlar=[...Array(5)].map(()=>{const c=new T3.Mesh(sil,sari),u=new T3.Mesh(ok,sari),n=[0,1].map(()=>new T3.Mesh(nokta,sari));I.add(c,u,...n);return{c,u,n,a:V(),b:V()};});
  this.dilim=D.mesh(new T3.BufferGeometry(),T.govde(P.MAV),0,0,.9,I);this.dilim.castShadow=false;
  this.gunes=gunes(I,.48);this.k=P.havuz(I,12);
  this.sayilar=[...Array(6)].map(()=>D.etiket('',I,V(),'kucuk'));this.aci=D.etiket('',I,V(),'sayi');this.sehir=D.etiket('',I,V(),'sayi');
  /* 2) yörünge: neredeyse çember. KONTROL: en yakın ≈147 milyon km (ocak başı), en uzak ≈152 milyon km (temmuz başı). */
  const Y=this.Y=new T3.Group();g.add(Y);this.R=D.DIK?3.15:3.9;
  this.merkez=gunes(Y,.85);this.merkez.position.set(0,1.1,0);
  const yol=D.mesh(new T3.TorusGeometry(this.R,.035,8,120),T.govde(P.MUR),0,1.1,0,Y);yol.rotation.x=PI/2;yol.castShadow=false;
  this.dunya=dunya(Y,.6);this.cizgi=P.cubuk(Y,P.KIR);
  this.mevsim=D.etiket('',Y,V(),'sayi');this.km=D.etiket('',Y,V(),'kucuk');this.oteki=D.etiket('',Y,V(),'kucuk');this.kutup=D.etiket('',this.dunya.e,V(0,1.15,0),'kucuk');this.eksen=D.etiket('eksen eğik',Y,V(),'kucuk');
  this.mod='';this.a=this.ha=PI/2;this.x0=this.hx=-1;this.f=this.hf=0;
  this.gorunum={hedef:V(-.2,1.8,0),yaw:.1,egim:.16,en:D.DIK?9.4:10.4,boy:4.3,serbest:[.7,.3]};
  this.yukari={hedef:V(0,1.2,.7),yaw:0,egim:.62,en:D.DIK?9.8:10.4,boy:5.7,serbest:[.4,.25]};},

 /* demeti "aci" derecede göster; sehir: sağ üstteki ad */
 isin(aci,sehir=''){const yeni=this.mod!=='isin',L=KARE[aci],n=12/L;this.mod='isin';this.I.visible=true;this.Y.visible=false;
  this.ha=Math.asin(2/L);this.hx=BAS[L];if(yeni||D.AZ){this.a=this.ha;this.x0=this.hx;}
  this.kare.forEach((m,i)=>{const x=i-3.5;m.material=T.govde(x>this.hx&&x<this.hx+L?ISI[n]:BOS);});
  const gun=this.gunesYeri(this.ha,this.hx+L/2);let q=0;
  for(let i=0;i<L;i++)for(let j=0;j<n;j++,q++){const k=this.k.it[q];if(k.s1.x<.01){k.p.copy(gun);k.s.setScalar(.002);}
    this.k.git(q,V(this.hx+i+.5,Y0+.16+j*.33,0),V(.3,.3,.3),0,D.renk(P.SARI),i*.05+j*.04,.35,.6);}
  this.sayilar.forEach((e,i)=>{e.acik=i<L;e.yaz(String(n)).koy(this.hx+i+.5,Y0+n*.33+.3,0);});
  this.aci.yaz(`${aci}°`);this.sehir.acik=!!sehir;if(sehir)this.sehir.yaz(sehir).koy(this.hx+L+1.05,1.5,0);
  this.ciz();return L;},
 gunesYeri(a,cx){const R=boy(a)+.55;return V(cx-R*Math.cos(a),Y0+R*Math.sin(a),0);},
 ciz(){const {a,x0}=this,L=2/Math.sin(a),R=boy(a),dx=-R*Math.cos(a),dy=R*Math.sin(a),p=this.demet.geometry.attributes.position;
  [.62,-.62].forEach((z,s)=>[[x0,Y0],[x0+L,Y0],[x0+dx,Y0+dy],[x0+L+dx,Y0+dy]].forEach(([x,y],i)=>p.setXYZ(s*4+i,x,y,z)));p.needsUpdate=true;
  const yon=V(Math.cos(a),-Math.sin(a),0);
  this.isinlar.forEach((r,i)=>{const x=x0+L*(i+.5)/5;r.b.set(x,Y0,-.68);r.a.set(x+dx,Y0+dy,-.68);D.kiris(r.c,r.a,r.b,.035);r.u.position.copy(r.b).addScaledVector(yon,-.15);r.u.quaternion.setFromUnitVectors(V(0,1,0),yon);});
  this.gunes.position.copy(this.gunesYeri(a,x0+L/2));
  this.dilim.geometry.dispose();this.dilim.geometry=P.dilim(.72,a,.05);this.dilim.position.set(x0,Y0,.9);this.dilim.rotation.z=PI-a;
  const or=a<.5?(D.DIK?1.15:1.4):1.15;this.aci.koy(x0-or*Math.cos(a/2),Y0+Math.max(.3,or*Math.sin(a/2)),.9);},

 /* Dünya ocakta (sağda) ya da temmuzda (solda); mesafe: uzaklık yazıları */
 yorunge(ay,mesafe){const yeni=this.mod!=='yor';this.mod='yor';this.I.visible=false;this.Y.visible=true;this.hf=ay==='oca'?0:PI;if(yeni||D.AZ)this.f=this.hf;this.mesafe=mesafe;this.ay=ay;this.don();},
 don(){const {R,f,ay,mesafe}=this,oca=ay==='oca',p=V(R*Math.cos(f),1.1,-R*Math.sin(f)),m=V(0,1.1,0);this.dunya.g.position.copy(p);
  this.mevsim.acik=mesafe;this.km.acik=mesafe;this.oteki.acik=mesafe;this.kutup.acik=mesafe;this.eksen.acik=!mesafe;
  this.kutup.yaz('K').koy(0,1.12,0);this.eksen.koy(p.x,p.y+1.45,p.z);
  D.kiris(this.cizgi,m,p,.035);this.cizgi.visible=mesafe;this.km.yaz(oca?'147 milyon km':'152 milyon km').koy(p.x*(D.DIK?.38:.46),p.y-.8,p.z*.5);
  this.mevsim.yaz((oca?'Ocak:':'Temmuz:')+(D.DIK?'<br>':' ')+(oca?'Kuzey’de kış':'Kuzey’de yaz')).koy(p.x,p.y+(D.DIK?2.45:1.9),p.z);this.oteki.yaz(oca?'Temmuz':'Ocak').koy(oca?-R:R,1.1,0);},

 tik(dt,t){const k=D.AZ?1:1-Math.exp(-dt*7);
  if(this.mod==='isin'){if(Math.abs(this.ha-this.a)>.001||Math.abs(this.hx-this.x0)>.001){this.a+=(this.ha-this.a)*k;this.x0+=(this.hx-this.x0)*k;this.ciz();}
    this.isinlar.forEach((r,i)=>r.n.forEach((m,j)=>m.position.lerpVectors(r.a,r.b,(t*.55+j*.5+i*.13)%1)));this.gunes.rotation.z=t*.25;this.k.guncelle(dt);}
  else if(this.mod==='yor'){if(Math.abs(this.hf-this.f)>.001){this.f+=(this.hf-this.f)*(D.AZ?1:1-Math.exp(-dt*3));this.don();}this.dunya.top.rotation.y=t*.9;this.merkez.rotation.z=t*.15;}}});

/* ---------- ortak: grup, ışın oku, gece yarısı, yumuşak geçiş payı ---------- */
const grup=ana=>{const g=new T3.Group();ana.add(g);return g;};
function ok(ana,renk='#f59e0b',kalin=.045,uc=.13){const m=new T3.MeshBasicMaterial({color:D.renk(renk)}),c=new T3.Mesh(new T3.CylinderGeometry(1,1,1,10),m),k=new T3.Mesh(new T3.ConeGeometry(uc,uc*2.2,12),m),g=grup(ana);g.add(c,k);
  const f=(a,b)=>{const y=b.clone().sub(a).normalize();D.kiris(c,a,b.clone().addScaledVector(y,-uc*2),kalin);k.position.copy(b).addScaledVector(y,-uc*1.1);k.quaternion.setFromUnitVectors(V(0,1,0),y);};f.g=g;return f;}
/* Dünya'nın Güneş görmeyen yarısı; dönen işlev karanlığın baktığı yönü alır */
function gece(ana,r){const m=new T3.Mesh(new T3.SphereGeometry(r*1.015,36,24,PI/2,PI),new T3.MeshBasicMaterial({color:D.renk('#141a3d'),transparent:true,opacity:.62,depthWrite:false}));ana.add(m);return yon=>m.quaternion.setFromUnitVectors(V(1,0,0),yon);}
const pay=(dt,h=5)=>D.AZ?1:1-Math.exp(-dt*h);
function halka(ana,R,renk,y=0,kalin=.035){const m=D.mesh(new T3.TorusGeometry(R,kalin,8,120),T.govde(renk),0,y,0,ana);m.rotation.x=PI/2;m.castShadow=false;return m;}

/* ---------- t1h1 · Dönme ve dolanma ----------
   KONTROL: "24 saat" ve "365 gün 6 saat" ders kitabı yuvarlamasıdır. Güneş ve Dünya ölçekli değildir. */
D.ders('t1h1',{
 kur(g){
  /* gece-gündüz: kuzeyden bakış, Güneş solda */
  const G=this.G=grup(g);this.s1=gunes(G,.85);this.s1.position.set(-3.7,1.7,0);
  [-.85,0,.85].forEach(z=>ok(G)(V(-2.6,1.7,z),V(z?-.4:-.66,1.7,z)));
  const d=this.d=dunya(G,1.5);d.g.position.set(.9,1.7,0);gece(d.g,1.5)(V(1,0,0));
  const pin=this.pin=grup(d.e);D.mesh(new T3.CylinderGeometry(.06,.06,.75,8),T.govde(P.KIR),-1.82,0,0,pin).rotation.z=PI/2;P.top(pin,P.KIR,.18).position.set(-2.22,0,0);D.etiket('Sen',pin,V(-2.7,0,0),'kucuk');
  D.etiket('gündüz',G,V(-.75,1.7,1.95),'sayi');D.etiket('gece',G,V(2.55,1.7,1.95),'sayi');
  /* yörünge */
  const O=this.O=grup(g),R=this.R=D.DIK?3.15:3.8;this.s2=gunes(O,.75);this.s2.position.set(0,1,0);halka(O,R,P.MUR,1);
  this.iz=D.mesh(new T3.BufferGeometry(),T.govde(P.KIR),0,1,0,O);this.iz.rotation.x=-PI/2;this.d2=dunya(O,.55);
  P.top(O,P.KIR,.16).position.set(R,1,0);this.bas=D.etiket('başlangıç',O,V(R,.3,.9),'kucuk');this.ay=D.etiket('',O,V(),'sayi');
  this.mod='';this.th=this.hth=0;this.f=this.hf=0;
  this.gorunum={hedef:V(-.2,1.7,.35),yaw:0,egim:.95,en:D.DIK?9.6:10.6,boy:5.2,serbest:[.4,.25]};
  this.yukari={hedef:V(0,1,-.6),yaw:0,egim:.66,en:D.DIK?9.6:10.4,boy:6.1,serbest:[.4,.25]};},
 /* h: saat (6, 12, 18, 24); öğle = Güneş'e bakan yan. Dönüş yönü kuzeyden bakınca saat yönünün tersi. */
 saat(h){const yeni=this.mod!=='gun';this.mod='gun';this.G.visible=true;this.O.visible=false;this.hth=(h-12)/12*PI;if(yeni||D.AZ)this.th=this.hth;this.don();},
 /* n: kaç çeyrek tur (1..4) */
 yol(n){const yeni=this.mod!=='yil';this.mod='yil';this.G.visible=false;this.O.visible=true;this.hf=n*PI/2;if(yeni||D.AZ)this.f=this.hf;this.ay.yaz(n===4?'1 yıl':`${n*3} ay`);this.don();},
 don(){if(this.mod==='gun'){this.pin.rotation.y=this.d.top.rotation.y=this.th;return;}
  const {R,f}=this,p=V(R*Math.cos(f),1,-R*Math.sin(f));this.d2.g.position.copy(p);this.ay.koy(p.x,p.y+1.35,p.z);this.bas.acik=Math.abs(Math.sin(f/2))>.3;
  this.iz.geometry.dispose();this.iz.geometry=new T3.TorusGeometry(R,.09,8,100,Math.max(.01,f));},
 tik(dt,t){if(this.mod==='gun'){if(Math.abs(this.hth-this.th)>.001){this.th+=(this.hth-this.th)*pay(dt);this.don();}this.s1.rotation.z=t*.2;}
  else{if(Math.abs(this.hf-this.f)>.001){this.f+=(this.hf-this.f)*pay(dt,2.6);this.don();}this.d2.top.rotation.y=t*4;this.s2.rotation.z=t*.15;}}});

/* ---------- t1h2 · Eksen eğikliği ----------
   KONTROL: 23,5° dik doğrultuya göredir; kitap "yörünge düzlemiyle 66,5°" diyebilir. Yörünge ve boyutlar ölçekli değildir. */
D.ders('t1h2',{
 kur(g){
  const Y=this.Y=grup(g),y=this.cy=2.15;const d=this.d=dunya(Y,1.35);d.g.position.set(0,y,0);
  D.mesh(new T3.CylinderGeometry(.075,.075,4.6,10),T.govde(P.MUR),0,0,0,d.e);D.etiket('eksen',d.e,V(.55,-2.1,0),'kucuk');
  for(let i=0;i<10;i++)if(i<2||i>7)P.kutu(Y,P.KIR,.08,.27,.08,0,y+(i-4.5)*.47,0);D.etiket('dik çizgi',Y,V(-1.05,y+1.95,0),'kucuk');
  halka(Y,2.6,'#c98f55',y,.04);D.etiket('yörünge düzlemi',Y,V(D.DIK?2.9:3.6,y+.35,0),'kucuk');
  this.sek=D.mesh(new T3.BufferGeometry(),T.govde(P.MAV),0,y,-.05,Y);this.sek.castShadow=false;this.aci=D.etiket('',Y,V(),'sayi');
  /* yörüngede dört konum: eksenler paralel */
  const O=this.O=grup(g),R=this.R=D.DIK?3.15:3.9;this.s=gunes(O,.7);this.s.position.set(0,1.1,0);halka(O,R,P.MUR,1.1);
  this.dort=['Mart','Haziran','Eylül','Aralık'].map((ad,i)=>{const f=PI/2*(i+1),p=V(R*Math.cos(f),1.1,-R*Math.sin(f)),e=dunya(O,.5);e.g.position.copy(p);
    D.mesh(new T3.CylinderGeometry(.05,.05,1.9,8),T.govde(P.MUR),0,0,0,e.e);const et=D.etiket(ad,O,i===2?V(p.x+1.5,p.y,p.z):V(p.x,p.y+1.25,p.z),'kucuk');return{e,p,et,ad};});
  this.sec=halka(O,.85,P.KIR,0,.07);this.K=new D.Kayan(6);
  this.mod='';this.eg=this.heg=0;
  this.gorunum={hedef:V(0,2.15,0),yaw:0,egim:.14,en:D.DIK?9.4:10.4,boy:5,serbest:[.6,.3]};
  this.yukari={hedef:V(0,1.1,-.1),yaw:0,egim:.66,en:D.DIK?9.6:10.4,boy:6.4,serbest:[.4,.25]};},
 egik(v){const yeni=this.mod!=='yakin';this.mod='yakin';this.Y.visible=true;this.O.visible=false;this.heg=v?EGIK:0;if(yeni||D.AZ)this.eg=this.heg;this.don();},
 don(){const {eg,cy}=this;this.d.e.rotation.z=-eg;this.sek.visible=eg>.03;if(this.sek.visible){this.sek.geometry.dispose();this.sek.geometry=P.dilim(2.25,eg,.05);this.sek.rotation.z=PI/2-eg;}
  this.aci.yaz(eg>EGIK/2?'23,5°':'0°').koy(Math.sin(eg/2)*2.62,cy+Math.cos(eg/2)*2.62,0);},
 /* i: seçili konum (0 Mart … 3 Aralık); dik: eksen dik olsaydı */
 konum(i,dik=false){this.mod='yor';this.Y.visible=false;this.O.visible=true;this.dort.forEach((k,j)=>{k.e.e.rotation.z=dik?0:-EGIK;this.K.git(k.e.g,k.p,j===i?1.4:1);});
  const p=this.dort[i].p;this.K.git(this.sec,V(p.x,p.y,p.z),1,[PI/2,0,0]);},
 tik(dt,t){if(this.mod==='yakin'){if(Math.abs(this.heg-this.eg)>.001){this.eg+=(this.heg-this.eg)*pay(dt);this.don();}this.d.top.rotation.y=t*.8;}
  else{this.K.tik(dt);this.s.rotation.z=t*.15;this.dort.forEach(k=>k.e.top.rotation.y=t*.8);}}});

/* ---------- t1h4 · Dönenceler, ekinokslar, gün uzunluğu ----------
   Dünya ve ekseni hiç değişmez; yalnız Güneş ışığının geldiği yön değişir (h2 ile tutarlı: haziranda Güneş sağda, aralıkta solda, ekinoksta önde).
   KONTROL: tarihler yıla göre 1 gün oynayabilir; "Türkiye'de ≈15 / ≈9 saat" ≈39° K için yaklaşık değerdir. Ekinoksta "her yerde 12 saat" kutuplarda tam doğru değildir. */
D.ders('t1h4',{
 kur(g){const r=this.r=1.9,c=this.c=V(0,2.2,0);const d=this.d=dunya(g,r);d.g.position.copy(c);
  [[23.5,P.KIR,'Yengeç Dönencesi'],[0,'#2a1f45','Ekvator'],[-23.5,'#6d5bd0','Oğlak Dönencesi']].forEach(([lat,renk,ad])=>{const a=lat*PI/180,k=r*Math.cos(a)*1.015,y=r*Math.sin(a);halka(d.e,k,renk,y,.04);});
  this.karart=gece(d.g,r);const I=this.I=grup(g);I.position.copy(c);
  this.adlar=[[23.5,'Yengeç Dönencesi'],[0,'Ekvator'],[-23.5,'Oğlak Dönencesi']].map(([lat,ad])=>({a:lat*PI/180,e:D.etiket(ad,I,V(),'kucuk')}));this.oklar=[-.95,0,.95].map(o=>({o,f:ok(I,'#f59e0b',.05,.15)}));
  this.gunes=gunes(I,.55);this.hedef=P.top(I,P.KIR,.17);this.dik=D.etiket('dik ışın',I,V(),'sayi');this.onden=D.etiket('ışık önden geliyor',I,V(D.DIK?2.4:3.3,-1.5,0),'kucuk');
  this.nokta=P.top(d.e,'#ffc93c',.17);this.enlem=D.etiket('',d.e,V(),'sayi');
  this.fi=this.hfi=PI/2;this.baslandi=false;
  this.gorunum={hedef:V(0,2.2,0),yaw:.14,egim:.13,en:D.DIK?10:10.8,boy:4.7,serbest:[.5,.3]};},
 /* i: 0 21 Mart, 1 21 Haziran, 2 23 Eylül, 3 21 Aralık; enlem: ekinoksta gösterilecek nokta (0 ya da 60) */
 tarih(i,enlem){this.hfi=[0,PI/2,0,-PI/2][i];if(!this.baslandi||D.AZ){this.fi=this.hfi;this.baslandi=true;}
  const isaret=enlem!==undefined;this.nokta.visible=isaret;this.enlem.acik=isaret;this.hedef.visible=this.dik.acik=!isaret;
  if(isaret){const a=enlem*PI/180,r=this.r;this.nokta.position.set(0,r*Math.sin(a),r*Math.cos(a)).multiplyScalar(1.03);this.enlem.yaz(enlem?'60°: eğik ışın':'0°: dik ışın').koy(1.25,r*Math.sin(a)*1.1+(enlem?.5:.4),r*Math.cos(a)*1.1);}
  this.ciz();},
 ciz(){const {fi,r}=this,s=V(Math.sin(fi),0,Math.cos(fi)),yan=Math.abs(fi)>.8;
  this.oklar.forEach(({o,f})=>f(s.clone().multiplyScalar(yan?3.55:3.3).setY(o),s.clone().multiplyScalar(Math.sqrt(r*r-o*o)).setY(o)));
  this.gunes.visible=yan;this.gunes.position.copy(s).multiplyScalar(4.3);this.onden.acik=!yan;
  this.hedef.position.copy(s).multiplyScalar(r+.04);
  /* enlem adları Güneş'in karşı yanında, çemberin uç noktası hizasında */
  const yanY=s.x<-.5?1:-1,C=Math.cos(EGIK),S=Math.sin(EGIK);this.adlar.forEach(({a,e})=>e.koy(yanY*2.95,-yanY*S*r*Math.cos(a)+C*r*Math.sin(a),0));this.dik.koy(yan?s.x*2.8:1.3,.5,s.z*2.3);this.karart(s.clone().negate());},
 tik(dt,t){if(Math.abs(this.hfi-this.fi)>.001){this.fi+=(this.hfi-this.fi)*pay(dt,3.5);this.ciz();}this.gunes.rotation.z=t*.2;}});
})();
