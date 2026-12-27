/* 2. ünite · Yaşamı Kolaylaştıran Kuvvet: haritadaki ada süsü ve derslerin 3B sahneleri. Alanlar README'de. */
(function(){
'use strict';
const D=DD,T3=THREE,T=D.T,V=D.V,P=D.P;

/* kenar çizgili parça: ölçüsü sonradan değişirse cizgile() yeniden çağrılır */
const cizgile=(m,e=.07)=>{m.children[0].scale.set(1+e/m.scale.x,1+e/m.scale.y,1+e/m.scale.z);};
const parca=(ana,renk,w,h,d)=>{const m=D.mesh(T.YK,T.govde(renk),0,0,0,ana);m.scale.set(w,h,d);m.add(new T3.Mesh(T.YK,P.kontur));cizgile(m);return m;};
/* üçgen destek: tabanı y=0'da, tepesi y=boy'da */
const destek=(ana,en,boy,derin)=>{const s=new T3.Shape();s.moveTo(-en/2,0);s.lineTo(en/2,0);s.lineTo(0,boy);s.closePath();
  const g=new T3.ExtrudeGeometry(s,{depth:derin,bevelEnabled:false});g.translate(0,0,-derin/2);return D.mesh(g,T.govde(P.MAV),0,0,0,ana);};

/* haritadaki ada süsü: tahterevalli. Büyük küp desteğe yakın, küçük küp uzakta. */
T.adaSus[1]=grup=>{const g=new T3.Group();g.position.set(0,0,-.5);grup.add(g);destek(g,1.1,.8,.8).position.y=.02;
  const kol=new T3.Group();kol.position.y=.86;g.add(kol);parca(kol,'#ffe0a6',3.8,.16,.7);
  parca(kol,P.KIR,.8,.8,.7).position.set(-.8,.48,0);parca(kol,P.SARI,.55,.55,.55).position.set(1.55,.36,0);
  return t=>{kol.rotation.z=Math.sin(t*1.3)*.14;};};

/* ---------- derslerin ortak parçaları ---------- */
const PI=Math.PI,SILINDIR=new T3.CylinderGeometry(1,1,1,16),KONI=new T3.ConeGeometry(.28,.42,24),TOP=new T3.SphereGeometry(1,12,8);
const kenarli=(geo,renk,ana,buyut)=>{const m=D.mesh(geo,T.govde(renk),0,0,0,ana),k=new T3.Mesh(geo,P.kontur);k.scale.set(...buyut);m.add(k);return m;};
/* yazı: sahneye bağlı etiket */
const etk=(g,s='kucuk')=>D.etiket('',g,V(),s);
/* kuvvet oku: a noktasından b noktasına */
const okYap=(g,renk=P.YES)=>{const k=new T3.Group();g.add(k);const sap=kenarli(SILINDIR,renk,k,[1.4,1.03,1.4]),uc=kenarli(KONI,renk,k,[1.16,1.14,1.16]);
  return{k,ciz(a,b,r=.09){const v=b.clone().sub(a),L=v.length();k.visible=L>.05;if(!k.visible)return;v.divideScalar(L);const u=Math.min(.42,L*.65),ara=b.clone().addScaledVector(v,-u);D.kiris(sap,a,ara,r);uc.position.copy(ara).addScaledVector(v,u/2);uc.quaternion.setFromUnitVectors(V(0,1,0),v);uc.scale.set(1,u/.42,1);}};};
/* ip: nokta dizisi boyunca; boncuklar ilk uca göre sabit uzaklıktadır, ip çekilince yürür */
const ipYap=(g,n=44,nb=30)=>{const par=Array.from({length:n},()=>D.mesh(SILINDIR,T.govde('#7a5230'),0,0,0,g)),bon=Array.from({length:nb},()=>{const m=D.mesh(TOP,T.govde('#fffdf6'),0,0,0,g);m.scale.setScalar(.075);return m;});
  return noktalar=>{let L=0,j=0,sira=.3;par.forEach((m,i)=>{if(i>=noktalar.length-1){m.visible=false;return;}const a=noktalar[i],b=noktalar[i+1],u=a.distanceTo(b);D.kiris(m,a,b,.045);while(sira<=L+u&&j<nb){bon[j].visible=true;bon[j++].position.lerpVectors(a,b,(sira-L)/u);sira+=.55;}L+=u;});for(;j<nb;j++)bon[j].visible=false;};};
const yay=(x,y,r,a0,a1,n=12,z=0)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return V(x+Math.cos(a)*r,y+Math.sin(a)*r,z);});
/* makara tekerleği: kolları olduğu için döndüğü görülür */
const makaraYap=(g,r,renk=P.SARI)=>{const k=new T3.Group();g.add(k);const disk=kenarli(new T3.CylinderGeometry(r,r,.26,36),renk,k,[1.08,1.06,1.08]);disk.rotation.x=PI/2;
  [0,PI/2].forEach(a=>{const c=D.mesh(T.YK,T.govde(P.KOYU),0,0,.13,k);c.scale.set(r*1.55,.11,.07);c.rotation.z=a;});D.mesh(TOP,T.govde(P.KREM),0,0,.18,k).scale.setScalar(.13);return k;};
/* dişli çark: n diş; aynı diş boyundaki çarklar birbirine geçer */
const disliYap=(g,r,n,renk,derin=.3)=>{const s=new T3.Shape(),a=2*PI/n;for(let i=0;i<n;i++)[[-.32,-.1],[-.15,.11],[.15,.11],[.32,-.1]].forEach(([q,h],j)=>{const x=Math.cos((i+q)*a)*(r+h),y=Math.sin((i+q)*a)*(r+h);i||j?s.lineTo(x,y):s.moveTo(x,y);});s.closePath();
  const geo=new T3.ExtrudeGeometry(s,{depth:derin,bevelEnabled:false});geo.translate(0,0,-derin/2);const k=new T3.Group();g.add(k);D.mesh(geo,T.govde(renk),0,0,0,k);k.add(new T3.LineSegments(new T3.EdgesGeometry(geo,30),new T3.LineBasicMaterial({color:D.renk(P.KOYU)})));
  D.mesh(TOP,T.govde(P.KOYU),0,0,derin/2,k).scale.setScalar(r*.17);D.mesh(TOP,T.govde(P.KREM),r*.6,0,derin/2,k).scale.setScalar(Math.min(.13,r*.17));return k;};
/* yol çizgisi: y0’dan y1’e dikey ölçü */
const yolYap=(g,renk)=>{const k=new T3.Group();g.add(k);const sap=parca(k,renk,.1,1,.1),a=parca(k,renk,.42,.08,.1),b=parca(k,renk,.42,.08,.1);
  return(x,y0,y1,z=.5)=>{const u=Math.abs(y1-y0);k.visible=u>.04;k.position.set(x,(y0+y1)/2,z);sap.scale.y=Math.max(.02,u);cizgile(sap,.05);a.position.y=u/2;b.position.y=-u/2;};};
/* sahne durumu yumuşayarak değişir: ciz() hedefi verir, tik() yaklaştırır */
const hedefle=(d,h)=>{d.h=h;if(!d.s)d.s={...h};d.tik(0,0);};
const yaklas=(d,dt,hiz=6)=>{const k=D.AZ?1:1-Math.exp(-dt*hiz);for(const x in d.h)d.s[x]+=(d.h[x]-d.s[x])*k;return d.s;};

/* ---------- H3 · Kaldıraç ----------
   Durum: yk, kk = yük ve kuvvet kolu (birim), N = yük (newton), bas = kola basıldı mı,
   yaz = kuvvetin yazılışı ('ad' | 'soru' | 'sayi'), cm = kollarda santimetre, olcu = yol sayıları.
   KONTROL: çubuk ağırlıksız, destek sürtünmesiz sayıldı. Kuvvet düşey uygulanıyor. Yol, uçların düşey
   yer değiştirmesidir; bu yüzden elin yolu / yükün yolu = kuvvet kolu / yük kolu olur. */
const L=1.5,H=1.45,UST=.11; // bir kol biriminin boyu, çubuk ekseninin yüksekliği, eksenden üst yüze
D.ders('t2h3',{
 kur(g){Object.assign(this,{yk:1,kk:2,N:60,bas:false,yaz:'ad',cm:false,olcu:false});
  this.d=destek(g,1.5,H-UST,1.1);
  this.kol=new T3.Group();g.add(this.kol);this.cubuk=parca(this.kol,'#ffe0a6',1,UST*2,.9);this.yuk=parca(this.kol,P.KIR,.95,.95,.8);
  this.eski=D.mesh(T.YK,P.cam(P.KOYU,.16),0,H,0,g);this.eski.castShadow=this.eski.receiveShadow=false;
  /* kuvvet oku: aşağı bakar, ucu y=0'da */
  this.ok=new T3.Group();g.add(this.ok);const yap=(geo,buyut)=>{const m=D.mesh(geo,T.govde(P.YES),0,0,0,this.ok),k=new T3.Mesh(geo,P.kontur);k.scale.set(...buyut);m.add(k);return m;};
  this.govde=yap(new T3.CylinderGeometry(1,1,1,16),[1.4,1.04,1.4]);this.uc=yap(new T3.ConeGeometry(.28,.42,24),[1.16,1.14,1.16]);this.uc.rotation.z=Math.PI;
  /* kollar: sayılabilsin diye her birim ayrı parça */
  this.ky=[0,1].map(()=>parca(g,P.KIR,1,.15,.12));this.kf=[0,1,2,3].map(()=>parca(g,P.YES,1,.15,.12));
  /* yol çizgileri: dikey çubuk ve iki uç */
  const yol=r=>{const k=new T3.Group();g.add(k);k.g=parca(k,r,.1,1,.1);k.a=parca(k,r,.42,.08,.1);k.b=parca(k,r,.42,.08,.1);return k;};this.sy=yol(P.KIR);this.sf=yol(P.YES);
  const e=s=>D.etiket('',g,V(),s);this.eY=e('sayi');this.eF=e('sayi');this.eD=e('kucuk');this.eKy=e('kucuk');this.eKf=e('kucuk');this.eSy=e('kucuk');this.eSf=e('kucuk');
  this.sal=0;this.simdi=null;
  const yatay=innerHeight<=560&&innerWidth>=640;
  this.gorunum={hedef:V(0,1.6,0),yaw:.1,egim:.13,en:yatay?11.4:D.DIK?10.8:10.2,boy:4.6,serbest:[.5,.25]};},
 ciz(){const F=Math.round(this.N*this.yk/this.kk),top=(this.yk+this.kk)*L,xy=-top/2;
  const h={xy,xd:xy+this.yk*L,xf:xy+top,ok:this.yaz==='sayi'?.5+F/75:1.2,a:this.bas?Math.asin(1.05/(this.kk*L)):0};
  const imza=[this.yk,this.kk,this.N].join();if(this.imza!==undefined&&imza!==this.imza)this.sal=1;this.imza=imza;
  this.h=h;this.F=F;if(!this.simdi)this.simdi={...h};
  this.eY.yaz(this.yaz==='ad'?'yük':`yük ${this.N} N`);
  this.eF.yaz(this.yaz==='ad'?'kuvvet':this.yaz==='soru'?'kuvvet ? N':`kuvvet ${F} N`);
  this.eD.yaz('destek');
  this.eKy.yaz(this.cm?`yük kolu ${this.yk*20} cm`:'yük kolu');this.eKf.yaz(this.cm?`kuvvet kolu ${this.kk*20} cm`:'kuvvet kolu');
  this.eSy.yaz('10 cm');this.eSf.yaz(`${10*this.kk/this.yk} cm`);
  this.tik(0,0);},
 tik(dt,t){const s=this.simdi,h=this.h;if(!h)return;const k=D.AZ?1:1-Math.exp(-dt*7);for(const x in h)s[x]+=(h[x]-s[x])*k;
  this.sal=D.AZ?0:Math.max(0,this.sal-dt*1.3);
  const a=s.a+(this.bas?0:Math.sin((1-this.sal)*13)*this.sal*.045),si=Math.sin(a),co=Math.cos(a),uy=s.xd-s.xy,uf=s.xf-s.xd; // uy, uf: kolların boyu
  this.d.position.set(s.xd,0,0);this.kol.position.set(s.xd,H,0);this.kol.rotation.z=-a;
  const boy=uy+uf+1;this.cubuk.position.x=(uf-uy)/2;this.cubuk.scale.x=boy;cizgile(this.cubuk);
  this.yuk.position.set(-uy,UST+.475,0);
  this.eski.position.x=s.xd+(uf-uy)/2;this.eski.scale.set(boy,UST*2,.9);this.eski.visible=this.bas;
  /* ok, kuvvet noktasında dik durur */
  const fx=s.xd+uf*co+UST*si,fy=H-uf*si+UST*co,ziplama=D.AZ||this.bas?0:Math.abs(Math.sin(t*2.6))*.1,r=.07+Math.min(this.yaz==='sayi'?this.F:60,120)/120*.08;
  this.ok.position.set(fx,fy+ziplama,0);this.uc.position.y=.21;const gb=Math.max(.12,s.ok-.4);this.govde.position.y=.4+gb/2;this.govde.scale.set(r,gb,r);
  /* yazılar */
  this.eY.koy(s.xd-uy*co,H+uy*si+UST+1.31,0);this.eF.koy(fx,fy+ziplama+gb+.4+.34,0);this.eD.koy(s.xd,-.12,.9);
  /* kol parçaları */
  const kollar=!this.bas,diz=(l,n,uzun,yon)=>l.forEach((m,i)=>{m.visible=kollar&&i<n;if(!m.visible)return;const b=uzun/n;m.position.set(s.xd+yon*(i+.5)*b,1.02,.8);m.scale.x=Math.max(.05,b-.12);cizgile(m,.05);});
  diz(this.ky,this.yk,uy,-1);diz(this.kf,this.kk,uf,1);
  this.eKy.acik=this.eKf.acik=kollar;this.eKy.koy(s.xd-Math.max(uy/2,1.4),.62,.8);this.eKf.koy(s.xd+Math.max(uf/2,1.55),.62,.8);
  /* yol çizgileri: düz duruştan uçların geldiği yere */
  const y0=H+UST,cizgi=(c,x,fark)=>{const b=Math.abs(fark);c.visible=this.bas&&b>.03;c.position.set(x,y0+fark/2,.5);c.g.scale.y=Math.max(.02,b);cizgile(c.g,.05);c.a.position.y=b/2;c.b.position.y=-b/2;};
  cizgi(this.sy,s.xy-.75,uy*si);cizgi(this.sf,s.xf+.7,-uf*si);
  this.eSy.acik=this.eSf.acik=this.bas&&this.olcu;this.eSy.koy(s.xy-.75,y0-.38,.5);this.eSf.koy(s.xf+.7,y0-uf*si-.38,.5);}});

/* ---------- H1 · İş, enerji ve enerjinin korunumu ----------
   mod: 'kaldir' | 'duvar' | 'dus' | 'makine'; n = kutunun basamağı ya da sütundaki birim; itiyor = duvar itiliyor.
   KONTROL: enerji "birim"leri temsilîdir; sürtünme ve hava direnci yok sayıldı. Düşen kutuda 0 basamak,
   yere çarpmadan hemen önceki andır (çarpınca enerji ses ve ısıya dönüşür). */
const BASAMAK=.65;
D.ders('t2h1',{
 kur(g){this.mod='kaldir';this.n=1;this.itiyor=false;this.is=null;
  this.kutu=parca(g,P.KIR,.95,.95,.9);
  this.raf=[1,2,3].map(i=>{const m=parca(g,'#ffe0a6',.6,.11,.9);m.position.set(-3.55,i*BASAMAK,0);const e=etk(g);e.yaz(String(i)).koy(-4.05,i*BASAMAK,0);return{m,e};});
  this.direk=parca(g,'#c98f55',.14,2.5,.3);this.direk.position.set(-3.9,1.2,-.4);
  this.duvar=parca(g,P.MAV,.8,2.7,1.6);this.duvar.position.set(-3.1,1.35,0);
  this.taban=[.3,2.9].map(x=>{const m=parca(g,P.KOYU,1.15,.12,1.1);m.position.set(x,.06,0);return m;});
  this.sutun=[.3,2.9].map(x=>[0,1,2,3].map(j=>{const m=parca(g,P.SARI,.85,.55,.85);m.position.set(x,.4+j*.6,0);return m;}));
  this.ok=okYap(g);this.yol=yolYap(g,P.KIR);this.disli=disliYap(g,.55,10,P.YES);this.disli.position.set(-.95,1.2,0);
  this.eS=[etk(g),etk(g)];this.eK=etk(g,'sayi');this.eY=etk(g);this.s=null;
  this.gorunum={hedef:V(0,1.95,0),yaw:.12,egim:.17,en:9.4,boy:4.9,serbest:[.6,.3]};},
 ciz(){const {mod,n}=this,d=mod==='duvar',m=mod==='makine';
  hedefle(this,{y:(m?1:n)*BASAMAK+.6,a:d?0:m?(this.is===null?4:this.is):n,b:d?0:m?4:mod==='dus'?3-n:n,it:this.itiyor?1:0});
  const ad=mod==='dus'?['yükseklik','hareket']:['iş','enerji'],say=[this.h.a,this.h.b];
  this.eS.forEach((e,i)=>e.yaz(m&&i===0&&this.is===0?'iş ?':`${ad[i]} ${say[i]}`));
  this.sutun.forEach((l,i)=>l.forEach(q=>q.material=T.govde(i?P.MAV:mod==='dus'?P.YES:P.SARI)));
  this.eK.yaz(d?(this.itiyor?'kuvvet':'duvar'):mod==='kaldir'?'kuvvet':m?'yük':'kutu');this.eY.yaz(d?'yol 0':'yol');this.tik(0,0);},
 tik(dt,t){if(!this.h)return;const s=yaklas(this,dt,5),{mod}=this,d=mod==='duvar',kal=mod==='kaldir',x=-2.4;
  this.kutu.visible=!d;this.kutu.position.set(x,s.y,0);this.duvar.visible=d;
  this.raf.forEach(r=>{r.m.visible=!d;r.e.acik=!d;});this.direk.visible=!d;
  this.sutun.forEach((l,i)=>{const c=i?s.b:s.a;l.forEach((q,j)=>{const u=Math.max(0,Math.min(1,c-j));q.visible=u>.02;q.scale.y=.55*u;q.position.y=.12+j*.6+q.scale.y/2;cizgile(q);});});
  this.eS.forEach((e,i)=>e.koy([.3,2.9][i],.12+Math.ceil((i?s.b:s.a)-.05)*.6+.34,0));
  const itis=d&&this.itiyor?(D.AZ?0:Math.sin(t*9)*.04):0;
  if(kal){this.ok.ciz(V(x,s.y+.5,0),V(x,s.y+1.35,0),.11);this.eK.koy(x,s.y+1.68,0).acik=true;}
  else if(d){this.ok.ciz(V(-1+itis,1.35,0),V(this.itiyor?-2.68+itis:-2.1,1.35,0),.13);this.eK.koy(this.itiyor?-1.4:-3.1,this.itiyor?1.85:3.1,0).acik=true;}
  else{this.ok.k.visible=false;this.eK.koy(x,s.y+.85,0).acik=true;}
  this.yol(-1.45,.6,kal?s.y:.6);this.eY.acik=d?this.itiyor:kal;d?this.eY.koy(-3.1,3.1,0):this.eY.koy(-1.45,.22,.6);
  this.disli.visible=mod==='makine';if(!D.AZ)this.disli.rotation.z-=dt*1.2;}});

/* ---------- H2 · Basit makine: giriş ve çıkış kuvveti ----------
   gk/ck = giriş/çıkış kuvveti (N), gy/cy = giriş/çıkış yolu (m). Her küp 10 N, her karo 1 m.
   KONTROL: sürtünmesiz ve ağırlıksız, temsilî bir makine; kayıp olmadığı varsayıldı. */
D.ders('t2h2',{
 kur(g){Object.assign(this,{gk:60,ck:60,gy:1,cy:1,gizli:false});
  const govde=parca(g,P.KREM,1.35,1.45,.9);govde.position.set(0,.75,-.1);
  this.c1=disliYap(g,.42,10,P.SARI,.16);this.c1.position.set(-.17,.98,.45);this.c2=disliYap(g,.25,6,P.MAV,.16);this.c2.position.set(.3,.52,.45);
  const kupler=(x,r)=>Array.from({length:9},(_,j)=>{const m=parca(g,r,.62,.33,.62);m.position.set(x,.18+j*.36,0);return m;});
  const karolar=(yon,r)=>[0,1,2].map(i=>{const m=parca(g,r,.72,.1,.75);m.position.set(yon*(2.45+i*.78),.05,.35);return m;});
  this.kg=kupler(-1.45,P.YES);this.kc=kupler(1.45,P.KIR);this.tg=karolar(-1,'#a8ead9');this.tc=karolar(1,'#ffc4ae');
  this.ng=parca(g,P.YES,.3,.3,.3);this.nc=parca(g,P.KIR,.3,.3,.3);
  this.eg=etk(g,'sayi');this.ec=etk(g,'sayi');this.yg=etk(g);this.yc=etk(g);this.s=null;
  this.gorunum={hedef:V(0,1.35,0),yaw:.06,egim:.3,en:9.6,boy:4.5,serbest:[.5,.3]};},
 ciz(){hedefle(this,{gk:this.gizli?0:this.gk,ck:this.ck,gy:this.gy,cy:this.cy});
  this.eg.yaz(this.gizli?'giriş ? N':`giriş ${this.gk} N`);this.ec.yaz(`çıkış ${this.ck} N`);this.yg.yaz(`yol ${this.gy} m`);this.yc.yaz(`yol ${this.cy} m`);this.tik(0,0);},
 tik(dt,t){if(!this.h)return;const s=yaklas(this,dt);
  [[this.kg,s.gk/10,this.eg,-1.45],[this.kc,s.ck/10,this.ec,1.45]].forEach(([l,c,e,x])=>{l.forEach((m,j)=>{const u=Math.max(0,Math.min(1,c-j));m.visible=u>.02;m.scale.y=.33*u;m.position.y=.02+j*.36+m.scale.y/2;cizgile(m,.05);});e.koy(x,Math.max(c*.36,1.5)+.42,0);});
  const u=D.AZ?1:Math.min(1,(t*.45)%1.35);
  [[this.tg,s.gy,this.ng,this.yg,-1],[this.tc,s.cy,this.nc,this.yc,1]].forEach(([l,y,n,e,yon])=>{l.forEach((m,i)=>{m.visible=y-i>.05;});n.position.set(yon*(2.1+u*y*.78),.27,.35);e.koy(yon*(2.75+(y-1)*.39),.75,.35);});
  if(!D.AZ){this.c1.rotation.z+=dt*.9;this.c2.rotation.z-=dt*1.5;}}});

/* ---------- H4 · Makaralar ----------
   tip: 'sabit' | 'hareketli' | 'sistem'; h = yükün yükselmesi (0..1 birim); N = yük; br = yol birimi.
   KONTROL: makaralar ağırlıksız ve sürtünmesiz, ip esnemez. Sistem = bir sabit + bir hareketli makara. */
const R=.5,TAVAN=5.5;
D.ders('t2h4',{
 kur(g){Object.assign(this,{tip:'sabit',c:0,N:60,br:'cm'});this.yan=true;
  this.tavan=parca(g,'#ffe0a6',1,.22,.8);this.askiS=D.mesh(SILINDIR,T.govde(P.KOYU),0,0,0,g);
  this.sabit=makaraYap(g,R,P.SARI);this.har=makaraYap(g,R,P.MAV);this.sap=D.mesh(SILINDIR,T.govde(P.KOYU),0,0,0,g);
  this.yuk=parca(g,P.KIR,.95,.9,.85);this.ip=ipYap(g);this.ok=okYap(g);this.yy=yolYap(g,P.KIR);this.ye=yolYap(g,P.YES);
  this.eY=etk(g,'sayi');this.eF=etk(g,'sayi');this.eS=etk(g);this.eH=etk(g);this.py=etk(g);this.pe=etk(g);this.s=null;
  this.gorunum={hedef:V(0,3.05,0),yaw:.08,egim:.06,en:6.8,boy:6.7,serbest:[.5,.2]};},
 ciz(){const yarim=this.tip!=='sabit',F=yarim?this.N/2:this.N;if(this.son!==this.tip){this.s=null;this.son=this.tip;}
  hedefle(this,{h:this.c});this.F=F;this.eY.yaz(`yük ${this.N} N`);this.eF.yaz(`${F} N`);this.eS.yaz('sabit');this.eH.yaz('hareketli');
  this.py.yaz(this.br==='m'?'1 m':'10 cm');this.pe.yaz(this.br==='m'?`${yarim?2:1} m`:`${yarim?20:10} cm`);this.tik(0,0);},
 tik(dt){if(!this.h)return;const h=yaklas(this,dt,3).h,tip=this.tip,sb=tip==='sabit',hr=tip==='hareketli',p=sb?h:2*h,len=sb?1.15:.75;
  const wy=sb?4.3:2.5+h,fx=sb?0:R,fy=sb?4.3:4.6,wx=tip==='sistem'?-R:0;
  let noktalar,ex,y0,yh,yukx;
  if(sb){yukx=-R;ex=R;y0=2.95;yh=y0-p;noktalar=[V(-R,1.7+h,0),...yay(0,4.3,R,PI,0),V(R,yh,0)];}
  else if(hr){yukx=0;ex=R;y0=3.2;yh=y0+p;noktalar=[V(-R,TAVAN,0),...yay(0,wy,R,PI,2*PI),V(R,yh,0)];}
  else{yukx=-R;ex=2*R;y0=3.15;yh=y0-p;noktalar=[V(-2*R,TAVAN,0),...yay(-R,wy,R,PI,2*PI),...yay(R,4.6,R,PI,0),V(2*R,yh,0)];}
  this.ip(noktalar);
  const [t0,t1]=sb?[-.9,.9]:hr?[-1.5,-.1]:[-1.6,1.1];this.tavan.position.set((t0+t1)/2,TAVAN+.11,0);this.tavan.scale.x=t1-t0;cizgile(this.tavan);
  /* sabit makara tavana asılıdır */
  this.sabit.visible=!hr;this.askiS.visible=!hr;this.sabit.position.set(fx,fy,-.02);D.kiris(this.askiS,V(fx,fy,-.22),V(fx,TAVAN,-.22),.05);this.askiS.visible=!hr;
  this.sabit.rotation.z=sb?-h/R:-p/R;this.har.visible=!sb;this.har.position.set(wx,wy,-.02);this.har.rotation.z=h/R;
  /* yük */
  const yc=sb?1.25+h:1.15+h;this.yuk.position.set(yukx,yc,0);this.sap.visible=!sb;if(!sb){D.kiris(this.sap,V(yukx,yc+.4,.16),V(wx,wy,.16),.05);}
  /* kuvvet oku ipin ucunda */
  const yon=hr?1:-1;this.ok.ciz(V(ex,yh,0),V(ex,yh+yon*len,0),sb?.12:.09);
  this.eY.koy(yukx,yc-.82,0);this.eF.koy(ex+(hr?0:.1),yh+yon*(len+.33),0);
  this.eS.acik=!hr;this.eH.acik=!sb;this.eS.koy(sb?-R-.95:fx+R+.75,fy,0);this.eH.koy(wx-R-1.05,wy,0);
  /* yol çizgileri */
  const oldu=h>.04;this.yy(yukx-1.05,sb?1.25:1.15,yc);this.ye(ex+.8,y0,yh);this.py.acik=this.pe.acik=oldu;this.py.koy(yukx-1.05,(sb?1.25:1.15)-.34,.5);this.pe.koy(ex+.9,Math.max(y0,yh)+.34,.5);}});
})();
