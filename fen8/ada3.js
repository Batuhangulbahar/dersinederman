/* 3. ünite · Yaşamın Gizemi: haritadaki ada süsü ve derslerin 3B sahneleri. Alanlar README'de.
   Her ders sahnesi "mod"lardan oluşur: her mod kendi grubudur, yazıları da o gruba bağlıdır. */
(function(){
'use strict';
const D=DD,T3=THREE,T=D.T,V=D.V,P=D.P;
const PI=Math.PI,G=T.govde,DIK=D.DIK;
const BAZ={A:P.KIR,T:P.SARI,G:P.MAV,C:P.YES,'?':P.GRI},ES={A:'T',T:'A',G:'C',C:'G'};
const ALEL={A:P.SARI,a:P.MAV,R:P.SARI,r:P.MAV,X:P.MAV,Y:P.SARI};

/* ---------- ortak parçalar ---------- */
const grup=(ana,x=0,y=0,z=0)=>{const g=new T3.Group();g.position.set(x,y,z);ana.add(g);return g;};
const kontur=(m,k=1.08)=>{const c=new T3.Mesh(m.geometry,P.kontur);c.scale.setScalar(k);m.add(c);return m;};
const KURE=new T3.SphereGeometry(1,28,20),SILINDIR=new T3.CylinderGeometry(1,1,1,16),KONI=new T3.ConeGeometry(1,1,16);
const kure=(ana,renk,r,x=0,y=0,z=0,cizgi=1.1)=>{const m=D.mesh(KURE,G(renk),x,y,z,ana);m.scale.setScalar(r);return cizgi?kontur(m,cizgi):m;};
const etiket=(ana,html,x,y,z=0,sinif='kucuk')=>D.etiket(html,ana,V(x,y,z),sinif);
/* modlar: aynı dersin farklı görünüşleri; yeni açılan küçükten büyüyerek gelir */
function modlar(g,adlar){const M={g:{},ad:'',p:1};adlar.forEach(a=>{const q=grup(g);q.visible=false;M.g[a]=q;});
  M.ac=a=>{if(M.ad===a)return false;for(const k in M.g)M.g[k].visible=k===a;M.ad=a;M.p=D.AZ?1:0;return true;};
  M.tik=dt=>{const q=M.g[M.ad];if(!q)return;M.p=D.AZ?1:Math.min(1,M.p+dt*3);q.scale.setScalar(.9+.1*(1-Math.pow(1-M.p,3)));};return M;}
/* harfli küpler: yeni gelen yerinde büyür */
const belir=(q,p,s,i)=>{q.position.copy(p);q.scale.setScalar(.001);q.userData.yol.push({b:i*.04,d:.25,s});};
/* sağa bakan ok */
function ok(ana,x,y,boy=1,renk=P.MUR){const g=grup(ana,x,y,0);const c=D.mesh(SILINDIR,G(renk),-.15,0,0,g);c.scale.set(.09,boy,.09);c.rotation.z=PI/2;const u=D.mesh(KONI,G(renk),boy/2,0,0,g);u.scale.set(.24,.4,.24);u.rotation.z=-PI/2;return g;}
/* ince halka (hücre zarı, çekirdek kenarı) ve saydam gövde */
const halkaGeo=new T3.TorusGeometry(1,.035,8,72),ZAR=P.cam('#ffc7a6',.42),CZAR=P.cam(P.MAV,.5);
function zar(ana,mat,renk,r){const g=grup(ana);const m=new T3.Mesh(KURE,mat);m.scale.set(r,r,r*.35);g.add(m);const h=new T3.Mesh(halkaGeo,G(renk));h.scale.setScalar(r);g.add(h);return g;}
/* kalıtım maddesi: kıvrık ip */
const ipGeo={};
function ip(ana,renk,tohum,r=.42){let geo=ipGeo[tohum];if(!geo){const rn=D.rng(tohum*97+11),n=[...Array(11)].map(()=>V((rn()-.5)*2,(rn()-.5)*2,(rn()-.5)*.5));geo=ipGeo[tohum]=new T3.TubeGeometry(new T3.CatmullRomCurve3(n),90,.085,6);}
  const m=D.mesh(geo,G(renk),0,0,0,ana);m.scale.setScalar(r);return m;}
/* kromozom çubuğu ve X biçimi */
function cubukKrom(ana,renk,boy,r=.13){const g=grup(ana);const c=D.mesh(SILINDIR,G(renk),0,0,0,g);c.scale.set(r,boy,r);const k=new T3.Mesh(SILINDIR,P.kontur);k.scale.set(1.3,1.01,1.3);c.add(k);[-1,1].forEach(s=>kure(g,renk,r,0,s*boy/2,0,1.3));return g;}
function xKrom(ana,renk,s=1){const g=grup(ana);[-1,1].forEach(y=>{const c=cubukKrom(g,renk,2.3,.22);c.rotation.z=y*.42;});kure(g,P.SARI,.26,0,0,.12);g.scale.setScalar(s);return g;}
/* nükleotid: fosfat + şeker + baz */
const BESGEN=new T3.CylinderGeometry(1,1,1,5);
function nukleotid(ana,baz){const g=grup(ana);
  const bag=(x1,y1,x2,y2)=>{const c=D.mesh(SILINDIR,G(P.MUR),0,0,0,g);D.kiris(c,V(x1,y1,0),V(x2,y2,0),.08);};bag(-1.6,.8,0,0);bag(0,0,1.65,0);
  kure(g,P.SARI,.5,-1.6,.8);const s=D.mesh(BESGEN,G('#fffdf6'),0,0,0,g);s.scale.set(.68,.4,.68);s.rotation.x=PI/2;kontur(s);
  P.yaziKup(g,baz,BAZ[baz],.95).position.set(1.65,0,0);
  etiket(g,'fosfat',-2.75,.8);etiket(g,'şeker',0,-1.02);etiket(g,'baz',1.65,-.9);return g;}
/* yatay çift sarmal: burgu 0 = düz merdiven, 1 = burulmuş */
function sarmal(ana,dizi,{adim=.6,r=.9,kalin=.12}={}){const g=grup(ana),n=dizi.length;
  const sira=[...dizi].map((b,i)=>{const o={b,x:(i-(n-1)/2)*adim,y:[P.cubuk(g,BAZ[b]),P.cubuk(g,BAZ[ES[b]])],top:[0,1].map(()=>kure(g,'#fffdf6',.19,0,0,0,1.25))};if(i<n-1)o.bag=[P.cubuk(g,P.MUR),P.cubuk(g,P.MUR)];return o;});
  const yer=(i,s,burgu,faz)=>{const a=burgu*(i*.62+faz);return V(sira[i].x,s*r*Math.cos(a),s*r*Math.sin(a));};
  const ciz=(burgu=1,faz=0)=>sira.forEach((o,i)=>{const orta=V(o.x,0,0);[1,-1].forEach((s,k)=>{const q=yer(i,s,burgu,faz);o.top[k].position.copy(q);D.kiris(o.y[k],q,orta,kalin);if(o.bag)D.kiris(o.bag[k],q,yer(i+1,s,burgu,faz),.07);});});
  ciz(1);return{g,sira,ciz};}
/* bezelye tohumu: yuvarlak ve kırışık iki ayrı yüzey */
const YUVARLAK=new T3.SphereGeometry(1,48,32),KIRISIK=(()=>{const g=new T3.SphereGeometry(1,64,44),p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.16*Math.sin(v.x*6.5+1)*Math.sin(v.y*7.5)*Math.sin(v.z*6+2)+.07*Math.sin((v.x+v.y)*9)*Math.sin((v.y-v.z)*8);v.multiplyScalar(k);p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();return g;})();
function bezelye(ana,r,x=0,y=0,z=0){const g=grup(ana,x,y,z);const iki=[YUVARLAK,KIRISIK].map(geo=>{const m=D.mesh(geo,G('#8ccf4e'),0,0,0,g);m.scale.setScalar(r);return kontur(m,1.07);});
  g.kirisik=k=>{iki[0].visible=!k;iki[1].visible=k;};g.kirisik(false);return g;}
/* küçük insan figürü (boyu 1,45) */
const GOVDE=new T3.CylinderGeometry(.24,.42,.86,20);
function insan(ana,renk,x=0,y=0,s=1){const g=grup(ana,x,y,0);const b=D.mesh(GOVDE,G(renk),0,.43,0,g);kontur(b);kure(g,'#f2c9a0',.3,0,1.14,0);g.scale.setScalar(s);g.boya=r=>b.material=G(r);return g;}

/* ---------- haritadaki 3. adanın süsü: dönen DNA ---------- */
T.adaSus[2]=grp=>{const k=grup(grp,0,.05,-.6);D.mesh(SILINDIR,G(P.MUR),0,.09,0,k).scale.set(.75,.18,.75);
  const don=grup(k,0,1.65,0),dik=grup(don);dik.rotation.z=PI/2;sarmal(dik,'ATGCATG',{adim:.45,r:.6,kalin:.09});
  return t=>{don.rotation.y=t*.7;};};

/* ---------- t3h1 · Çekirdek, hücre bölünmesi, üreme ----------
   KONTROL: bölünme 1→2→4→8 olarak gösterildi (bütün hücreler aynı anda bölünür); gerçek dokuda eşzamanlı olmaz.
   Eşeysiz üreme tek hücreli bir canlı gibi, eşeyli üreme iki üreme hücresinin birleşmesi olarak çizildi. */
D.ders('t3h1',{
 kur(g){const M=this.M=modlar(g,['hucre','ureme']),h=M.g.hucre,u=M.g.ureme;this.k=new D.Kayan(6);
  const hucre=(ana,renkler,tohum)=>{const c=grup(ana);zar(c,ZAR,'#c8532a',1);const n=zar(c,CZAR,'#6c5bb5',.56);n.position.z=.2;
    renkler.forEach((r,i)=>{ip(c,r,tohum+i,.36).position.z=.42;});return c;};
  this.h=[...Array(8)].map(()=>hucre(h,[P.MUR],3));
  this.ec=etiket(h,'çekirdek',-2.75,2.75);this.ek=etiket(h,'kalıtım<br>maddesi',2.8,.95);
  this.cz=[P.cubuk(h,P.MUR),P.cubuk(h,P.MUR)];D.kiris(this.cz[0],V(-2.3,2.65,.8),V(-.75,2.25,.8),.025);D.kiris(this.cz[1],V(2.2,1.1,.8),V(.3,1.65,.8),.025);
  /* üreme: tek ebeveyn ya da iki üreme hücresi */
  this.ana=hucre(u,[P.MUR],3);this.es=[hucre(u,[P.KIR],4),hucre(u,[P.YES],5)];this.yavru=hucre(u,[P.MUR],3);this.karma=hucre(u,[P.KIR,P.YES],4);
  this.oklar=ok(u,-.1,1.75,1.3);
  this.u1=etiket(u,'tek ebeveyn',-2.6,3.5);this.u2=etiket(u,'yavru: ona benzer',2.3,3.5);
  this.a1=etiket(u,'anneden',-2.6,3.75);this.a2=etiket(u,'babadan',-2.6,-.3);this.a3=etiket(u,DIK?'yavru:<br>ikisinden de':'yavru: ikisinden de',2.3,3.65);
  this.gorunum={hedef:V(0,1.75,0),yaw:.08,egim:.1,en:DIK?7.9:11,boy:4.8,serbest:[.45,.2]};},
 /* n kez bölünmüş hücreler; yazili: çekirdek adları */
 bolun(n,yazili=false){const yeni=this.M.ac('hucre'),k=this.k,adet=1<<n;
  const yer=i=>n===0?[0,1.75,1.6]:n===1?[i?1.6:-1.6,1.75,1.35]:n===2?(DIK?[i%2?1.35:-1.35,i<2?2.95:.98,.92]:[-3.6+i*2.4,1.75,1.08]):[(i%4-1.5)*(DIK?1.8:2.15),i<4?2.85:.98,DIK?.82:.9];
  this.h.forEach((c,i)=>{if(i>=adet){c.visible=false;k.l.delete(c);return;}const [x,y,s]=yer(i);
    if(!c.visible&&!yeni){const a=this.h[i>>1];c.position.copy(a.position);c.scale.copy(a.scale);k.l.delete(c);}
    c.visible=true;k.git(c,V(x,y,0),s);if(yeni)k.hemen(c);});
  this.ec.acik=this.ek.acik=yazili&&n===0;this.cz.forEach(m=>m.visible=yazili&&n===0);},
 ureme(esey){this.M.ac('ureme');const k=this.k,koy=(c,x,y,s)=>{c.position.set(x,y,0);c.scale.setScalar(s);};
  koy(this.ana,-2.6,1.75,1.3);koy(this.es[0],-2.6,2.7,.82);koy(this.es[1],-2.6,.75,.82);
  this.ana.visible=this.yavru.visible=!esey;this.es.forEach(c=>c.visible=esey);this.karma.visible=esey;
  const c=esey?this.karma:this.yavru;k.l.delete(c);koy(c,esey?-1.2:-2.6,1.75,.3);k.git(c,V(2.3,1.75,0),esey?1.4:1.3);
  this.u1.acik=this.u2.acik=!esey;this.a1.acik=this.a2.acik=this.a3.acik=esey;},
 tik(dt,t){this.M.tik(dt);this.k.tik(dt);this.oklar.position.x=-.1+(D.AZ?0:Math.sin(t*3)*.08);}});

/* ---------- t3h2 · Kromozom, DNA, gen, nükleotid ----------
   KONTROL: program büyüklük sıralaması istemiyor; yalnız "hangisi neyin içinde / neyden yapılı" ilişkisi gösterilir.
   Kromozomun protein bileşeni anlatılmaz (sadeleştirme). */
D.ders('t3h2',{
 kur(g){const M=this.M=modlar(g,['cekirdek','krom','dna','nuk','kur']);this.k=new D.Kayan(5);
  const c=M.g.cekirdek,cg=grup(c,0,1.95,0);zar(cg,ZAR,'#c8532a',1.85);zar(cg,CZAR,'#6c5bb5',1.3).position.z=.25;
  [[-.55,.45,.3,.3,P.KIR],[.5,.35,.28,-.5,P.MAV],[-.3,-.5,.27,-.9,P.MUR],[.55,-.45,.26,.8,P.YES]].forEach(([x,y,s,a,r])=>{const q=xKrom(cg,r,s);q.position.set(x,y,.75);q.rotation.z=a;});
  etiket(c,'çekirdek',-2.85,2.6);etiket(c,'kromozom',2.85,1.1);
  D.kiris(P.cubuk(c,P.MUR),V(-2.35,2.55,1),V(-1.15,2.35,1),.025);D.kiris(P.cubuk(c,P.MUR),V(2.3,1.15,1),V(.85,1.3,1),.025);
  const x=this.x=xKrom(M.g.krom,P.MAV,1.15);x.position.set(0,1.6,0);etiket(M.g.krom,'kromozom',0,3.55,0,'sayi');
  const n=DIK?11:13;this.s=sarmal(M.g.dna,'ATGCCATGGCTAA'.slice(0,n),{adim:.55,r:1});this.s.g.position.y=1.65;
  this.gi=DIK?[4,5,6]:[5,6,7];const x0=this.s.sira[this.gi[0]].x,x1=this.s.sira[this.gi[2]].x;
  this.isik=P.kutu(M.g.dna,P.SARI,x1-x0+.62,2.65,.1,(x0+x1)/2,1.65,-1.15,P.DUZ);this.isik.castShadow=false;
  this.eDna=etiket(M.g.dna,'DNA',0,3.6,0,'sayi');this.eGen=etiket(M.g.dna,'gen',(x0+x1)/2,3.6,0,'sayi');
  nukleotid(M.g.nuk,'A').position.set(0,1.45,0);etiket(M.g.nuk,'1 nükleotid',0,3.7,0,'sayi');
  /* tek tek nükleotidler → DNA */
  const q=M.g.kur,r=D.rng(41),dizi='ATGCGA';
  this.parca=[...Array(12)].map((_,i)=>{const o=grup(q),ust=i<6,baz=ust?dizi[i%6]:ES[dizi[i%6]],s=ust?1:-1;
    const b=D.mesh(SILINDIR,G(BAZ[baz]),0,-s*.45,0,o);b.scale.set(.17,.85,.17);kontur(b,1.12);kure(o,'#fffdf6',.24,0,0,0,1.22);
    return{o,duz:V((i%6-2.5)*1.05,1.65+s*.9,0),daginik:V((i%6-2.5)*(DIK?1.02:1.2)+(r()-.5)*.5,(ust?2.6:.7)+(r()-.5)*.7,(r()-.5)*.6),a:(r()-.5)*4.4};});
  this.omurga=[1,-1].map(s=>P.kutu(q,P.MUR,5.6,.13,.13,0,1.65+s*.9,-.05,P.DUZ));
  this.eK=etiket(q,'',0,3.7,0,'sayi');
  this.gorunum={hedef:V(0,1.75,0),yaw:.08,egim:.1,en:DIK?7.6:10,boy:4.7,serbest:[.5,.2]};this.faz=0;},
 /* ad: çekirdek | kromozom | DNA | gen | nükleotid */
 gor(ad){const m={'çekirdek':'cekirdek','kromozom':'krom','DNA':'dna','gen':'dna','nükleotid':'nuk'}[ad];this.M.ac(m);
  if(m==='dna'){const gen=ad==='gen';this.isik.visible=this.eGen.acik=gen;this.eDna.acik=!gen;this.s.sira.forEach((o,i)=>{const sonuk=gen&&!this.gi.includes(i);o.y.forEach((y,k)=>y.material=G(sonuk?P.GRI:BAZ[k?ES[o.b]:o.b]));});}},
 birlestir(v){const yeni=this.M.ac('kur');this.parca.forEach((p,i)=>{this.k.git(p.o,v?p.duz:p.daginik,1,[0,0,v?0:p.a],i*.04);if(yeni)this.k.hemen(p.o);});
  this.omurga.forEach(m=>m.visible=v);this.eK.yaz(v?'DNA':'nükleotidler');},
 tik(dt,t){this.M.tik(dt);this.k.tik(dt);if(this.M.ad==='dna'){if(!D.AZ)this.faz+=dt*.7;this.s.ciz(1,this.faz);}
  if(this.M.ad==='krom')this.x.rotation.y=D.AZ?0:Math.sin(t*.8)*.5;}});

/* ---------- t3h3 · DNA'nın yapısı ----------
   KONTROL: bağ adları ve pürin/pirimidin yok (program). Eşlenmede "eski + yeni zincir" görülür; "yarı korunumlu" terimi kullanılmaz.
   Zincirlerin yönü gösterilmez. */
D.ders('t3h3',{
 kur(g){const M=this.M=modlar(g,['nuk','mer','es','kopya','tam']);this.k=new D.Kayan(5);
  nukleotid(M.g.nuk,'T').position.set(0,1.45,0);etiket(M.g.nuk,'1 nükleotid',0,3.7,0,'sayi');
  /* merdiven */
  const m=M.g.mer;this.s=sarmal(m,'ATGCTA',{adim:1.05,r:1.3,kalin:.11});this.s.g.position.y=1.7;
  this.harf=this.s.sira.map(o=>[o.b,ES[o.b]].map((b,k)=>{const q=P.yaziKup(this.s.g,b,BAZ[b],.6);q.position.set(o.x,k?-.58:.58,.05);return q;}));
  this.eKol=etiket(m,'yan kol: şeker + fosfat',0,3.55);this.eBas=etiket(m,'basamak: baz',0,-.22);this.eSar=etiket(m,'çift sarmal',0,3.6,0,'sayi');
  this.b=this.bh=1;this.faz=0;
  /* tek basamak: seçilen baz ve eşi */
  const e=M.g.es;this.kes=new P.CanliKup(e);[3.05,.35].forEach(y=>P.kutu(e,P.MUR,2.2,.18,.5,0,y,0,P.DUZ));
  etiket(e,'seçtiğin baz',-2.5,2.3);etiket(e,'eşi',-2.5,1.1);
  /* eşlenme */
  const q=M.g.kopya;this.kk=new P.CanliKup(q);this.ray=[0,1,2,3].map(()=>P.kutu(q,P.MUR,3.5,.16,.3,0,0,0,P.DUZ));
  this.e1=etiket(q,'eski + yeni',-2.15,.15);this.e2=etiket(q,'yeni + eski',2.15,.15);this.e0=etiket(q,'1 DNA',0,3.6,0,'sayi');
  /* karşı zinciri tamamla */
  const t=M.g.tam;this.kt=new P.CanliKup(t);this.tray=[2.95,.55].map(y=>P.kutu(t,P.MUR,1,.16,.3,0,y,0,P.DUZ));
  etiket(t,'1. zincir',0,3.55);etiket(t,'2. zincir',0,-.1);
  this.gorunum={hedef:V(0,1.7,0),yaw:.08,egim:.1,en:DIK?8.2:10.5,boy:4.6,serbest:[.45,.2]};},
 nuk(){this.M.ac('nuk');},
 merdiven(duz){const yeni=this.M.ac('mer');this.bh=duz?0:1;if(yeni||D.AZ)this.b=this.bh;if(D.AZ||yeni&&duz)this.faz=0;this.eKol.acik=this.eBas.acik=duz;this.eSar.acik=!duz;this.ciz3();},
 ciz3(){const b=this.b,k=.6*Math.max(0,1-b*2.5);this.s.ciz(b,this.faz);this.harf.forEach(c=>c.forEach(q=>{q.visible=k>.02;q.scale.setScalar(Math.max(.001,k));}));},
 es(b){this.M.ac('es');this.kes.diz([['u'+b,b,V(0,2.3,0),1.05,BAZ[b]],['a'+ES[b],ES[b],V(0,1.1,0),1.05,BAZ[ES[b]]]],belir);},
 kopya(v){const yeni=this.M.ac('kopya'),ist=[];[...'ATGC'].forEach((b,i)=>{const x=(i-1.5)*.85,es=ES[b];
    if(!v){ist.push(['u'+i+b,b,V(x,2.25,0),.72,BAZ[b]],['a'+i+es,es,V(x,1.45,0),.72,BAZ[es]]);return;}
    ist.push(['u'+i+b,b,V(x-2.15,2.25,0),.72,BAZ[b]],['y'+i+es,es,V(x-2.15,1.45,0),.72,BAZ[es]],['z'+i+b,b,V(x+2.15,2.25,0),.72,BAZ[b]],['a'+i+es,es,V(x+2.15,1.45,0),.72,BAZ[es]]);});
  this.kk.diz(ist,belir);
  /* raylar: 0 ve 3 eski zincirler, 1 ve 2 yeni (yeşil) */
  const yer=v?[[-2.15,2.82],[-2.15,.88],[2.15,2.82],[2.15,.88]]:[[0,2.82],[0,.88],[0,2.82],[0,.88]];
  this.ray.forEach((r,i)=>{r.visible=v||i===0||i===3;r.material=G(i===1||i===2?P.YES:P.MUR);this.k.git(r,V(yer[i][0],yer[i][1],0));if(yeni)this.k.hemen(r);});
  this.e1.acik=this.e2.acik=v;this.e0.yaz(v?'2 DNA':'1 DNA');},
 /* üst zincir dizi, altta ilk "acik" kadar eşi yazılı; kalanı "?" */
 tam(dizi,acik){this.M.ac('tam');const n=dizi.length,ad=1.15,ist=[];[...dizi].forEach((b,i)=>{const x=(i-(n-1)/2)*ad,es=ES[b];
    ist.push([`u${n}${i}${b}`,b,V(x,2.3,0),.9,BAZ[b]]);ist.push(i<acik?[`a${n}${i}${es}`,es,V(x,1.2,0),.9,BAZ[es]]:[`s${n}${i}`,'?',V(x,1.2,0),.9,P.GRI]);});
  this.kt.diz(ist,belir);this.tray.forEach(r=>r.scale.x=n*ad+.2);},
 tik(dt){this.M.tik(dt);this.k.tik(dt);this.kes.tik(dt);this.kk.tik(dt);this.kt.tik(dt);
  if(this.M.ad==='mer'){const k=D.AZ?1:1-Math.exp(-dt*4);this.b+=(this.bh-this.b)*k;if(Math.abs(this.b-this.bh)<.002)this.b=this.bh;
    if(this.bh){if(!D.AZ)this.faz+=dt*.6;}else this.faz+=(Math.round(this.faz/(2*PI))*2*PI-this.faz)*k;this.ciz3();}}});

/* ---------- t3h4 · Mitoz ve mayoz ----------
   Ana hücrede 4 kromozom (iki boy, iki renk: biri anneden biri babadan).
   KONTROL: evre adı yok, mayozun yalnız iki aşaması gösterilir. Kromozomun kopyalanması (kardeş kromatit) ve parça değişimi çizilmedi.
   "46 → 23" insan örneğidir. */
D.ders('t3h4',{
 kur(g){const M=this.M=modlar(g,['bol']),b=M.g.bol;this.k=new D.Kayan(5);
  this.h=[0,1,2,3].map(()=>{const c=grup(b);zar(c,ZAR,'#c8532a',1);return c;});
  /* dört tür kromozom: uzun/kısa × iki renk; her hücrede her türden bir tane hazır bekler */
  this.kr=this.h.map(c=>[[.78,P.KIR],[.78,P.MAV],[.45,P.KIR],[.45,P.MAV]].map(([boy,r])=>cubukKrom(c,r,boy,.085)));
  this.e=[0,1,2,3].map(()=>etiket(b,'',0,0));this.ust=etiket(b,'',0,3.75,0,'sayi');
  this.oklar=ok(b,0,1.75,.8);
  this.gorunum={hedef:V(0,1.75,0),yaw:.06,egim:.08,en:DIK?7.8:10.6,boy:4.9,serbest:[.4,.18]};},
 /* hücreler: [x,y,ölçek,[kromozom türleri],yazı] */
 diz(l,ust,okVar=false){const yeni=this.M.ac('bol'),k=this.k;
  this.h.forEach((c,i)=>{const q=l[i],e=this.e[i];if(!q){c.visible=false;e.acik=false;k.l.delete(c);return;}
    const [x,y,s,tur,yazi]=q;if(!c.visible&&!yeni){const a=this.h[0];c.position.copy(a.position);c.scale.copy(a.scale);k.l.delete(c);}
    c.visible=true;k.git(c,V(x,y,0),s);if(yeni)k.hemen(c);
    let n=0;this.kr[i].forEach((m,j)=>{m.visible=tur.includes(j);if(!m.visible)return;
      const [px,py]=tur.length===4?[[-.45,.05],[-.15,-.05],[.2,.12],[.48,-.14]][n]:[[-.28,.05],[.3,-.1]][n];m.position.set(px,py,.45);m.rotation.z=[.35,-.3,.55,-.5][j];n++;});
    e.acik=true;e.yaz(yazi).koy(x,y-s-.3,0);});
  this.ust.yaz(ust);this.oklar.visible=okVar;},
 ana(){this.diz([[0,1.75,1.45,[0,1,2,3],'4 kromozom']],'ana hücre');},
 mitoz(v){if(!v)return this.ana();this.diz([[-1.9,1.75,1.3,[0,1,2,3],'4 kromozom'],[1.9,1.75,1.3,[0,1,2,3],'4 kromozom']],'mitoz: 2 hücre');},
 mayoz(n){if(n===0)return this.ana();const iki='2 kromozom';
  if(n===1)return this.diz([[-1.9,1.75,1.2,[0,3],iki],[1.9,1.75,1.2,[1,2],iki]],'mayoz · 1. aşama');
  const y=DIK?[[-1.35,2.75],[1.35,2.75],[-1.35,.85],[1.35,.85]]:[[-3.9,1.75],[-1.3,1.75],[1.3,1.75],[3.9,1.75]],s=DIK?.66:1,tur=[[0,3],[0,3],[1,2],[1,2]];
  this.diz(y.map(([x,yy],i)=>[x,yy,s,tur[i],iki]),'mayoz · 2. aşama');},
 dollen(v){const b='2 kromozom';if(!v)return this.diz([[-1.9,1.75,1.1,[0,2],b],[1.9,1.75,1.1,[1,3],b]],'2 üreme hücresi');
  this.diz([[0,1.75,1.45,[0,1,2,3],'4 kromozom']],'döllenme');},
 insan(ureme){if(!ureme)return this.diz([[0,1.75,1.45,[0,1,2,3],'46 kromozom']],'insanın vücut hücresi');
  this.diz([[-1.9,1.75,1.15,[0,2],'23 kromozom'],[1.9,1.75,1.15,[1,3],'23 kromozom']],'üreme hücreleri');},
 tik(dt){this.M.tik(dt);this.k.tik(dt);}});

/* ---------- t3h5 · Alel, saf/melez, genotip/fenotip ----------
   KONTROL: A yuvarlak tohum (baskın), a kırışık tohum (çekinik). "Homozigot/heterozigot" kullanılmadı. */
D.ders('t3h5',{
 kur(g){const M=this.M=modlar(g,['tek','iki']),t=M.g.tek,i=M.g.iki;
  this.bz=bezelye(t,1.15,-1.8,1.55);this.kt=new P.CanliKup(t);
  etiket(t,'anneden',.8,2.65);etiket(t,'babadan',2.75,2.65);this.es=etiket(t,'',-1.8,3.35,0,'sayi');
  etiket(t,'alel çifti',1.75,.7);
  this.cift=[bezelye(i,1,-2,1.75),bezelye(i,1,2,1.75)];this.ki=new P.CanliKup(i);
  this.f=[-2,2].map(x=>etiket(i,'yuvarlak',x,3.25,0,'sayi'));this.gt=['AA','Aa'].map((h,n)=>etiket(i,'genotip',n?2:-2,-.2));
  this.gorunum={hedef:V(0,1.7,0),yaw:.08,egim:.1,en:DIK?7.8:10,boy:4.6,serbest:[.5,.2]};this.sek=0;},
 goster(g){this.M.ac('tek');const [a,b]=g,kirisik=g==='aa';this.bz.kirisik(kirisik);this.sek=D.AZ?0:1;
  this.kt.diz([['u0'+a,a,V(.8,1.65,0),1.1,ALEL[a]],['u1'+b,b,V(2.75,1.65,0),1.1,ALEL[b]]],belir);
  this.es.yaz(kirisik?'kırışık tohum':'yuvarlak tohum');},
 /* AA ve Aa yan yana: harfler (genotip) ya da görünüş (fenotip) */
 ikili(genotip){this.M.ac('iki');
  this.ki.diz(genotip?[['l0A','A',V(-2.45,.5,.3),.75,ALEL.A],['l1A','A',V(-1.55,.5,.3),.75,ALEL.A],['r0A','A',V(1.55,.5,.3),.75,ALEL.A],['r1a','a',V(2.45,.5,.3),.75,ALEL.a]]:[],belir);
  this.f.forEach(e=>e.acik=!genotip);this.gt.forEach(e=>e.acik=genotip);},
 tik(dt,t){this.M.tik(dt);this.kt.tik(dt);this.ki.tik(dt);this.sek=Math.max(0,this.sek-dt*2.5);this.bz.scale.setScalar(1+Math.sin(this.sek*PI)*.12);
  this.bz.rotation.y=D.AZ?0:Math.sin(t*.7)*.6;this.cift.forEach((c,i)=>c.rotation.y=D.AZ?0:Math.sin(t*.7+i)*.5);}});

/* ---------- t3h6 · Çaprazlama karesi ve cinsiyet ----------
   Çaprazlama yalnız bezelyede ve baskın/çekinik alelle.
   KONTROL: karedeki dört kutu olasılıktır; dört yavruda her zaman tam bu sayılar çıkmaz (ders "beklenen" diye söyler). */
const KX=[-.15,1.95],KY=[2.75,.9],BY=4.22,BX=-1.85;
D.ders('t3h6',{
 yan:true,
 kur(g){const M=this.M=modlar(g,['kare','cins']),k=M.g.kare,c=M.g.cins;
  this.bz=[];KY.forEach(y=>KX.forEach(x=>{P.kutu(k,P.MUR,2,1.75,.1,x,y,-.3,P.DUZ);P.kutu(k,'#fffdf6',1.9,1.65,.12,x,y,-.24,P.DUZ);const b=bezelye(k,.4,x,y+.3,.15);b.visible=false;this.bz.push(b);}));
  this.kk=new P.CanliKup(k);etiket(k,'anne',BX,3.9);etiket(k,'baba',.9,5);
  this.kc=new P.CanliKup(c);this.cocuk=insan(c,P.YES,0,0,1.05);
  etiket(c,'anne',-2,3.75);etiket(c,'baba',2,3.75);this.ec=etiket(c,'',1.75,.7,.4,'sayi');
  this.gorunum={hedef:V(.1,2.45,0),yaw:.05,egim:.08,en:6.4,boy:5.9,serbest:[.35,.18]};},
 /* anne ve baba iki harfli genotip; dolu: kutular yazılsın mı */
 kare(anne,baba,dolu=true){this.M.ac('kare');const ist=[];
  [...anne].forEach((h,r)=>ist.push([`m${r}${h}`,h,V(BX,KY[r],0),.8,ALEL[h]]));[...baba].forEach((h,s)=>ist.push([`f${s}${h}`,h,V(KX[s],BY,0),.8,ALEL[h]]));
  const buyuk=h=>h===h.toUpperCase();
  KY.forEach((y,r)=>KX.forEach((x,s)=>{const cift=[[anne[r],'m'],[baba[s],'f']].sort((a,b)=>buyuk(b[0])-buyuk(a[0]));
    const b=this.bz[r*2+s];b.visible=dolu;b.kirisik(cift.every(q=>!buyuk(q[0])));
    if(dolu)cift.forEach(([h,kim],j)=>ist.push([`c${r}${s}${kim}${h}`,h,V(x-.34+j*.68,y-.45,.15),.56,ALEL[h]]));}));
  /* kutudaki harf, geldiği başlıktan uçar */
  this.kk.diz(ist,(q,p,s,i)=>{const ad=[...this.kk.m].find(x=>x[1]===q)[0],m=/^c(\d)(\d)([mf])/.exec(ad);
    if(!m)return belir(q,p,s,i);q.position.copy(m[3]==='m'?V(BX,KY[m[1]],0):V(KX[m[2]],BY,0));q.scale.setScalar(s);q.userData.yol.push({b:i*.05,d:.45,p,yay:.4});});},
 cins(erkek){this.M.ac('cins');const b=erkek?'Y':'X';
  this.kc.diz([['a0','X',V(-2.45,2.95,0),.8,ALEL.X],['a1','X',V(-1.55,2.95,0),.8,ALEL.X],['b0','X',V(1.55,2.95,0),.8,ALEL.X],['b1','Y',V(2.45,2.95,0),.8,ALEL.Y],
    ['ca','X',V(-.48,1.98,.1),.82,ALEL.X],['cb'+b,b,V(.48,1.98,.1),.82,ALEL[b]]],
    (q,p,s,i)=>{if(p.y>2.5)return belir(q,p,s,i);q.position.set(p.x<0?-1.55:erkek?2.45:1.55,2.95,0);q.scale.setScalar(s);q.userData.yol.push({d:.5,p,yay:.35});});
  this.cocuk.boya(erkek?P.MAV:P.KIR);this.ec.yaz(erkek?'XY: erkek':'XX: kız');},
 tik(dt,t){this.M.tik(dt);this.kk.tik(dt);this.kc.tik(dt);this.bz.forEach((b,i)=>b.rotation.y=D.AZ?0:Math.sin(t*.8+i)*.45);}});

/* ---------- t3h7 · Akraba evliliği ----------
   KONTROL: hassas konu; korkutma ve suçlama yok. "Risk artar, kesin değil; akraba olmayanlarda da görülebilir" düzeyinde.
   %25, anne ve babanın ikisi de Aa olduğunda her çocuk için ayrı olasılıktır. Aile şemasında ara kuşak (anne-babalar) çizilmedi. */
D.ders('t3h7',{
 kur(g){const M=this.M=modlar(g,['tek','akraba','yabanci','cocuk']);
  const t=M.g.tek;insan(t,P.MAV,-1.2,.2,1.5);this.kt=new P.CanliKup(t);
  etiket(t,'taşıyıcı: hasta değil',-1.2,3.1,0,'sayi');etiket(t,'a: çekinik alel',1.7,.8);
  const cizgi=(ana,a,b)=>D.kiris(P.cubuk(ana,P.MUR),V(a[0],a[1],-.2),V(b[0],b[1],-.2),.045);
  /* akraba çift: ortak büyükanne-büyükbaba */
  const a=M.g.akraba;insan(a,P.SARI,-.55,2.2,.75);insan(a,P.SARI,.55,2.2,.75);
  cizgi(a,[0,2.3],[0,1.75]);cizgi(a,[-2,1.75],[2,1.75]);cizgi(a,[-2,1.75],[-2,1.2]);cizgi(a,[2,1.75],[2,1.2]);cizgi(a,[-1.55,.45],[1.55,.45]);
  insan(a,P.KIR,-2,0,.9);insan(a,P.YES,2,0,.9);
  etiket(a,'ortak büyükler: biri Aa',0,3.72);etiket(a,'Aa',-2.85,.75,0,'sayi');etiket(a,'Aa',2.85,.75,0,'sayi');etiket(a,'kuzenler evli',0,.02);
  /* akraba olmayan çift: iki ayrı aile */
  const y=M.g.yabanci;[-1,1].forEach(s=>{const r=s<0?P.SARI:'#c9b6ff';insan(y,r,s*2.3-.55,2.2,.75);insan(y,r,s*2.3+.55,2.2,.75);cizgi(y,[s*2.3,2.3],[s*2.3,1.75]);cizgi(y,[s*2.3,1.75],[s*1.6,1.2]);});
  cizgi(y,[-1.15,.45],[1.15,.45]);insan(y,P.KIR,-1.6,0,.9);insan(y,P.YES,1.6,0,.9);
  etiket(y,'bir aile',-2.3,3.72);etiket(y,'başka aile',2.3,3.72);etiket(y,'Aa',-2.5,.75,0,'sayi');etiket(y,'AA',2.5,.75,0,'sayi');etiket(y,'akraba değil',0,.02);
  /* iki taşıyıcının çocuğu */
  const c=M.g.cocuk;insan(c,P.KIR,-2.6,1.1,.95);insan(c,P.YES,2.6,1.1,.95);this.cc=insan(c,P.SARI,0,0,1.05);this.kco=new P.CanliKup(c);
  etiket(c,'anne: Aa',-2.6,2.95,0,'sayi');etiket(c,'baba: Aa',2.6,2.95,0,'sayi');this.eA=etiket(c,'akraba değil',0,3.4);this.eC=etiket(c,'',0,2.9,0,'sayi');
  this.gorunum={hedef:V(0,1.75,0),yaw:.06,egim:.1,en:DIK?7.8:10.4,boy:4.7,serbest:[.35,.18]};},
 tasiyici(){this.M.ac('tek');this.kt.diz([['uA','A',V(1,1.75,0),1.1,ALEL.A],['ua','a',V(2.4,1.75,0),1.1,ALEL.a]],belir);},
 aile(akraba){this.M.ac(akraba?'akraba':'yabanci');},
 /* n: 1..4 = dört olasılık (AA, Aa, Aa, aa) */
 cocuk(n,akrabaDegil=false){this.M.ac('cocuk');const [m,f]=[['A','A'],['A','a'],['a','A'],['a','a']][n-1],hasta=n===4;
  this.kco.diz([[`m${n}${m}`,m,V(-.46,2.05,.1),.8,ALEL[m]],[`f${n}${f}`,f,V(.46,2.05,.1),.8,ALEL[f]]],
    (q,p,s)=>{q.position.set(p.x<0?-2.6:2.6,2.4,.2);q.scale.setScalar(s);q.userData.yol.push({d:.5,p,yay:.35});});
  this.cc.boya(hasta?'#c9b6ff':P.SARI);this.eC.yaz(n===1?'AA':hasta?'aa':'Aa');this.eA.acik=akrabaDegil;},
 tik(dt){this.M.tik(dt);this.kt.tik(dt);this.kco.tik(dt);}});

/* ---------- t3h8 · Mutasyon, varyasyon, adaptasyon ----------
   KONTROL: böcek örneği doğal seçilimin basit modelidir; sayılar (6, 8, 10, 11) temsilîdir. Böcek renk değiştirmez, oranlar değişir.
   Mutasyonda tek basamağın değişmesi gösterilir; etkisi olumlu, olumsuz ya da etkisiz olabilir. */
const ORTAM={koyu:{zemin:'#7a5238',uygun:'#4a2e1d',diger:'#f3e2b8'},acik:{zemin:'#efe3c8',uygun:'#f8efd9',diger:'#4a2e1d'},cim:{zemin:'#7fbf55',uygun:'#96d65f',diger:'#8a5a35'}};
const SIRA=[4,9,1,7,11,2,5,10,0,8,3,6]; // ilk altısı baştan uygun renkte; sonrakiler nesil geçtikçe eklenir
const UYGUN=[6,8,10,11];
D.ders('t3h8',{
 kur(g){const M=this.M=modlar(g,['dna','bocek']),d=M.g.dna,b=M.g.bocek;
  this.kd=new P.CanliKup(d);[2.85,.65].forEach(y=>P.kutu(d,P.MUR,5.6,.16,.3,0,y,0,P.DUZ));
  this.isik=P.kutu(d,P.SARI,1.12,2.65,.1,0,1.75,-.6,P.DUZ);this.isik.castShadow=false;this.em=etiket(d,'mutasyon',0,3.6,0,'sayi');this.ed=etiket(d,'DNA',0,3.6,0,'sayi');
  const W=DIK?7.4:9.4;this.pano=P.kutu(b,'#7a5238',W,3.1,.2,0,1.7,-.35,P.DUZ);P.kutu(b,P.MUR,W+.18,3.28,.1,0,1.7,-.45,P.DUZ);
  const ad=DIK?1.15:1.45;
  this.bk=[...Array(12)].map((_,i)=>{const o=grup(b,(i%6-2.5)*ad,i<6?2.4:.95,0);o.rotation.z=[.25,-.2,.1,-.35,.3,-.1,-.25,.2,-.05,.35,-.3,.15][i];
    const govde=D.mesh(KURE,G('#f3e2b8'),0,0,0,o);govde.scale.set(.34,.45,.22);kontur(govde,1.12);kure(o,P.MUR,.16,0,.5,.02,0);
    D.mesh(SILINDIR,G(P.MUR),0,-.02,.22,o).scale.set(.018,.78,.018);
    [-1,1].forEach(s=>[.2,-.04,-.28].forEach((y,j)=>D.kiris(D.mesh(SILINDIR,G(P.MUR),0,0,0,o),V(s*.28,y,-.05),V(s*.56,y+(1-j)*.13,-.05),.028)));
    return{o,govde,renk:'',sek:0};});
  this.kus=grup(b,0,3.85,.5);kure(this.kus,'#4f86d9',.34);kure(this.kus,'#4f86d9',.23,.32,.2,0);const g1=D.mesh(KONI,G(P.SARI),.64,.18,0,this.kus);g1.scale.set(.1,.3,.1);g1.rotation.z=-PI/2;
  kure(this.kus,P.MUR,.045,.4,.28,.2,0);this.kanat=D.mesh(KURE,G('#8fb8ee'),-.08,.06,.3,this.kus);this.kanat.scale.set(.3,.13,.06);kontur(this.kanat,1.12);
  this.gorunum={hedef:V(0,1.85,0),yaw:.06,egim:.08,en:DIK?7.9:10.4,boy:4.9,serbest:[.35,.18]};},
 dna(degisti){this.M.ac('dna');const dizi=degisti?'ATACA':'ATGCA',ist=[];[...dizi].forEach((h,i)=>{const x=(i-2)*1.12,es=ES[h];ist.push([`u${i}${h}`,h,V(x,2.3,0),.9,BAZ[h]],[`a${i}${es}`,es,V(x,1.2,0),.9,BAZ[es]]);});
  this.kd.diz(ist,belir);this.isik.visible=this.em.acik=degisti;this.ed.acik=!degisti;},
 /* ortam: koyu | acik | cim; nesil 0..3 */
 boceks(ortam,nesil){const yeni=this.M.ac('bocek'),o=ORTAM[ortam];this.pano.material=G(o.zemin);const uygun=new Set(SIRA.slice(0,UYGUN[nesil]));
  /* açık zeminde uygun renk açıktır: baştan açık olan altı böcek kalır, koyular sırayla açılır */
  this.bk.forEach((q,i)=>{const s=SIRA.indexOf(i),u=ortam==='acik'?s>=6||s<UYGUN[nesil]-6:uygun.has(i);
    const r=u?o.uygun:o.diger;if(q.renk!==r){if(!yeni&&q.renk&&!D.AZ)q.sek=1;q.renk=r;q.govde.material=G(r);}});},
 tik(dt,t){this.M.tik(dt);this.kd.tik(dt);if(this.M.ad!=='bocek')return;
  this.bk.forEach(q=>{q.sek=Math.max(0,q.sek-dt*1.8);q.o.scale.setScalar(Math.max(.05,1-Math.sin(q.sek*PI)));});
  this.kus.position.x=D.AZ?0:Math.sin(t*.5)*(DIK?2.6:3.4);this.kus.scale.x=D.AZ||Math.cos(t*.5)>0?1:-1;this.kanat.rotation.z=D.AZ?0:Math.sin(t*7)*.4;this.kus.position.y=3.85+(D.AZ?0:Math.sin(t*2)*.08);}});
})();
