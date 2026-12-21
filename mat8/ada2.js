/* 2. ada · Cebirsel Düşünme ve Değişimler: 8 ders */
(function(){
'use strict';
const D=DD,T3=THREE,T=D.T,V=D.V,P=D.P,say=D.say,dogru=D.dogru,PI=Math.PI;
const R={k:D.renk(P.KIR),m:D.renk(P.MAV),s:D.renk(P.SARI),y:D.renk(P.YES),g:D.renk(P.GRI)};
const ek=n=>n?` ${n>0?'+':'−'} ${say(Math.abs(n))}`:'';

D.ders('t2h1',{
 ozet:'x, değerini senin seçtiğin bir sayıdır. Mavi kuleler x’leri, sarı küpler tek başına duran sayıyı gösterir.',
 dikkat:'2x + 3, 5x etmez. Sarı küpler x’e bağlı değildir: x değişince yalnız mavi kuleler uzar ya da kısalır.',
 kur(g){this.a=3;this.b=2;this.x=4;this.k=P.havuz(g,32);this.t=[...Array(5)].map(()=>P.kutu(g,P.AHSAP,1.15,.18,1.15,0,.09,0));this.e=[...Array(5)].map(()=>D.etiket('',g,V(),'sayi'));this.art=[...Array(4)].map(()=>D.etiket('+',g,V(),'kucuk'));this.gorunum={hedef:V(0,2.5,0),yaw:.3,egim:.24,en:9.4,boy:7,serbest:[1.2,.45]};},
 kontrol(){return[{t:'adim',ad:'Kaç tane x',al:()=>this.a,min:()=>1,max:()=>4,ver:v=>this.a=v},{t:'adim',ad:'Eklenen sayı',al:()=>this.b,min:()=>0,max:()=>6,ver:v=>this.b=v},{t:'kaydir',ad:'x’in değeri',al:()=>this.x,min:()=>1,max:()=>6,ver:v=>this.x=v}];},
 ciz(){const {a,b,x}=this,u=.72,N=a+(b?1:0),X=i=>(i-(N-1)/2)*1.75;let i=0;for(let q=0;q<a;q++)for(let j=0;j<x;j++)this.k.git(i++,V(X(q),.18+(j+.5)*u,0),V(u*.95,u*.95,u*.95),0,R.m,q*.06+j*.03,.3,.45);
  for(let j=0;j<b;j++)this.k.git(i++,V(X(a),.18+(j+.5)*u,0),V(u*.95,u*.95,u*.95),0,R.s,a*.06+j*.03,.3,.45);for(;i<32;i++)this.k.sakla(i);
  this.t.forEach((m,q)=>{m.visible=q<N;m.position.x=X(q);this.e[q].acik=q<N;this.e[q].yaz(q<a?`x = ${x}`:`${b}`).koy(X(q),.18+(q<a?x:b)*u+.45,0);});this.art.forEach((e,q)=>{e.acik=q<N-1;e.koy(X(q)+.875,.6,.3);});
  const k=a===1?'':a;return `${k}x${ek(b)} = ${a===1?'':a+' · '}${x}${ek(b)} = <b>${a*x+b}</b>`;},
 not(){return this.a>1?`${this.a} kule de aynı boyda, çünkü hepsi aynı x: ${Array(this.a).fill('x').join(' + ')} = ${this.a}x.`:'Katsayı 1 ise yazılmaz: 1x yerine x deriz.';},
 tik(dt){this.k.guncelle(dt);}});

D.ders('t2h2',{
 ozet:'Bir noktanın yeri iki sayıyla yazılır. Önce x kadar yana, sonra y kadar yukarı ya da aşağı gidilir.',
 dikkat:'Sıra önemlidir: (3, 5) ile (5, 3) farklı noktalardır. Eksenlerin üstündeki noktalar hiçbir bölgede sayılmaz.',
 kur(g){this.x=3;this.y=-2;const t=this.t=P.tahta(g);this.K=new D.Kayan(9);this.yx=P.cubuk(t.kok,P.KIR);this.yy=P.cubuk(t.kok,P.MAV);this.b=P.top(t.kok,P.YES,.24);this.alan=new T3.Mesh(new T3.PlaneGeometry(1,1),P.cam(P.SARI,.32));t.kok.add(this.alan);this.e=[D.etiket('',t.kok,V(),'sayi'),D.etiket('',t.kok,V(),'kucuk'),D.etiket('',t.kok,V(),'kucuk')];this.gorunum=P.gorTahta(t);},
 kontrol(){return[{t:'kaydir',ad:'x (yatay)',al:()=>this.x,min:()=>-6,max:()=>6,ver:v=>this.x=v},{t:'kaydir',ad:'y (dikey)',al:()=>this.y,min:()=>-5,max:()=>5,ver:v=>this.y=v}];},
 bolge(){const {x,y}=this;return!x&&!y?'Orijin':!y?'x ekseni üzerinde':!x?'y ekseni üzerinde':(x>0?(y>0?'I':'IV'):(y>0?'II':'III'))+'. bölge';},
 ciz(){const {x,y,t}=this,p=t.P;D.kiris(this.yx,p(0,0,.2),p(x,0,.2),.09);D.kiris(this.yy,p(x,0,.2),p(x,y,.2),.09);this.K.git(this.b,p(x,y,.24));this.alan.visible=!!(x&&y);if(x&&y){this.alan.scale.set(6*t.ux,5*t.uy,1);this.alan.position.copy(p(Math.sign(x)*3,Math.sign(y)*2.5,.03));}
  this.e[0].yaz(`(${say(x)}, ${say(y)})`).p.copy(p(x,y+(y<0?-.95:.95),.4));this.e[1].acik=x!==0;this.e[1].yaz(`${Math.abs(x)} ${x>0?'sağa':'sola'}`).p.copy(p(x/2,y>0?-.7:.7,.35));this.e[2].acik=y!==0&&Math.abs(y)>1;this.e[2].yaz(`${Math.abs(y)} ${y>0?'yukarı':'aşağı'}`).p.copy(p(x+(x>3?-1.5:1.5),y/2,.35));return `(${say(x)}, ${say(y)})<br><b>${this.bolge()}</b>`;},
 not(){const {x,y}=this;return x&&y?`x ${x>0?'pozitif':'negatif'}, y ${y>0?'pozitif':'negatif'}. ${x!==y?`Yerlerini değiştirirsen (${say(y)}, ${say(x)}) olur; bu başka bir noktadır.`:'İki sayı eşit olduğu için yer değiştirmek noktayı değiştirmez.'}`:'Koordinatlardan biri 0 olunca nokta eksenin üstünde kalır.';},
 tik(dt){this.K.tik(dt);}});

const ILI={t:{ad:'Taksi',x:'km',b:'TL',y:[5,8,11,14,17]},m:{ad:'Mum',x:'saat',b:'cm',y:[17,13,9,5,1]},k:{ad:'Katlanan',x:'adım',b:'',y:[1,2,4,8,16]}};
D.ders('t2h3',{
 ozet:'x birer birer artarken y hep aynı miktarda değişiyorsa ilişki doğrusaldır. Bu sabit miktara değişim hızı denir.',
 dikkat:'Değerlerin artması yetmez, artış sabit olmalı. 2, 4, 8, 16 artar ama artışlar 2, 4, 8 diye büyür; doğrusal değildir.',
 kur(g){this.i='t';this.x=4;this.K=new D.Kayan(8);this.s=[...Array(5)].map(()=>({a:P.kutu(g,P.MAV,1,1,1,0,0,0,P.AZ),f:P.kutu(g,P.SARI,1,1,1,0,0,0,P.AZ),e:D.etiket('',g,V(),'sayi'),h:D.etiket('',g,V(),'kucuk'),x:D.etiket('',g,V(),'kucuk')}));this.c=[...Array(4)].map(()=>P.cubuk(g,P.KIR));this.z=P.kutu(g,P.AHSAP,9,.3,2,0,.15,0);this.gorunum={hedef:V(0,2.7,0),yaw:.2,egim:.18,en:10.2,boy:7.2,serbest:[1,.4]};},
 kontrol(){return[{t:'sec',genis:1,ad:'Durum',al:()=>this.i,ver:v=>this.i=v,sec:Object.keys(ILI).map(k=>[k,ILI[k].ad])},{t:'kaydir',ad:'Kaç adım',al:()=>this.x,min:()=>1,max:()=>4,ver:v=>this.x=v}];},
 ciz(){const I=ILI[this.i],y=I.y,u=.26,X=i=>(i-2)*1.78,Y=v=>.3+v*u,n=this.x;this.s.forEach((s,i)=>{const g=i<=n,v=y[i],o=i?y[i-1]:v,alt=Math.min(v,o),f=Math.abs(v-o),az=v<o;[s.a,s.f].forEach(m=>m.visible=g);s.e.acik=s.x.acik=g;s.h.acik=g&&i>0;s.a.material=T.govde(P.MAV);s.f.material=az?(this.cam||(this.cam=P.cam(P.KIR,.35))):T.govde(P.SARI);s.f.castShadow=!az;s.f.visible=g&&i>0;
   this.K.git(s.a,V(X(i),.3+alt*u/2,0),V(1,alt*u,1),[0,0,0],i*.05);this.K.git(s.f,V(X(i),.3+(alt+f/2)*u,0),V(1,Math.max(.01,f*u),1),[0,0,0],i*.05+.1);
   s.e.yaz(`${v}${I.b?' '+I.b:''}`).koy(X(i),Y(Math.max(v,o))+.42,0);if(az)s.e.koy(X(i),Y(v)-(v*u>.9?.4:0),.58);s.h.yaz(`${az?'−':'+'}${f}`).koy(X(i),Y((v+o)/2),.58);s.x.yaz(`${i} ${I.x}`).koy(X(i),.14,1.05);});
  this.c.forEach((c,i)=>{c.visible=false;if(i<n)D.kiris(c,V(X(i),Y(y[i])+.06,.62),V(X(i+1),Y(y[i+1])+.06,.62),.06);});
  const f=y.slice(1,n+1).map((v,i)=>v-y[i]);this.f=f;this.sb=f.every(q=>q===f[0]);return `Değişimler: ${f.map(q=>(q>0?'+':'−')+Math.abs(q)).join(', ')}<br>${n<2?'<b>Bir adım yetmez, devam et</b>':this.sb?`<b>Doğrusal</b>, değişim hızı ${say(f[0])}`:'<b>Doğrusal değil</b>'}`;},
 not(){return this.x<2?'Karar vermek için en az iki değişimi karşılaştır.':this.sb?'Kırmızı çubuklar dümdüz bir yol oluşturuyor.':'Kırmızı çubuklar kırılıyor: her adımda daha dik.';},
 tik(dt){this.K.tik(dt);}});

D.ders('t2h4',{
 ozet:'Doğrusal fonksiyon bir makine gibidir: x girer, m ile çarpılır, n eklenir, f(x) çıkar.',
 dikkat:'f(4), f ile 4’ün çarpımı değildir; “x yerine 4 koy” demektir. 2x’te x = 4 ise sonuç 24 değil, 2 · 4 = 8 olur.',
 kur(g){this.m=2;this.n=3;this.x=4;this.t0=0;const K=(r,...a)=>P.kutu(g,r,...a);K(P.AHSAP,9.4,.3,1.5,0,.75,0);[-3.8,-1.3,1.3,3.8].forEach(x=>K('#a56b3a',.3,.7,1.1,x,.35,0));
  K(P.MAV,1.9,2.5,2.1,-1.25,2.1,0);K(P.YES,1.9,2.5,2.1,1.25,2.1,0);K(P.KOYU,4.7,.3,2.4,0,3.5,0);K('#22386b',.12,1.1,1.1,-2.22,1.5,0);K('#22386b',.12,1.1,1.1,2.22,1.5,0);
  const dis=(r,x)=>{const k=new T3.Group();k.position.set(x,2.05,1.12);g.add(k);const a=D.mesh(new T3.CylinderGeometry(.62,.62,.22,28),T.govde(r),0,0,0,k);a.rotation.x=PI/2;for(let i=0;i<10;i++){const q=i/10*PI*2,m=P.kutu(k,r,.24,.24,.2,Math.cos(q)*.68,Math.sin(q)*.68,0);m.rotation.z=q;}return k;};this.d=[dis(P.SARI,-1.25),dis(P.KIR,1.25)];
  const bc=D.mesh(new T3.CylinderGeometry(.2,.26,.8,16),T.govde(P.KIR),1.5,3.95,-.4,g);this.bh=[0,1,2].map(()=>D.mesh(new T3.IcosahedronGeometry(.22,2),T.govde('#ffffff'),1.5,4.4,-.4,g));
  this.b=P.top(g,P.SARI,.42);this.be=D.etiket('',this.b,V(0,.85,0),'sayi');this.e=[D.etiket('',g,V(-1.25,2.05,1.3),'sayi'),D.etiket('',g,V(1.25,2.05,1.3),'sayi')];this.gorunum={hedef:V(0,2.4,0),yaw:.16,egim:.16,en:11,boy:5.8,serbest:[1,.4]};},
 kontrol(){return[{t:'adim',ad:'Çarpan m',al:()=>this.m,min:()=>-3,max:()=>4,ver:v=>this.m=v},{t:'adim',ad:'Eklenen n',al:()=>this.n,min:()=>-5,max:()=>5,ver:v=>this.n=v},{t:'kaydir',ad:'Giren x',al:()=>this.x,min:()=>-5,max:()=>6,ver:v=>this.x=v}];},
 ciz(){const {m,n,x}=this;this.t0=0;this.e[0].yaz(`· ${D.par(m)}`);this.e[1].yaz(`${n<0?'−':'+'} ${Math.abs(n)}`);return `f(x) = ${dogru(m,n)}<br>f(${say(x)}) = ${say(m)} · ${D.par(x)}${ek(n)} = <b>${say(m*x+n)}</b>`;},
 not(){const {m,n,x}=this;return `Önce ${say(m)} · ${D.par(x)} = ${say(m*x)}, sonra ${n<0?'çıkar':'ekle'}: ${say(m*x)} ${n<0?'−':'+'} ${Math.abs(n)} = ${say(m*x+n)}.`;},
 tik(dt,t){this.t0+=dt;const s=D.AZ?9:this.t0,ic=s>1.1&&s<2.9;let x,v;if(s<1.1){x=-4.1+s/1.1*2;v=this.x;}else if(s<2){x=-2.1+(s-1.1)/.9*2.1;v=this.m*this.x;}else if(s<2.9){x=(s-2)/.9*2.1;v=this.m*this.x;}else{x=Math.min(4.1,2.1+(s-2.9)/1.1*2);v=this.m*this.x+this.n;}
  this.b.position.set(x,1.32,0);this.b.material=T.govde(s>=2.9?P.KIR:P.SARI);this.b.visible=!ic;this.be.yaz(s<1.1?`x = ${say(v)}`:`f(x) = ${say(v)}`);if(ic){this.d[0].rotation.z-=dt*4;this.d[1].rotation.z+=dt*4;}
  this.bh.forEach((m,i)=>{const q=(t*.6+i/3)%1;m.visible=ic;m.position.y=4.4+q*1.1;m.scale.setScalar(.4+q);});if(s>6.5&&!D.AZ)this.t0=0;}});

const arac=t=>{const a=T.arac(D);t.kok.add(a);return a;};
D.ders('t2h5',{
 ozet:'f(x) = mx + n bir yol çizer. m yolun eğimini, n yolun y eksenini nerede kestiğini belirler.',
 dikkat:'Eğim x’in yanındaki sayıdır. y = 3x + 2 doğrusunun eğimi 3’tür; 2 başlangıç değeridir.',
 kur(g){this.m=1;this.n=1;this.x=2;this.ax=2;const t=this.t=P.tahta(g),k=t.kok;this.yol=P.cubuk(k,P.KIR);this.yat=P.cubuk(k,P.SARI);this.dik=P.cubuk(k,P.MAV);this.top=P.top(k,P.YES);this.a=arac(t);this.e=[D.etiket('',k,V(),'kucuk'),D.etiket('',k,V(),'kucuk'),D.etiket('',k,V(),'sayi')];this.gorunum=P.gorTahta(t);},
 sinir(){let a=-6,b=6;while(Math.abs(this.m*a+this.n)>5)a++;while(Math.abs(this.m*b+this.n)>5)b--;return[a,b];},
 kontrol(){return[{t:'adim',ad:'Eğim (m)',al:()=>this.m,min:()=>-2,max:()=>2,adim:.5,ver:v=>this.m=v},{t:'adim',ad:'Başlangıç (n)',al:()=>this.n,min:()=>-3,max:()=>3,ver:v=>this.n=v},{t:'kaydir',ad:'Trenin yeri (x)',al:()=>this.x,min:()=>this.sinir()[0],max:()=>this.sinir()[1],ver:v=>this.x=v}];},
 ciz(){const {m,n,t}=this,[a,b]=this.sinir(),p=t.P,e=this.e;this.x=Math.max(a,Math.min(b,this.x));t.dogru(this.yol,m,n);D.kiris(this.yat,p(0,n,.42),p(1,n,.42),.055);D.kiris(this.dik,p(1,n,.42),p(1,n+m,.42),.055);this.top.position.copy(p(0,n,.36));
  e[0].yaz('n = '+say(n)).p.copy(p(-1.5,n+(m>0?.6:-.6),.5));e[1].yaz(m?`1 sağa, ${say(Math.abs(m))} ${m>0?'yukarı':'aşağı'}`:'eğim 0').p.copy(p(3.3,n+m/2-(m>=0?.75:-.75),.5));const x=this.x;return `f(x) = ${dogru(m,n)}<br>f(${say(x)}) = ${m?`${say(m)} · ${D.par(x)}${ek(n)} = `:''}<b>${say(m*x+n)}</b>`;},
 not(){return this.m>0?'Eğim artı: sağa gittikçe yol yükselir.':this.m<0?'Eğim eksi: sağa gittikçe yol alçalır.':'Eğim sıfır: yol dümdüz, değer hiç değişmez.';},
 tik(dt){const f=D.AZ?1:1-Math.exp(-dt*6),u=.62;this.ax+=(this.x-this.ax)*f;const y=this.m*this.ax+this.n,a=Math.atan(this.m);this.a.position.set(this.ax*u-Math.sin(a)*.1,y*u+Math.cos(a)*.1,.32);this.a.rotation.z=a;this.e[2].yaz(`(${say(this.x)}, ${say(this.m*this.x+this.n)})`).koy(this.ax*u,Math.min(y*u+1.25,this.t.h/2+.25),.4);}});

D.ders('t2h6',{
 ozet:'Bisiklet kiralama ücretini üç biçimde gör: kural, tablo ve grafik. Hepsi aynı durumu anlatır.',
 dikkat:'Tablo her zaman en iyisi değildir. Kural her x için kesin sonuç verir, grafik ise gidişi bir bakışta gösterir ama değer çoğu zaman yaklaşık okunur.',
 kur(g){this.m=15;this.n=20;this.x=3;this.ax=3;const t=this.t=P.tahta(g,{x:[0,8],y:[0,180],ux:.98,uy:.0355,ys:20,pay:.75}),k=t.kok;this.yol=P.cubuk(k,P.KIR);this.dik=P.cubuk(k,P.MAV);this.yat=P.cubuk(k,P.MAV);this.nk=[...Array(9)].map(()=>P.top(k,P.YES,.13));this.a=arac(t);this.a.scale.setScalar(.72);this.e=[D.etiket('',k,V(),'sayi'),D.etiket('',k,V(),'kucuk')];this.K=new D.Kayan(9);this.gorunum=P.gorTahta(t);},
 kontrol(){return[{t:'adim',ad:'Sabit ücret (TL)',al:()=>this.n,min:()=>0,max:()=>40,adim:10,ver:v=>this.n=v},{t:'adim',ad:'Saat ücreti (TL)',al:()=>this.m,min:()=>5,max:()=>15,adim:5,ver:v=>this.m=v},{t:'kaydir',ad:'Saat (x)',al:()=>this.x,min:()=>0,max:()=>8,ver:v=>this.x=v}];},
 ciz(){const {m,n,x,t}=this,p=t.P,y=m*x+n;t.dogru(this.yol,m,n,.22,.075);this.nk.forEach((q,i)=>this.K.git(q,p(i,m*i+n,.24)));D.kiris(this.dik,p(x,0,.14),p(x,y,.14),.045);D.kiris(this.yat,p(0,y,.14),p(x,y,.14),.045);this.e[1].yaz(`başlangıç ${n} TL`).p.copy(p(2.1,Math.max(n-10,8),.4));
  const s=x<2?[0,1,2,3]:[0,1,2,x===2?3:x];return `f(x) = ${dogru(m,n)}<br>f(${x}) = <b>${y} TL</b><table><tr><th scope="row">Saat</th>${s.map(i=>`<td>${i}</td>`).join('')}</tr><tr><th scope="row">TL</th>${s.map(i=>`<td>${m*i+n}</td>`).join('')}</tr></table>`;},
 not(){return `Tabloda x = 0 değeri başlangıcı (${this.n}), ardışık fark saat ücretini (${this.m}) verir. Kural bu iki sayıdan yazılır.`;},
 tik(dt){this.K.tik(dt);const f=D.AZ?1:1-Math.exp(-dt*6);this.ax+=(this.x-this.ax)*f;const p=this.t.P(this.ax,this.m*this.ax+this.n,.32),a=Math.atan(this.m*this.t.uy/this.t.ux);this.a.position.set(p.x-Math.sin(a)*.08,p.y+Math.cos(a)*.08,.32);this.a.rotation.z=a;this.e[0].yaz(`${this.x} saat, ${this.m*this.x+this.n} TL`).koy(Math.max(-2.6,Math.min(2.6,p.x)),Math.min(p.y+1.05,this.t.h/2+.2),.4);}});

D.ders('t2h7',{
 ozet:'İki yolun eğimlerini karşılaştır. Eğimler eşitse yollar paralel ya da çakışık, farklıysa tek noktada kesişir.',
 dikkat:'Dik doğruların eğimleri zıt işaretli olmakla kalmaz, çarpımları −1 olur: 2 ile −2 dik değildir, 2 ile −½ diktir.',
 kur(g){this.m=2;this.n=1;this.p=-.5;this.r=-2;const t=this.t=P.tahta(g),k=t.kok;this.c=[P.cubuk(k,P.MAV),P.cubuk(k,P.KIR)];this.b=P.top(k,P.SARI,.22);this.kose=[P.cubuk(k,P.KOYU),P.cubuk(k,P.KOYU)];this.e=D.etiket('',k,V(),'sayi');this.gorunum=P.gorTahta(t);},
 kontrol(){const s=(ad,k,mn,mx,ad2)=>({t:'adim',ad,al:()=>this[k],min:()=>mn,max:()=>mx,adim:ad2,ver:v=>this[k]=v});return[s('Mavi eğim','m',-2,2,.5),s('Mavi başlangıç','n',-4,4,1),s('Kırmızı eğim','p',-2,2,.5),s('Kırmızı başlangıç','r',-4,4,1),
  {t:'dugme',dugmeler:[{ad:'Paralel',yap:()=>{this.p=this.m;if(this.r===this.n)this.r=this.n>0?this.n-3:this.n+3;}},{ad:'Dik',yap:()=>{if(![.5,1,2].includes(Math.abs(this.m)))this.m=this.m<0?-1:1;this.p=-1/this.m;}},{ad:'Çakışık',yap:()=>{this.p=this.m;this.r=this.n;}}]}];},
 ciz(){const {m,n,p,r,t}=this,Q=t.P;t.dogru(this.c[0],m,n,.24,.1);t.dogru(this.c[1],p,r,m===p&&n===r?.24:.3,m===p&&n===r?.115:.1);const dik=Math.abs(m*p+1)<1e-9;this.dik=dik;this.b.visible=this.e.acik=false;this.kose.forEach(k=>k.visible=false);let d;
  if(m===p)d=n===r?'Çakışık':'Paralel';else{d=dik?'Dik':'Kesişen';const x=(r-n)/(m-p),y=m*x+n;this.kes=[x,y];if(Math.abs(x)<=6&&Math.abs(y)<=5){this.b.visible=this.e.acik=true;this.b.position.copy(Q(x,y,.32));this.e.yaz(`(${say(x)}, ${say(y)})`).p.copy(Q(x,y+(y>3.6?-1:1),.5));
    if(dik){const b=(s,k)=>{const l=Math.hypot(1,s);return[k/l,s*k/l];},[ax,ay]=b(m,.8),[bx,by]=b(p,.8);D.kiris(this.kose[0],Q(x+ax,y+ay,.36),Q(x+ax+bx,y+ay+by,.36),.05);D.kiris(this.kose[1],Q(x+bx,y+by,.36),Q(x+ax+bx,y+ay+by,.36),.05);}}}
  this.d=d;return `<b>${d}</b><br>mavi: y = ${dogru(m,n)}<br>kırmızı: y = ${dogru(p,r)}`;},
 not(){const {m,n,p,r,d}=this,[x,y]=this.kes||[0,0],dis=Math.abs(x)>6||Math.abs(y)>5;return d==='Çakışık'?'Eğimler de başlangıçlar da eşit: ikisi aynı doğru.':d==='Paralel'?`Eğimler eşit (${say(m)}), başlangıçlar farklı (${say(n)} ve ${say(r)}): hiç kesişmezler.`:d==='Dik'?`Eğimlerin çarpımı ${say(m)} · ${D.par(p)} = −1.${dis?' Kesişme noktası tahtanın dışında.':''}`:`Eğimler farklı: tek noktada kesişirler.${dis?' Kesişme noktası tahtanın dışında kaldı.':''}`;}});

D.ders('t2h8',{
 ozet:'Algoritma, sıralı ve açık adımlardır. Tren x sayısını taşır; karar makasında koşula göre yolunu seçer.',
 dikkat:'Adımların sırası önemlidir: x okunmadan y hesaplanamaz. Algoritma yalnız bilgisayarda yazılmaz, yemek tarifi de bir algoritmadır.',
 kur(g){this.x=-4;this.s=0;const N=l=>new T3.CatmullRomCurve3(l.map(p=>V(p[0],.1,p[1])),false,'catmullrom',.35);this.yol=[1,-1].map(s=>N([[-4.6,0],[-3.4,0],[-2.2,0],[-1.2,0],[-.2,s*1.35],[.8,s*1.75],[1.8,s*1.35],[2.7,0],[3.6,0],[4.6,0]]));
  this.yol.forEach((c,q)=>{for(let i=0;i<=44;i++){const t=i/44,p=c.getPointAt(t);if(q&&Math.abs(p.z)<.1)continue;const y=c.getTangentAt(t),m=D.mesh(new T3.BoxGeometry(.13,.07,.85),T.duz('#a56b3a'),p.x,.07,p.z,g);m.rotation.y=-Math.atan2(y.z,y.x);}
   [-.25,.25].forEach(k=>{const l=[];for(let i=0;i<=60;i++){const p=c.getPointAt(i/60),y=c.getTangentAt(i/60);l.push(V(p.x-y.z*k,.15,p.z+y.x*k));}D.mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(l),90,.035,6),T.govde('#5b6b85'),0,0,0,g);});});
  const kapi=(x,z,r)=>{[-.62,.62].forEach(k=>P.kutu(g,r,.22,1.5,.22,x,.75,z+k));P.kutu(g,r,.3,.3,1.6,x,1.6,z);};kapi(-3.4,0,P.MAV);kapi(.8,1.75,P.YES);kapi(.8,-1.75,P.SARI);kapi(3.6,0,P.KIR);
  D.mesh(new T3.CylinderGeometry(.06,.08,1.9,10),T.govde(P.KOYU),-1.3,.95,.95,g);P.kutu(g,P.KOYU,.5,.95,.4,-1.3,2.1,.95);this.i=[P.top(g,P.YES,.15),P.top(g,P.KIR,.15)];this.i[0].position.set(-1.3,2.32,1.17);this.i[1].position.set(-1.3,1.9,1.17);
  this.v=new T3.Group();g.add(this.v);const v=T.arac(D);v.scale.setScalar(.82);this.v.add(v);this.ve=D.etiket('',this.v,V(0,1.45,0),'sayi');[["1. x’i oku",-3.4,0,2.05],['2. x ≥ 0 mı?',-1.3,.95,3.75],['evet: y = 3x',.8,1.75,2.05],['hayır: y = −x',.8,-1.75,2.05],['3. y’yi yaz',3.6,0,2.35]].forEach(([t,x,z,y])=>D.etiket(t,g,V(x,y,z),'kucuk'));
  this.gorunum={hedef:V(0,1,0),yaw:.1,egim:.62,en:11.6,boy:6.6,serbest:[1.3,.5]};},
 kontrol(){return[{t:'kaydir',ad:'Girilen x',al:()=>this.x,min:()=>-6,max:()=>6,ver:v=>this.x=v},{t:'dugme',dugmeler:[{ad:'Treni yeniden yolla',ana:1,yap:()=>{}}]}];},
 ciz(){const x=this.x,e=x>=0;this.s=D.AZ?1:0;this.y=e?3*x:-x;this.i[0].material=T.govde(e?'#4fe08a':'#25513f');this.i[1].material=T.govde(e?'#6b2f27':'#ff6b52');return `x = ${say(x)}, koşul ${e?'sağlanıyor':'sağlanmıyor'}<br>${e?`y = 3 · ${x}`:`y = −(${say(x)})`} = <b>${say(this.y)}</b>`;},
 not(){return this.x>=0?`${this.x} ≥ 0 doğru: tren “evet” yoluna girer.`:`${say(this.x)} ≥ 0 yanlış: tren “hayır” yoluna girer.`;},
 tik(dt){this.s=Math.min(1,this.s+dt/4.6);const c=this.yol[this.x>=0?0:1],s=this.s,p=c.getPointAt(s),y=c.getTangentAt(s);this.v.position.set(p.x,.14,p.z);this.v.rotation.y=-Math.atan2(y.z,y.x);this.ve.yaz(p.x<-3.4?'başla':p.x<.8?`x = ${say(this.x)}`:`y = ${say(this.y)}`);}});
})();
