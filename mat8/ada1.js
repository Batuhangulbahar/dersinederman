/* 1. ada · Sayılar ve Nicelikler: 8 ders */
(function(){
'use strict';
const D=DD,T3=THREE,T=D.T,V=D.V,P=D.P,say=D.say,us=D.us,kes=D.kes,kok=D.kok;
const R={k:D.renk(P.KIR),m:D.renk(P.MAV),s:D.renk(P.SARI),y:D.renk(P.YES),g:D.renk(P.GRI)};

D.ders('t1h1',{
 ozet:'Pay kaç parça aldığını, payda bütünün kaç parçaya bölündüğünü söyler. Pay ÷ payda işlemi ondalık gösterimi verir.',
 dikkat:'Negatif sayılarda sıfıra yakın olan daha büyüktür: −0,5 > −0,75.',
 kur(g){this.p=-3;this.q=4;this.kr=[-2,3];this.c=P.cetvel(g,{a:-2,b:2,u:2.15,y:.5,ara:4});this.k=P.havuz(g,16);this.K=new D.Kayan();this.b1=P.bayrak(g,P.KIR,2.6);this.b2=P.bayrak(g,P.MAV,1.2);[-3.6,3.6].forEach(x=>P.kutu(g,P.AHSAP,.6,.5,1.3,x,.25,0));this.gorunum={hedef:V(0,2,0),yaw:.12,egim:.24,en:10.4,boy:5.6,serbest:[.9,.4]};},
 kontrol(){return[{t:'adim',ad:'Pay',al:()=>this.p,min:()=>-2*this.q,max:()=>2*this.q,ver:v=>this.p=v},{t:'adim',ad:'Payda',al:()=>this.q,min:()=>2,max:()=>8,ver:v=>{this.q=v;this.p=Math.max(-2*v,Math.min(2*v,this.p));}},
  {t:'sec',ad:'Mavi bayrak',al:()=>this.kr.join('/'),ver:v=>this.kr=v.split('/').map(Number),sec:[[-2,3],[1,2],[5,4]].map(a=>[a.join('/'),kes(...a)])}];},
 ciz(){const {p,q,c}=this,v=p/q,[r,s]=this.kr,w=r/s,u=2.15/q,n=Math.abs(p),i0=Math.sign(p);let i=0;for(;i<n;i++)this.k.git(i,V(c.X((i+.5)/q*i0),c.ust+.24,.22),V(u*.93,.44,.44),0,i%2?R.k:D.renk('#f0785f'),i*.03,.3,.4);for(;i<16;i++)this.k.sakla(i);
  this.K.git(this.b1,V(c.X(v),c.ust,-.2));this.K.git(this.b2,V(c.X(w),c.ust,-.32));this.b1.e.yaz(kes(p,q));this.b2.e.yaz(kes(r,s));
  const f=p*s-r*q,is=f<0?'&lt;':f>0?'&gt;':'=';return `${kes(p,q)} = ${D.par(p)} ÷ ${q} = <b>${P.ondalik(p,q)}</b><br>${kes(p,q)} ${is} ${kes(r,s)}`;},
 not(){const f=this.p*this.kr[1]-this.kr[0]*this.q;return f?`${f>0?'Kırmızı':'Mavi'} bayrak daha sağda, yani onun sayısı daha büyük.`:'İki bayrak aynı noktada: kesirler birbirine eşit.';},
 tik(dt){this.k.guncelle(dt);this.K.tik(dt);}});

D.ders('t1h2',{
 ozet:'Üs, tabanın kendisiyle kaç kez çarpılacağını söyler. Üssü artır: küpler her adımda katlanır.',
 dikkat:`2³, 2 ile 3’ün çarpımı değildir: 2 · 2 · 2 = 8. Ayrıca (−2)² = 4 ama −2² = −4.`,
 kur(g){this.a=2;this.n=3;this.k=P.havuz(g,81);this.cizgi=new T3.LineSegments(new T3.BufferGeometry(),new T3.LineBasicMaterial({color:D.renk(P.KOYU)}));g.add(this.cizgi);this.y=D.etiket('',g,V(0,5,0),'sayi');this.gorunum={hedef:V(0,1.9,0),yaw:.62,egim:.42,en:9.5,boy:8,serbest:[9,.5]};},
 kontrol(){return[{t:'sec',ad:'Taban',sec:[[2,'2'],[3,'3'],[-2,'−2']],al:()=>this.a,ver:v=>{this.a=v;this.n=Math.min(this.n,v===3?4:6);}},{t:'adim',ad:'Üs',al:()=>this.n,min:()=>-3,max:()=>this.a===3?4:6,ver:v=>this.n=v}];},
 ciz(){const {n,k}=this,a=Math.abs(this.a),eksi=this.a<0,N=Math.abs(n),e=[0,1,2].map(i=>Math.max(0,Math.ceil((N-i)/3))),b=e.map(x=>a**x),art=!eksi||N%2===0,pal=eksi?(art?[R.m,D.renk('#5b9ee0')]:[R.k,D.renk('#f0785f')]):[R.k,R.m,R.s];let i=0,tepe;
  if(n>=0){const [X,Z,Y]=b,u=Math.min(1.45,5/Math.max(X,Z,Y)),es=n?(n-1)%3:-1;this.cizgi.visible=false;
   for(let y=0;y<Y;y++)for(let z=0;z<Z;z++)for(let x=0;x<X;x++){const c=[x,z,y],kop=es<0?0:Math.floor(c[es]/(b[es]/a));k.git(i++,V((x-(X-1)/2)*u,(y+.5)*u,(z-(Z-1)/2)*u),V(u*.95,u*.95,u*.95),0,pal[kop],kop*.13+(x+y+z)*.012,.5,.5);}tepe=Y*u+.75;}
  else{const S=3.4,[X,Z,Y]=b,p=[];k.git(i++,V(-S/2+S/X/2,S/Y/2,S/2-S/Z/2),V(S/X*.97,S/Y*.97,S/Z*.97),0,pal[eksi?0:1],0,.3,.5);
   for(let x=0;x<X;x++)for(let y=0;y<Y;y++)for(let z=0;z<Z;z++){const A=[-S/2+x*S/X,y*S/Y,-S/2+z*S/Z],B=[A[0]+S/X,A[1]+S/Y,A[2]+S/Z];for(let q=0;q<4;q++){const s=q&1,t=q>>1;p.push(A[0],s?B[1]:A[1],t?B[2]:A[2],B[0],s?B[1]:A[1],t?B[2]:A[2],s?B[0]:A[0],A[1],t?B[2]:A[2],s?B[0]:A[0],B[1],t?B[2]:A[2],s?B[0]:A[0],t?B[1]:A[1],A[2],s?B[0]:A[0],t?B[1]:A[1],B[2]);}}
   this.cizgi.geometry.dispose();this.cizgi.geometry=new T3.BufferGeometry();this.cizgi.geometry.setAttribute('position',new T3.Float32BufferAttribute(p,3));this.cizgi.position.y=.02;this.cizgi.visible=true;tepe=S+.7;}
  for(;i<81;i++)k.sakla(i);
  const is=art?'':'−',tb=D.par(this.a),bol=N===1&&eksi?'−'+kes(1,2):kes(art?1:-1,a**N);this.y.koy(0,tepe,0).yaz(n>=0?`${is}${a**n}`:bol);
  return n===1?`${tb}${us(1)} = <b>${say(this.a)}</b>`:n>0?`${tb}${us(n)} = ${Array(n).fill(tb).join(' · ')} = <b>${is}${a**n}</b>`:n===0?`${tb}${us(0)} = <b>1</b>`:`${tb}${us(n)} = <span class="fr"><span class="u">1</span><span class="a">${tb}${us(N)}</span></span> = <b>${bol}</b>`;},
 not(){const n=this.n;return n<0?'Eksi üs sayıyı eksi yapmaz; bütünü küçük parçalara böler.':n===0?'Sıfırdan farklı her sayının sıfırıncı kuvveti 1’dir.':this.a<0?(n%2?'Tek üs: eksi işareti kalır, sonuç negatif.':'Çift üs: eksiler ikişer ikişer götürür, sonuç pozitif.'):n===1?'Birinci kuvvet sayının kendisidir.':`Bir önceki adımda ${say(this.a**(n-1))} küp vardı. Şimdi her renkte o kadar var: ${this.a} katına çıktı.`;},
 tik(dt){this.k.guncelle(dt);}});

D.ders('t1h3',{
 ozet:'Kuralı ezberleme, çarpanları say. Her küp bir tane tabandır; işlem küpleri yan yana getirir ya da götürür.',
 dikkat:'Aynı tabanda çarparken üsler toplanır, taban değişmez: 2³ · 2⁴ = 2⁷. Üsler yalnız üssün üssünde çarpılır.',
 kur(g){this.a=2;this.m=3;this.n=4;this.k='c';this.g0=g;this.grup=new T3.Group();g.add(this.grup);this.kup=[];this.K=new D.Kayan();this.ciz1=P.kutu(g,P.KOYU,1,.12,.5,0,2.2,0);this.raf=P.kutu(g,P.AHSAP,9.4,.3,1.5,0,.15,0);this.e1=D.etiket('',g,V(),'sayi');this.e2=D.etiket('',g,V(),'sayi');this.gorunum={hedef:V(0,2.4,0),yaw:.18,egim:.2,en:10.4,boy:6.8,serbest:[.9,.4]};},
 kontrol(){return[{t:'sec',genis:1,ad:'İşlem',al:()=>this.k,ver:v=>this.k=v,sec:[['c','Çarpma'],['b','Bölme'],['u','Üssün üssü']]},{t:'sec',ad:'Taban',al:()=>this.a,ver:v=>this.a=v,sec:[2,3,5,10].map(x=>[x,x])},{t:'adim',ad:'m',al:()=>this.m,min:()=>1,max:()=>5,ver:v=>this.m=v},{t:'adim',ad:'n',al:()=>this.n,min:()=>1,max:()=>5,ver:v=>this.n=v}];},
 ciz(){const {a,m,n,k,K}=this;let i=0;const koy=(renk,x,y,s)=>{let q=this.kup[i];if(!q){q=P.yaziKup(this.grup,a,renk);q.position.set(x,y+2.5,0);this.kup.push(q);K.git(q,V(x,y+2.5,0),.01);}q.visible=true;q.material=P.yaziMat(a,renk);K.git(q,V(x,y,.1),s,[0,0,0],i*.025);i++;};
  const T_=(t,x)=>`${a}<sup>${t}</sup>`;let s;this.ciz1.visible=k==='b';this.e1.acik=this.e2.acik=true;
  if(k==='c'){const u=Math.min(.95,8.8/(m+n)),x=j=>(j-(m+n-1)/2)*u;for(let j=0;j<m+n;j++)koy(j<m?P.KIR:P.MAV,x(j),.3+u/2,u*.94);this.e1.yaz(T_(m)).koy(x((m-1)/2),.3+u+.5,0);this.e2.yaz(T_(n)).koy(x(m+(n-1)/2),.3+u+.5,0);s=`${T_(m)} · ${T_(n)} = ${T_(m+'+'+n)} = <b>${T_(m+n)}</b>`;this.top=m+n;}
  if(k==='b'){const u=.95,e=Math.min(m,n),M=Math.max(m,n),x=j=>(j-(M-1)/2)*u;for(let j=0;j<m;j++)koy(j<e?P.GRI:P.KIR,x(j),3.05,j<e?.6:.9);for(let j=0;j<n;j++)koy(j<e?P.GRI:P.MAV,x(j),1.35,j<e?.6:.9);this.ciz1.scale.x=M*u+.6;this.e1.yaz(T_(m)).koy(x(0)-1,3.05,0);this.e2.yaz(T_(n)).koy(x(0)-1,1.35,0);s=`${T_(m)} ÷ ${T_(n)} = ${T_(m+'−'+n)} = <b>${a}${us(m-n)}</b>`;this.top=m-n;}
  if(k==='u'){const u=.88,x=j=>(j-(m-1)/2)*u;for(let r=0;r<n;r++)for(let j=0;j<m;j++)koy(r%2?P.MAV:P.KIR,x(j),.3+(r+.5)*u,u*.94);this.e1.yaz(T_(m)).koy(x(m-1)+1.15,.3+u/2,0);this.e2.yaz(`${n} sıra`).koy(0,.3+n*u+.45,0);s=`(${T_(m)})<sup>${n}</sup> = ${T_(m+'·'+n)} = <b>${T_(m*n)}</b>`;this.top=m*n;}
  for(;i<this.kup.length;i++){K.git(this.kup[i],null,.01);this.kup[i].visible=false;K.hemen(this.kup[i]);}
  const d=a**this.top;return s+(this.top>=0&&d<1e6?`<br>değeri ${d}`:this.top<0&&a**-this.top<1e6?`<br>değeri ${kes(1,a**-this.top)}`:'');},
 not(){const {m,n,k,a}=this;return k==='c'?`${m} çarpan ile ${n} çarpan yan yana geldi: toplam ${m+n}.`:k==='b'?`Üstte ve altta ${Math.min(m,n)} çarpan birbirini götürdü (gri küpler).${m<n?' Kalanlar altta, o yüzden üs eksi.':m===n?' Hiç çarpan kalmadı: sonuç 1.':''}`:`Her sırada ${m} çarpan var, ${n} sıra dizdik: ${m} · ${n} = ${m*n}.`;},
 tik(dt){this.K.tik(dt);}});

D.ders('t1h4',{
 ozet:'Karekök almak, alanı bilinen karenin kenarını bulmaktır. Küp sayısını değiştir, tam bir kare kurulup kurulmadığına bak.',
 dikkat:`${kok(16)}, 16’nın yarısı değildir. Hangi sayının kendisiyle çarpımı 16 eder? 4 · 4 = 16, yani ${kok(16)} = 4.`,
 kur(g){this.n=25;this.k=P.havuz(g,81);this.e=D.etiket('',g,V(),'sayi');this.f=D.etiket('',g,V(),'sayi');this.gorunum={hedef:V(0,.3,.2),yaw:.42,egim:.78,en:9.6,boy:8.6,serbest:[9,.5]};},
 kontrol(){return[{t:'kaydir',ad:'Alan (küp sayısı)',al:()=>this.n,min:()=>1,max:()=>81,ver:v=>this.n=v}];},
 ciz(){const n=this.n,s=Math.floor(Math.sqrt(n)+1e-9),tam=s*s===n,b=tam?s:s+1,u=Math.min(1,6.2/b),X=i=>(i-(b-1)/2)*u;let i=0;
  for(let z=0;z<s;z++)for(let x=0;x<s;x++)this.k.git(i++,V(X(x),u/2+.02,X(z)),V(u*.94,u*.94,u*.94),0,tam?R.y:R.m,(x+z)*.012,.25,.4);
  for(let j=0;j<n-s*s;j++){const x=j<s?s:2*s-j,z=j<s?j:s;this.k.git(i++,V(X(x),u/2+.02,X(z)),V(u*.94,u*.94,u*.94),0,R.s,.1+j*.02,.5,.45);}for(;i<81;i++)this.k.sakla(i);
  this.e.yaz(`kenar ${s}`).koy(X((s-1)/2),u*.9,X(s-1)+u*.5+(tam?.45:u+.45));this.f.yaz(`${s} · ${s} = ${s*s}`).koy(X((s-1)/2),u+.3,X((s-1)/2));
  return tam?`${kok(n)} = <b>${s}</b><br>${s} · ${s} = ${n}`:`${s} &lt; ${kok(n)} &lt; ${s+1}<br>${s*s} &lt; ${n} &lt; ${(s+1)**2}`;},
 not(){const n=this.n,s=Math.floor(Math.sqrt(n)+1e-9);return s*s===n?`${n} bir tam kare: küpler hiç artmadan kare oldu.`:`${n} tam kare değil. ${n-s*s} sarı küp arttı; ${s+1} · ${s+1} kare için ${(s+1)**2-n} küp daha gerekir.`;},
 tik(dt){this.k.guncelle(dt);}});

D.ders('t1h5',{
 ozet:'Kırmızı karenin alanı seçtiğin sayı, kenarı ise o sayının karekökü. Kare cetvelin üstünde duruyor: sağ kenarı karekökün yerini gösterir.',
 dikkat:`${kok(40)} yaklaşık 20 değildir; 20 · 20 = 400 eder. 36 &lt; 40 &lt; 49 olduğundan ${kok(40)}, 6 ile 7 arasındadır.`,
 kur(g){this.n=40;const u=this.u=1.1,c=this.c=P.cetvel(g,{a:0,b:7,u,y:0,ara:10,kalin:.9});this.K=new D.Kayan(9);const kare=(r,z,d)=>{const m=D.mesh(P.AZ,T.govde(r),0,0,z,g);m.userData.d=d;return m;};this.bu=kare('#cfe6f7',-.42,.12);this.ku=kare('#7fb5e6',.18,.12);this.kr=kare(P.KIR,-.12,.2);this.ku.material=P.cam('#cfe6f7',.55);this.ku.castShadow=false;this.b=P.top(g,P.KIR,.17);
  this.e=[D.etiket('',g,V(),'kucuk'),D.etiket('',g,V(),'sayi'),D.etiket('',g,V(),'kucuk')];this.gorunum={hedef:V(0,4.4,0),yaw:.24,egim:.12,en:10,boy:10.2,serbest:[.8,.4]};},
 kontrol(){return[{t:'kaydir',ad:'Sayı',al:()=>this.n,min:()=>2,max:()=>48,ver:v=>this.n=v}];},
 ciz(){const n=this.n,v=Math.sqrt(n),s=Math.floor(v+1e-9),tam=s*s===n,b=tam?s:s+1,{c,u,K}=this;const koy=(m,k)=>K.git(m,V(c.X(k/2),c.ust+k*u/2,m.position.z),V(Math.max(k*u,.01),Math.max(k*u,.01),m.userData.d));koy(this.kr,v);koy(this.ku,s);koy(this.bu,b);this.ku.visible=this.bu.visible=!tam;K.git(this.b,V(c.X(v),c.ust,.5));
  this.e[0].yaz(`${s}² = ${s*s}`).koy(c.X(s/2),c.ust+s*u*.45,.4).acik=!tam;this.e[1].yaz(tam?`${kok(n)} = ${s}`:`${kok(n)} ≈ ${say(v)}`).koy(c.X(v),c.ust+.5,.75);this.e[2].yaz(`${b}² = ${b*b}`).koy(c.X(b)-.1,c.ust+b*u+.3,-.42).acik=!tam;
  return tam?`${kok(n)} = <b>${s}</b>`:`${s*s} &lt; ${n} &lt; ${b*b}<br>${s} &lt; ${kok(n)} &lt; ${b}<br>${kok(n)} ≈ <b>${say(v)}</b>`;},
 not(){const n=this.n,v=Math.sqrt(n),s=Math.floor(v+1e-9);if(s*s===n)return'Tam kare: karekök cetvelde bir tam sayının üstüne denk geldi.';const h=s+.5;return`${say(h)}² = ${say(h*h)}. ${n} bundan ${n>h*h?'büyük':'küçük'}, yani ${kok(n)} ${n>h*h?s+1:s} sayısına daha yakın.`;},
 tik(dt){this.K.tik(dt);}});

const SAYI={a:{h:kes(3,4),p:3,q:4},b:{h:kes(1,3),p:1,q:3},c:{h:kes(4,33),p:4,q:33},d:{h:kes(1,7),p:1,q:7},e:{h:kok(9),p:3,q:1},f:{h:kok(2),s:'141421356237309'},g:{h:'π',s:'314159265358979'}};
D.ders('t1h6',{
 ozet:'Virgülden sonraki basamaklara bak. Bitiyorsa ya da aynı grup hep tekrar ediyorsa sayı rasyoneldir; ikisi de değilse irrasyoneldir.',
 dikkat:`Karekök işareti tek başına irrasyonel demek değildir: ${kok(9)} = 3 rasyoneldir. Sonsuz ama devirli olan 0,121212… de rasyoneldir.`,
 kur(g){this.s='d';this.K=new D.Kayan(8);this.m=[];this.g=new T3.Group();g.add(this.g);[.25,2.05].forEach(y=>P.kutu(g,P.AHSAP,9.4,.26,1.3,0,y,0));[-4.5,4.5].forEach(x=>P.kutu(g,P.AHSAP,.3,3.6,1.3,x,1.8,0));this.v=P.top(g,P.KOYU,.13);this.v.position.set(-2.92,2.3,.3);this.u=D.etiket('…',g,V(4.05,.9,.5),'sayi');this.gorunum={hedef:V(0,1.9,0),yaw:.14,egim:.14,en:10.4,boy:5.2,serbest:[.8,.4]};},
 kontrol(){return[{t:'sec',genis:1,ad:'Sayı seç',al:()=>this.s,ver:v=>this.s=v,sec:Object.keys(SAYI).map(k=>[k,SAYI[k].h])}];},
 ciz(){const S=SAYI[this.s];let tam,b=[],bas=-1,d=0;if(S.s){tam=S.s[0];b=[...S.s.slice(1)];}else{const o=P.basamak(S.p,S.q);tam=o.tam;b=o.b.slice();bas=o.bas;if(bas>=0){d=b.length-bas;while(b.length<14)b.push(b[b.length-d]);}}
  this.dev=[];const yer=j=>j<7?V(-2.45+j*1.02+.02,2.18+.45,0):V(-4+ (j-7)*1.06,.38+.45,0);const koy=(i,t,r,p,g)=>{let q=this.m[i];if(!q){q=P.yaziKup(this.g,t,r,.86);this.m[i]=q;}q.visible=true;q.material=P.yaziMat(t,r);q.scale.setScalar(.86);this.K.git(q,p.clone().add(V(0,.9,0)));this.K.hemen(q);this.K.git(q,p,.86,[0,0,0],g);};
  koy(0,tam,P.KOYU,V(-3.45,2.63,0),0);for(let j=0;j<14;j++){if(j<b.length)koy(j+1,b[j],S.s?P.KIR:bas<0?P.SARI:Math.floor((j-bas)/d)%2?P.MAV:P.YES,yer(j),.04*(j+1));else if(this.m[j+1])this.m[j+1].visible=false;}
  this.v.visible=b.length>0;this.u.acik=b.length>=14;this.b=b;this.bas=bas;this.d=d;const og=S.s?`${tam},${b.slice(0,7).join('')}…`:P.ondalik(S.p,S.q);return `${S.h} = ${og}<br><b>${S.s?'İrrasyonel':'Rasyonel'}</b>`;},
 not(){return SAYI[this.s].s?'Basamaklar bitmiyor ve hiçbir grup düzenli tekrar etmiyor.':this.bas<0?(this.b.length?'Basamaklar bitti: ondalık gösterim sonlu.':'Kök tam çıktı: sonuç bir tam sayı.'):`Devreden ${this.d>1?'grup':'rakam'}: ${this.b.slice(this.bas,this.bas+this.d).join('')}. Yeşil ve mavi bloklar hep aynı.`;},
 tik(dt,t){this.K.tik(dt);if(this.bas>=0&&!D.AZ)for(let j=0;j<14;j++){const q=this.m[j+1];if(q)q.position.z=Math.max(0,Math.sin(t*2.2-Math.floor(j/this.d)*.9))*.16;}}});

const HED={'2':[1,2],'5':[1,5],'10':[1,10],'-2':[-1,2],'-7':[-1,7]};
D.ders('t1h7',{
 ozet:'İrrasyonel sayıların da sayı doğrusunda yeri vardır. Bayrağı sürükle, tahmininin karesine bakarak doğru yeri bul.',
 dikkat:`Sayı doğrusu yalnız tam sayılardan ve kesirlerden oluşmaz; ${kok(2)} de üstünde bir noktadır. Rasyonel ve irrasyonel sayılar birlikte gerçek sayıları oluşturur.`,
 kur(g){this.h='5';this.t=1;this.c=P.cetvel(g,{a:-4,b:4,u:1.12,y:.5,ara:10});[-3.6,3.6].forEach(x=>P.kutu(g,P.AHSAP,.6,.5,1.3,x,.25,0));this.K=new D.Kayan(10);this.b=P.bayrak(g,P.KIR,1.5);this.d=P.bayrak(g,P.YES,2.5);this.gorunum={hedef:V(0,2.1,0),yaw:.12,egim:.22,en:10.6,boy:5.8,serbest:[.9,.4]};},
 ad(){const [i,n]=HED[this.h];return(i<0?'−':'')+kok(n);},
 kontrol(){return[{t:'sec',genis:1,ad:'Aranan sayı',al:()=>this.h,ver:v=>{this.h=v;this.t=0;},sec:Object.keys(HED).sort((a,b)=>a-b).map(k=>[k,(HED[k][0]<0?'−':'')+kok(HED[k][1])])},{t:'kaydir',ad:'Tahminin',al:()=>this.t,min:()=>-4,max:()=>4,adim:.1,ver:v=>this.t=v}];},
 ciz(){const [i,n]=HED[this.h],v=i*Math.sqrt(n),t=this.t,c=this.c;this.bul=Math.abs(Math.round(v*10)/10-t)<.01;this.K.git(this.b,V(c.X(t),c.ust,.1));this.K.git(this.d,V(c.X(v),c.ust,-.3));this.d.visible=this.bul;this.b.e.yaz(say(t));this.d.e.yaz(`${this.ad()} ≈ ${say(v)}`);
  const k=Math.round(t*t*100)/100,is=k<n?'&lt;':k>n?'&gt;':'=';return this.bul?`Buldun! ${this.ad()} ≈ <b>${say(t)}</b>`:`${D.par(t)}² = ${say(k)} ${is} ${n}`;},
 not(){const [i,n]=HED[this.h],t=this.t,v=i*Math.sqrt(n);if(this.bul)return`${say(t)}² = ${say(t*t)}, ${n} sayısına çok yakın. Yeşil bayrak tam yerini gösteriyor.`;if(t*i<=0)return i<0?'Aranan sayı negatif: sıfırın soluna git.':'Aranan sayı pozitif: sıfırın sağına git.';return t*t<n?`Karesi küçük kaldı, sıfırdan biraz daha uzaklaş (${v>t?'sağa':'sola'}).`:`Karesi büyük çıktı, sıfıra biraz daha yaklaş (${v>t?'sağa':'sola'}).`;},
 tik(dt){this.K.tik(dt);}});

D.ders('t1h8',{
 ozet:'Aralık, iki sayı arasındaki bütün gerçek sayılardır. Uçlar dahilse köşeli, değilse yuvarlak parantez yazılır.',
 dikkat:'(2, 5) aralığında 2 ve 5 yoktur, ama 2,0001 ve 4,9999 vardır. ∞ bir sayı olmadığı için yanında hep yuvarlak parantez durur.',
 kur(g){this.a=-2;this.b=3;this.sol=true;this.sag='y';const c=this.c=P.cetvel(g,{a:-6,b:6,u:.76,y:.5});[-3.6,3.6].forEach(x=>P.kutu(g,P.AHSAP,.6,.5,1.3,x,.25,0));this.K=new D.Kayan(9);this.k=P.havuz(g,13);this.bar=P.cubuk(g,P.MAV);this.bar.rotation.z=Math.PI/2;this.ok=D.mesh(new T3.ConeGeometry(.24,.5,20),T.govde(P.MAV),0,0,0,g);this.ok.rotation.z=-Math.PI/2;
  this.u=[0,1].map(()=>{const k=new T3.Group();g.add(k);k.dolu=P.top(k,P.KIR,.27);k.bos=D.mesh(new T3.TorusGeometry(.23,.07,14,32),T.govde(P.KIR),0,0,0,k);k.e=D.etiket('',k,V(0,.6,0),'sayi');return k;});this.gorunum={hedef:V(0,1.9,0),yaw:.1,egim:.2,en:11.8,boy:5.2,serbest:[.9,.4]};},
 kontrol(){return[{t:'adim',ad:'Sol uç a',al:()=>this.a,min:()=>-6,max:()=>this.sag==='s'?5:this.b-1,ver:v=>this.a=v},{t:'adim',ad:'Sağ uç b',al:()=>this.b,min:()=>this.sag==='s'?99:this.a+1,max:()=>this.sag==='s'?-99:6,ver:v=>this.b=v,yaz:v=>this.sag==='s'?'∞':say(v)},
  {t:'sec',ad:'a',al:()=>this.sol,ver:v=>this.sol=v,sec:[[true,'dahil'],[false,'değil']]},{t:'sec',ad:'b',al:()=>this.sag,ver:v=>{this.sag=v;if(this.b<=this.a)this.b=this.a+1;},sec:[['d','dahil'],['y','değil'],['s','∞']]}];},
 ciz(){const {a,b,sol,sag,c,K}=this,son=sag==='s',y=c.ust+1.25,s=c.X(a),e=son?c.X(6)+.5:c.X(b);K.git(this.bar,V((s+e)/2,y,0),V(.1,e-s,.1),[0,0,Math.PI/2]);this.ok.visible=son;this.ok.position.set(e+.15,y,0);
  [[a,sol],[b,sag==='d']].forEach(([v,d],i)=>{const k=this.u[i];K.git(k,V(c.X(v),y,0));k.dolu.visible=d;k.bos.visible=!d;k.e.yaz(say(v));});this.u[1].visible=!son;
  const ic=[];for(let v=-6;v<=6;v++){const i=(v>a||sol&&v===a)&&(son||v<b||sag==='d'&&v===b);if(i)ic.push(v);i?this.k.git(v+6,V(c.X(v),c.ust+.26,.05),V(.5,.5,.5),0,R.s,ic.length*.03,.4,.4):this.k.sakla(v+6);}this.ic=ic;
  return `<b>${sol?'[':'('}${say(a)}, ${son?'∞)':say(b)+(sag==='d'?']':')')}</b><br>${son?`x ${sol?'≥':'&gt;'} ${say(a)}`:`${say(a)} ${sol?'≤':'&lt;'} x ${sag==='d'?'≤':'&lt;'} ${say(b)}`}`;},
 not(){return this.sag==='s'?'Aralık sağa doğru hiç bitmiyor: içinde sonsuz tam sayı var.':this.ic.length?`Aralıktaki tam sayılar: ${this.ic.map(say).join(', ')} (${this.ic.length} tane). Aralarındaki bütün kesirli ve irrasyonel sayılar da aralıkta.`:'Bu aralıkta tam sayı yok, ama sonsuz tane gerçek sayı var.';},
 tik(dt){this.K.tik(dt);this.k.guncelle(dt);}});
})();
