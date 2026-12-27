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
  const kupler=(x,r)=>Array.from({length:10},(_,j)=>{const m=parca(g,r,.62,.3,.62);m.position.set(x,.17+j*.33,0);return m;});
  const karolar=(yon,r)=>[0,1,2].map(i=>{const m=parca(g,r,.72,.1,.75);m.position.set(yon*(2.45+i*.78),.05,.35);return m;});
  this.kg=kupler(-1.45,P.YES);this.kc=kupler(1.45,P.KIR);this.tg=karolar(-1,'#a8ead9');this.tc=karolar(1,'#ffc4ae');
  this.ng=parca(g,P.YES,.3,.3,.3);this.nc=parca(g,P.KIR,.3,.3,.3);
  this.eg=etk(g,'sayi');this.ec=etk(g,'sayi');this.yg=etk(g);this.yc=etk(g);this.s=null;
  this.gorunum={hedef:V(0,1.35,0),yaw:.06,egim:.3,en:9.6,boy:4.5,serbest:[.5,.3]};},
 ciz(){hedefle(this,{gk:this.gizli?0:this.gk,ck:this.ck,gy:this.gy,cy:this.cy});
  this.eg.yaz(this.gizli?'giriş ? N':`giriş ${this.gk} N`);this.ec.yaz(`çıkış ${this.ck} N`);this.yg.yaz(this.gy?`yol ${this.gy} m`:'yol ? m');this.yc.yaz(`yol ${this.cy} m`);this.tik(0,0);},
 tik(dt,t){if(!this.h)return;const s=yaklas(this,dt);
  [[this.kg,s.gk/10,this.eg,-1.45],[this.kc,s.ck/10,this.ec,1.45]].forEach(([l,c,e,x])=>{l.forEach((m,j)=>{const u=Math.max(0,Math.min(1,c-j));m.visible=u>.02;m.scale.y=.3*u;m.position.y=.02+j*.33+m.scale.y/2;cizgile(m,.05);});e.koy(x,Math.max(c*.33,1.5)+.42,0);});
  const u=D.AZ?1:Math.min(1,(t*.45)%1.35);
  [[this.tg,s.gy,this.ng,this.yg,-1],[this.tc,s.cy,this.nc,this.yc,1]].forEach(([l,y,n,e,yon])=>{l.forEach((m,i)=>{m.visible=y-i>.05;});n.position.set(yon*(2.1+u*y*.78),.27,.35);e.koy(yon*(2.75+Math.max(0,y-1)*.39),.75,.35);});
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

/* ---------- H5 · Eğik düzlem ve vida ----------
   mod: 'rampa' | 'vida'; k = 1 m yüksekliğe rampanın uzunluğu (m; 1 = dik kaldırma); W = yük; c = vidalar çevrildi mi.
   KONTROL: sürtünme yok sayıldı; kuvvet rampaya paralel. Vidada "8 tur / 4 tur" adım oranını temsil eder. */
const METRE=1.35;
/* vida: ucu y=0'da; tur = dişin kaç kez sarıldığı */
const vidaYap=(ana,tur,renk)=>{const k=new T3.Group();ana.add(k);const govde=T.govde('#b9b6c9');
  D.mesh(SILINDIR,govde,0,.95,0,k).scale.set(.2,1.4,.2);const uc=D.mesh(new T3.ConeGeometry(.2,.3,20),govde,0,.1,0,k);uc.rotation.z=Math.PI;
  const n=tur*24,yol=new T3.CatmullRomCurve3(Array.from({length:n+1},(_,i)=>{const a=i/n*tur*2*Math.PI;return V(Math.cos(a)*.25,.3+i/n*1.3,Math.sin(a)*.25);}));
  D.mesh(new T3.TubeGeometry(yol,n,.05,6),T.govde(renk),0,0,0,k);const bas=kenarli(new T3.CylinderGeometry(.5,.5,.22,28),renk,k,[1.08,1.1,1.08]);bas.position.y=1.72;
  D.mesh(T.YK,T.govde(P.KOYU),0,1.85,0,k).scale.set(.75,.07,.13);return k;};
D.ders('t2h5',{
 kur(g){Object.assign(this,{mod:'rampa',k:2,W:120,c:0,gizli:false});
  this.rampaG=new T3.Group();g.add(this.rampaG);this.vidaG=new T3.Group();g.add(this.vidaG);const r=this.rampaG;
  const sahan=parca(r,'#c9bfff',1.5,METRE,1.3);sahan.position.set(2.95,METRE/2,0);
  this.dilim=[0,1,2,3].map(i=>parca(r,i%2?'#f0b45a':'#ffe0a6',1,.14,1.1));
  this.kutu=parca(r,P.KIR,.75,.75,.75);this.ok=okYap(r);this.boy=yolYap(r,P.KOYU);
  this.eK=etk(r,'sayi');this.eF=etk(r,'sayi');this.eU=etk(r);this.eH=etk(r);
  const v=this.vidaG;const tahta=parca(v,'#c98f55',5,1.3,1.3);tahta.position.set(0,.65,0);
  this.v1=vidaYap(v,9,P.YES);this.v2=vidaYap(v,4,P.KIR);this.e1=etk(v,'sayi');this.e2=etk(v,'sayi');this.a1=etk(v);this.a2=etk(v);this.s=null;
  this.gorunum={hedef:V(.4,1.45,0),yaw:.08,egim:.15,en:9.4,boy:3.9,serbest:[.5,.3]};},
 ciz(){const F=this.W/this.k;this.F=F;hedefle(this,{k:this.k,c:this.c});this.rampaG.visible=this.mod==='rampa';this.vidaG.visible=this.mod==='vida';
  this.eK.yaz(`yük ${this.W} N`);this.eF.yaz(this.gizli?'? N':`${F} N`);this.eU.yaz(this.k===1?'dik kaldırma':`rampa ${this.k} m`);this.eH.yaz('1 m');this.a1.yaz('sık diş');this.a2.yaz('seyrek diş');this.tik(0,0);},
 tik(dt,t){if(!this.h)return;const s=yaklas(this,dt,this.mod==='vida'?1.6:6);
  if(this.mod==='vida'){[[this.v1,this.e1,this.a1,-1.3,8],[this.v2,this.e2,this.a2,1.3,4]].forEach(([v,e,a,x,tur])=>{const y=1.28-s.c*1.2;v.position.set(x,y,0);v.rotation.y=-s.c*tur*2*Math.PI;e.yaz(`${Math.round(s.c*tur)} tur`).koy(x,y+2.3,0);a.koy(x,.6,.75);});return;}
  const k=Math.max(1,s.k),aci=Math.asin(1/k),co=Math.cos(aci),si=Math.sin(aci),boy=k*METRE,ux=2.2-co*boy,dik=this.k===1;
  this.dilim.forEach((m,i)=>{m.visible=!dik&&i<this.k;const n=boy/this.k,o=(i+.5)*n;m.position.set(ux+co*o,si*o,0);m.rotation.z=aci;m.scale.x=Math.max(.05,n-.03);cizgile(m,.05);});
  const u=D.AZ?.45:.5-.5*Math.cos(t*1.1),o=.55+u*Math.max(0,boy-1.1);
  let x,y,yon;if(dik){x=1.75;y=.4+u*(METRE-.1);yon=V(0,1,0);}else{x=ux+co*o-si*.47;y=si*o+co*.47;yon=V(co,si,0);}
  this.kutu.position.set(x,y,0);this.kutu.rotation.z=dik?0:aci;
  const bas=V(x,y,0).addScaledVector(yon,.42),len=.45+(this.gizli?80:Math.min(this.F,200))/170;this.ok.ciz(bas,bas.clone().addScaledVector(yon,len),.1);
  const son=bas.clone().addScaledVector(yon,len);this.eF.koy(son.x-(dik?0:.1),son.y+.34,0);this.eK.koy(x-(dik?1.1:.5),y+(dik?0:.72),.4);
  this.eU.koy(dik?.4:1.3,dik?1.6:.2,.7);this.eU.acik=true;this.boy(3.95,0,METRE,.4);this.eH.koy(4.4,METRE/2,.4);}});

/* ---------- H6 · Çıkrık, çark ve kasnaklar ----------
   mod: 'cikrik' | 'cark' | 'kasnak'; kol = kolun yarıçapı / silindirin yarıçapı; W = yük; don = dönüyor mu.
   KONTROL: sürtünme yok; çarklar 16 ve 8 dişli; kayış düz takılı (çapraz takılırsa kasnaklar zıt döner). */
D.ders('t2h6',{
 kur(g){Object.assign(this,{mod:'cikrik',kol:2,W:60,don:false,gizli:false,aci:0});this.yan=true;const M=2.5;
  this.ck=new T3.Group();this.cr=new T3.Group();this.ks=new T3.Group();g.add(this.ck,this.cr,this.ks);const c=this.ck;
  [-.75,.75].forEach(x=>{const d=parca(c,'#c98f55',.2,M,.3);d.position.set(x*.55,M/2,-.75);});
  this.tambur=makaraYap(c,.5,'#ffe0a6');this.tambur.position.set(0,M,0);this.tambur.children[0].scale.y=3;
  this.kolG=new T3.Group();this.kolG.position.set(0,M,.55);c.add(this.kolG);this.cubuk=parca(this.kolG,P.KOYU,1,.14,.12);this.topuz=kenarli(SILINDIR,P.MAV,this.kolG,[1.14,1.05,1.14]);this.topuz.rotation.x=PI/2;this.topuz.scale.set(.17,.55,.17);
  this.iz=D.mesh(new T3.TorusGeometry(1,.012,6,80),T.govde(P.KOYU),0,M,.5,c);
  this.ip=ipYap(c,4,8);this.yuk=parca(c,P.KIR,.8,.7,.7);this.ok=okYap(c);
  this.eY=etk(c,'sayi');this.eF=etk(c,'sayi');this.eS=etk(c);this.eKol=etk(c);
  /* çarklar */
  this.b=disliYap(this.cr,1.2,16,P.SARI);this.b.position.set(-.62,2.3,0);this.q=disliYap(this.cr,.6,8,P.MAV);this.q.position.set(1.18,2.3,0);
  const okDon=(ana,x,y,r,yon,renk)=>{const k=new T3.Group();k.position.set(x,y,.3);ana.add(k);const t=D.mesh(new T3.TorusGeometry(r,.06,8,40,PI*.55),T.govde(renk),0,0,0,k);t.rotation.z=PI*.22;const a=yon>0?PI*.77:PI*.22,u=D.mesh(KONI,T.govde(renk),Math.cos(a)*r,Math.sin(a)*r,0,k);u.rotation.z=yon>0?a:a+PI;u.scale.setScalar(.8);return k;};
  this.o1=okDon(this.cr,-.62,2.3,1.6,1,P.KIR);this.o2=okDon(this.cr,1.18,2.3,1,-1,P.KIR);this.c1=etk(this.cr,'sayi');this.c2=etk(this.cr,'sayi');
  /* kasnaklar */
  this.k1=makaraYap(this.ks,1.1,P.SARI);this.k1.position.set(-1.2,2.3,0);this.k2=makaraYap(this.ks,.55,P.MAV);this.k2.position.set(1.5,2.3,0);this.kayis=ipYap(this.ks,40,20);
  this.o3=okDon(this.ks,-1.2,2.3,1.5,1,P.KIR);this.o4=okDon(this.ks,1.5,2.3,.95,1,P.KIR);this.p1=etk(this.ks,'sayi');this.p2=etk(this.ks,'sayi');this.s=null;
  this.gorunum={hedef:V(0,2.35,0),yaw:.06,egim:.08,en:6.6,boy:5.4,serbest:[.5,.2]};},
 ciz(){this.F=this.W/this.kol;hedefle(this,{kol:this.kol});this.ck.visible=this.mod==='cikrik';this.cr.visible=this.mod==='cark';this.ks.visible=this.mod==='kasnak';
  this.eY.yaz(`yük ${this.W} N`);this.eF.yaz(this.gizli?'? N':`${this.F} N`);this.eS.yaz('silindir');this.eKol.yaz('kol');
  this.c1.yaz('büyük: 1 tur');this.c2.yaz('küçük: 2 tur');this.p1.yaz('büyük: yavaş');this.p2.yaz('küçük: hızlı');this.tik(0,0);},
 tik(dt,t){if(!this.h)return;const s=yaklas(this,dt),M=2.5;if(!D.AZ&&this.don)this.aci+=dt*.9;const A=this.don&&D.AZ?.55:this.don?this.aci:0;
  if(this.mod==='cikrik'){const R=s.kol*.5,q=D.AZ?0:(.5-.5*Math.cos(t*1.2))*1.5,f=PI+q,x=Math.cos(f)*R,y=Math.sin(f)*R;
   this.tambur.rotation.z=q;this.cubuk.position.set(x/2,y/2,0);this.cubuk.rotation.z=f;this.cubuk.scale.x=R;cizgile(this.cubuk,.05);this.topuz.position.set(x,y,.25);
   this.iz.scale.set(R,R,1);const yy=.6+q*.5;this.ip([V(.5,M,.2),V(.5,yy+.35,.2)]);this.yuk.position.set(.5,yy,.2);
   const tx=-Math.sin(f),ty=Math.cos(f),len=.5+(this.gizli?30:this.F)/60,u=V(x,M+y,.85),a=u.clone().add(V(-tx*(len+.2),-ty*(len+.2),0)),b=u.clone().add(V(-tx*.2,-ty*.2,0));this.ok.ciz(a,b,.09);
   this.eF.koy(a.x-.1,a.y+.32,.85);this.eY.koy(1.55,yy,.2);this.eS.koy(1.15,M+.55,0);this.eKol.koy(x*.55,M+y*.55-.36,.85);}
  else if(this.mod==='cark'){this.b.rotation.z=A;this.q.rotation.z=PI-PI/8-A*2;this.o1.visible=this.o2.visible=this.don;this.c1.koy(-.62,.65,0).acik=this.don;this.c2.koy(1.5,1.25,0).acik=this.don;}
  else{const R1=1.1,R2=.55,x1=-1.2,x2=1.5,y=2.3,d=x2-x1,b=Math.asin((R1-R2)/d);this.k1.rotation.z=A;this.k2.rotation.z=A*R1/R2;
   const yol=[...yay(x1,y,R1+.04,PI/2-b,1.5*PI+b,18,.05),...yay(x2,y,R2+.04,-PI/2+b,PI/2-b,12,.05)];yol.push(yol[0]);this.kayis(yol,-A*R1);
   this.o3.visible=this.o4.visible=this.don;this.p1.koy(x1,.55,0).acik=this.don;this.p2.koy(x2,1.15,0).acik=this.don;}}});

/* ---------- H7 · Sınıflandırma ve bileşik makine ----------
   mod: 'sinif' (ad = gösterilen makine) | 'motor' | 'bisiklet' | 'araba'; don = çalışıyor mu; vurgu = el arabasında gösterilen parça.
   KONTROL: gruplar yazılı anlatımdaki gibi (kuvvet / yol / yön). Aynı makine başka kullanımda başka gruba girebilir. */
const GRUP={kaldirac:0,hareketli:0,rampa:0,vida:0,cikrik:0,masa:1,sabit:2,carklar:2};
D.ders('t2h7',{
 kur(g){Object.assign(this,{mod:'sinif',ad:'kaldirac',don:false,vurgu:0,aci:0,y:0});
  this.kaide=[-2.6,0,2.6].map((x,i)=>{const m=D.mesh(new T3.CylinderGeometry(1.1,1.2,.4,36),T.govde(['#ffcdb8','#a8ead9','#d6cfff'][i]),x,.2,0,g);const e=etk(g);e.yaz(['kuvvet kazancı','yol kazancı','yön değiştirir'][i]).koy(x,-.05,1.25);return{m,e};});
  const M=this.min={},yeni=a=>{const k=new T3.Group();g.add(k);M[a]=k;return k;};let k;
  k=yeni('kaldirac');destek(k,.6,.6,.6);let c=parca(k,'#ffe0a6',2.1,.14,.5);c.position.set(.25,.68,0);c.rotation.z=-.2;parca(k,P.KIR,.5,.5,.45).position.set(-.55,1.15,0);
  const direk=(k,h)=>{parca(k,'#c98f55',.16,h,.3).position.set(-.8,h/2,-.3);parca(k,'#c98f55',1,.14,.3).position.set(-.4,h,-.3);};
  k=yeni('sabit');direk(k,2.1);const m1=makaraYap(k,.36,P.SARI);m1.position.set(0,1.65,0);ipYap(k,20,6)([V(-.36,.8,0),...yay(0,1.65,.36,PI,0),V(.36,.5,0)]);parca(k,P.KIR,.5,.5,.45).position.set(-.36,.55,0);M.sabit.tek=m1;
  k=yeni('hareketli');parca(k,'#ffe0a6',1.2,.14,.4).position.set(-.3,2.15,0);const m2=makaraYap(k,.36,P.MAV);m2.position.set(0,1.15,0);ipYap(k,20,7)([V(-.36,2.1,0),...yay(0,1.15,.36,PI,2*PI),V(.36,2.3,0)]);parca(k,P.KIR,.55,.45,.45).position.set(0,.35,.1);
  k=yeni('rampa');const sek=new T3.Shape();sek.moveTo(-1,0);sek.lineTo(.9,0);sek.lineTo(.9,.95);sek.closePath();const gk=new T3.ExtrudeGeometry(sek,{depth:.9,bevelEnabled:false});gk.translate(0,0,-.45);D.mesh(gk,T.govde('#ffe0a6'),0,0,0,k);
  c=parca(k,P.KIR,.45,.45,.45);c.position.set(-.15,.66,0);c.rotation.z=Math.atan(.5);
  k=yeni('vida');const v=vidaYap(k,7,P.YES);v.scale.setScalar(.95);M.vida.tek=v;
  k=yeni('cikrik');const t=makaraYap(k,.32,'#ffe0a6');t.position.set(0,1.05,0);t.children[0].scale.y=2.4;parca(k,'#c98f55',.18,1.05,.2).position.set(0,.52,-.4);
  const kol=new T3.Group();kol.position.set(0,1.05,.45);k.add(kol);parca(kol,P.KOYU,.85,.11,.1).position.set(-.42,0,0);parca(kol,P.MAV,.22,.22,.45).position.set(-.85,0,.2);M.cikrik.tek=kol;
  k=yeni('carklar');const d1=disliYap(k,.56,12,P.SARI,.24);d1.position.set(-.34,1,0);const d2=disliYap(k,.372,8,P.MAV,.24);d2.position.set(.58,1,0);M.carklar.iki=[d1,d2];
  k=yeni('masa');[-1,1].forEach(y=>{const kl=parca(k,'#b9b6c9',2,.13,.3);kl.position.set(0,1+y*.28,0);kl.rotation.z=y*.27;okYap(k,P.YES).ciz(V(-.45,1+y*1.05,0),V(-.45,1+y*.42,0),.07);});parca(k,P.MAV,.3,.45,.4).position.set(-1,1,0);parca(k,P.KIR,.3,.22,.3).position.set(1.05,1,0);
  /* elektrik motoru: basit makine değil */
  k=this.motor=new T3.Group();g.add(k);const gov=kenarli(new T3.CylinderGeometry(.75,.75,1.5,32),'#b9b6c9',k,[1.06,1.04,1.06]);gov.rotation.z=PI/2;gov.position.set(-.4,.95,0);parca(k,P.KOYU,1.3,.25,1).position.set(-.4,.13,0);
  this.mil=new T3.Group();this.mil.position.set(.9,.95,0);k.add(this.mil);const mm=D.mesh(SILINDIR,T.govde(P.KOYU),-.2,0,0,this.mil);mm.rotation.z=PI/2;mm.scale.set(.09,.8,.09);parca(this.mil,P.SARI,.18,1.2,.22).position.set(.25,0,0);parca(this.mil,P.SARI,.18,.22,1.2).position.set(.25,0,0);
  parca(k,P.KIR,.7,.5,.5).position.set(-2.3,.3,.2);ipYap(k,6,0)([V(-2.3,.55,.2),V(-2,1.3,.2),V(-1.1,1.4,.2)]);this.em=etk(k,'sayi');this.em.yaz('elektrik motoru').koy(-.3,2.25,0);
  /* bisiklet: bileşik makine */
  k=this.bisiklet=new T3.Group();g.add(k);this.teker=[-1.75,1.75].map(x=>{const w=new T3.Group();w.position.set(x,1,0);k.add(w);D.mesh(new T3.TorusGeometry(.95,.09,10,48),T.govde(P.KOYU),0,0,0,w);[0,1,2,3].forEach(i=>{const p=D.mesh(T.YK,T.govde('#b9b6c9'),0,0,0,w);p.scale.set(1.8,.05,.05);p.rotation.z=i*PI/4;});return w;});
  const boru=(a,b)=>D.kiris(D.mesh(SILINDIR,T.govde(P.KIR),0,0,0,k),V(a[0],a[1],.16),V(b[0],b[1],.16),.075);
  [[[-1.75,1],[-.15,1]],[[-1.75,1],[-.65,2.15]],[[-.15,1],[-.75,2.3]],[[-.65,2.15],[1.15,2.15]],[[-.15,1],[1.15,2.15]],[[1.75,1],[1.05,2.5]]].forEach(([a,b])=>boru(a,b));parca(k,P.KOYU,.55,.14,.3).position.set(-.78,2.35,.16);parca(k,P.KOYU,.45,.13,.3).position.set(.95,2.55,.16);
  this.g1=disliYap(k,.42,14,P.SARI,.1);this.g1.position.set(-.15,1,.34);this.g2=disliYap(k,.21,7,P.MAV,.1);this.g2.position.set(-1.75,1,.34);this.zincir=ipYap(k,30,12);
  this.pedal=new T3.Group();this.pedal.position.set(-.15,1,.46);k.add(this.pedal);parca(this.pedal,P.KOYU,.1,.75,.08).position.set(0,-.3,0);this.ayak=parca(this.pedal,P.YES,.36,.12,.3);this.ayak.position.set(0,-.68,.1);
  this.bz=[etk(k),etk(k),etk(k)];this.bz[0].yaz('çarklar').koy(-1.75,.02,1);this.bz[1].yaz('pedal kolu').koy(.55,.02,1);this.bz[2].yaz('zincir').koy(-.95,1.62,.5);
  /* el arabası */
  k=this.araba=new T3.Group();g.add(k);const tk=makaraYap(k,.55,P.MAV);tk.position.set(-1.6,.55,.1);
  const kl2=parca(k,'#c98f55',3.9,.14,.3);kl2.position.set(.25,.9,.1);kl2.rotation.z=.16;const s2=new T3.Shape();s2.moveTo(-1.45,1.9);s2.lineTo(.9,1.9);s2.lineTo(.45,.95);s2.lineTo(-1,.82);s2.closePath();const gs=new T3.ExtrudeGeometry(s2,{depth:1,bevelEnabled:false});gs.translate(0,0,-.5);D.mesh(gs,T.govde(P.KIR),0,0,0,k);
  parca(k,P.KOYU,.12,.95,.14).position.set(.75,.45,.1);this.aok=okYap(k);this.ya=[etk(k,'sayi'),etk(k,'sayi'),etk(k,'sayi')];this.ya[0].yaz('destek').koy(-1.9,-.3,.8);this.ya[1].yaz('yük').koy(-.3,2.35,0);this.ya[2].yaz('kuvvet').koy(2.15,2.75,.1);
  this.gorunum={hedef:V(0,.95,0),yaw:.1,egim:.2,en:8.4,boy:3.9,serbest:[.6,.3]};},
 ciz(){const sn=this.mod==='sinif';if(this.son!==this.ad){this.son=this.ad;this.y=D.AZ?0:1.4;}
  Object.entries(this.min).forEach(([a,k])=>{k.visible=sn&&a===this.ad;});this.kaide.forEach((q,i)=>{q.m.visible=sn;q.e.acik=sn;q.m.position.y=sn&&i===GRUP[this.ad]?.3:.2;});
  this.motor.visible=this.mod==='motor';this.bisiklet.visible=this.mod==='bisiklet';this.araba.visible=this.mod==='araba';this.ya.forEach((e,i)=>e.acik=this.vurgu>i);this.tik(0,0);},
 tik(dt,t){if(!D.AZ&&this.don)this.aci+=dt*2.2;const A=this.don?(D.AZ?.6:this.aci):0;
  if(this.mod==='sinif'){const k=this.min[this.ad];this.y=D.AZ?0:Math.max(0,this.y-dt*3.5);k.position.set((GRUP[this.ad]-1)*2.6,.5+this.y,0);const z=D.AZ?0:t;
   if(k.tek)k.tek.rotation[this.ad==='vida'?'y':'z']=this.ad==='sabit'?-z:z;if(k.iki){k.iki[0].rotation.z=z*.8;k.iki[1].rotation.z=PI-PI/8-z*1.2;}}
  else if(this.mod==='motor'){this.mil.rotation.x=A*3;}
  else if(this.mod==='bisiklet'){this.g1.rotation.z=-A;this.g2.rotation.z=-A*2;this.teker.forEach(w=>w.rotation.z=-A*2);this.pedal.rotation.z=-A;this.ayak.rotation.z=A;
   const z=[...yay(-.15,1,.47,-PI/2+.16,PI/2-.16,10,.34),...yay(-1.75,1,.25,PI/2-.16,1.5*PI+.16,10,.34)];z.push(z[0]);this.zincir(z,-A*.45);}
  else if(this.mod==='araba'){const u=D.AZ?0:Math.abs(Math.sin(t*2))*.1;this.aok.ciz(V(2.15,1.2+u,.1),V(2.15,2.4+u,.1),.1);this.aok.k.visible=this.vurgu>2;}}});

/* ---------- H8 · Model tasarlama ----------
   mod: 'bos' | 'sabit' | 'hareketli' | 'rampa' (uz = 2 ya da 3 m) | 'kaldirac' (yk, kk). Sandık 120 N, raf 1 m, sınır 50 N.
   KONTROL: model tasarımı bir performans görevidir; 50 N'luk sınır örnek için seçildi. Sürtünme yok sayıldı. */
D.ders('t2h8',{
 kur(g){Object.assign(this,{mod:'bos',uz:2,yk:1,kk:2});
  /* kuvvet göstergesi: her küp 20 N; koyu çizgi senin sınırın */
  parca(g,P.KOYU,.9,.1,.9).position.set(-3.9,.05,0);this.kup=Array.from({length:12},(_,j)=>{const m=parca(g,P.KIR,.6,.2,.6);m.position.set(-3.9,.22+j*.23,0);return m;});
  const sinir=parca(g,P.KOYU,1.15,.07,.12);sinir.position.set(-3.9,.11+2.5*.23,.4);this.eL=etk(g);this.eL.yaz('sınır 50 N').koy(-3.9,-.3,.6);this.eF=etk(g,'sayi');
  this.rafG=new T3.Group();g.add(this.rafG);const r=this.rafG;parca(r,'#c9bfff',1.4,METRE,1.2).position.set(2.9,METRE/2,0);this.eH=etk(r);this.eH.yaz('raf 1 m').koy(2.9,.55,.75);
  this.sandik=parca(g,P.KIR,.8,.7,.75);this.eS=etk(g,'sayi');this.eS.yaz('120 N');
  this.plank=parca(r,'#ffe0a6',1,.13,.95);
  this.mak=new T3.Group();g.add(this.mak);parca(this.mak,'#c98f55',.18,3.5,.3).position.set(3.5,1.75,-.55);parca(this.mak,'#c98f55',2.6,.16,.3).position.set(2.35,3.5,-.55);
  this.teker=makaraYap(this.mak,.34,P.SARI);this.ip=ipYap(this.mak,30,14);this.ok=okYap(g);
  this.kal=new T3.Group();g.add(this.kal);this.dst=destek(this.kal,.9,.9,.8);this.cub=parca(this.kal,'#ffe0a6',1,.18,.8);this.eD=etk(this.kal);this.eD.yaz('destek');this.s=null;
  this.gorunum={hedef:V(0,1.55,0),yaw:.08,egim:.14,en:9.8,boy:4.4,serbest:[.5,.3]};},
 guc(){return{bos:0,sabit:120,hareketli:60,rampa:120/this.uz,kaldirac:120*this.yk/this.kk}[this.mod];},
 ciz(){const F=this.guc(),r=this.mod!=='kaldirac';this.F=F;hedefle(this,{f:F,uz:this.uz,yk:this.yk,kk:this.kk});
  this.rafG.visible=r;this.mak.visible=this.mod==='sabit'||this.mod==='hareketli';this.plank.visible=this.mod==='rampa';this.kal.visible=!r;this.eF.yaz(`gereken ${F} N`);this.eF.acik=F>0;
  this.kup.forEach(m=>m.material=T.govde(F<=50?P.YES:P.KIR));this.tik(0,0);},
 tik(dt,t){if(!this.h)return;const s=yaklas(this,dt),mod=this.mod,oldu=this.F>0&&this.F<=50,u=D.AZ?(oldu?1:.35):.5-.5*Math.cos(t*1.2);
  this.kup.forEach((m,j)=>{const q=Math.max(0,Math.min(1,s.f/20-j));m.visible=q>.02;m.scale.y=.2*q;cizgile(m,.04);});this.eF.koy(-3.9,Math.max(s.f/20,2.5)*.23+.55,0);
  this.ok.k.visible=mod!=='bos';let x,y;
  if(mod==='bos'){x=.4;y=.36;}
  else if(mod==='rampa'){const k=s.uz,aci=Math.asin(1/k),co=Math.cos(aci),si=Math.sin(aci),boy=k*METRE,ux=2.2-co*boy;this.plank.position.set(ux+co*boy/2,si*boy/2,0);this.plank.rotation.z=aci;this.plank.scale.x=boy;cizgile(this.plank,.05);
   const o=.5+(oldu?u:u*.25)*(boy-.6);x=ux+co*o-si*.43;y=si*o+co*.43;this.sandik.rotation.z=aci;const a=V(x+co*.45,y+si*.45,0);this.ok.ciz(a,a.clone().add(V(co,si,0).multiplyScalar(.45+this.F/120)),.1);}
  else if(mod==='sabit'){x=1.4;y=.36+u*.12;this.teker.position.set(1.75,3.05,0);this.teker.rotation.z=-u*.3;this.ip([V(1.41,y+.35,0),...yay(1.75,3.05,.34,PI,0),V(2.09,1.95,0)]);this.ok.ciz(V(2.09,1.95,.1),V(2.09,.85,.1),.11);}
  else if(mod==='hareketli'){x=1.4;y=.36+u*.12;const wy=y+.95;this.teker.position.set(1.4,wy,0);this.teker.rotation.z=u*.3;this.ip([V(1.06,3.45,0),...yay(1.4,wy,.34,PI,2*PI),V(1.74,2.3+u*.24,0)]);this.ok.ciz(V(1.74,2.3+u*.24,0),V(1.74,3.15+u*.24,0),.09);}
  else{const L=1.35,top=(s.yk+s.kk)*L,xy=-top/2+.5,xd=xy+s.yk*L,xf=xy+top,H=.98;this.dst.position.set(xd,0,0);this.cub.position.set((xy+xf)/2,H,0);this.cub.scale.x=top+.7;cizgile(this.cub);
   x=xy;y=H+.44;this.ok.ciz(V(xf,H+.12+.45+this.F/130,0),V(xf,H+.12,0),.09+Math.min(this.F,240)/240*.06);this.eD.koy(xd,-.3,.6);}
  if(mod!=='rampa')this.sandik.rotation.z=0;this.sandik.position.set(x,y,0);const yanda=mod==='sabit'||mod==='hareketli';this.eS.koy(yanda?x-.95:x,yanda?y:y+.7,.4);}});
})();
