/* 3. ada · Geometrik Şekiller: 8 ders */
(function(){
'use strict';
const D=DD,T3=THREE,T=D.T,V=D.V,P=D.P,say=D.say,kok=D.kok,PI=Math.PI;
const R={k:D.renk(P.KIR),m:D.renk(P.MAV),s:D.renk(P.SARI),y:D.renk(P.YES)};
const m_=(h,d)=>`m(${h}) = ${d}°`;
const kaide=(g,w=8.4)=>P.kutu(g,P.AHSAP,w,.34,1.5,0,.17,0);
const aciK=o=>[{t:'kaydir',ad:'A açısı',al:()=>o.A,min:()=>20,max:()=>140,adim:5,ver:v=>{o.A=v;o.B=Math.min(o.B,160-v);},yaz:v=>v+'°'},{t:'kaydir',ad:'B açısı',al:()=>o.B,min:()=>20,max:()=>160-o.A,adim:5,ver:v=>o.B=v,yaz:v=>v+'°'}];

D.ders('t3h1',{
 ozet:'Açıları değiştir, sonra üç köşeyi yan yana diz. Ne seçersen seç, üçü birlikte düz bir çizgi olur: 180°.',
 dikkat:'Üçgenin iç açıları toplamı 360° değil 180°’dir; 360° dörtgenin toplamıdır. Bir üçgende iki geniş açı olamaz.',
 kur(g){this.A=60;this.B=70;this.diz=false;this.u=new P.Ucgen(g,{kose:[P.KIR,P.MAV,P.SARI],kenar:[P.KOYU,P.KOYU,P.KOYU]});this.u.g.position.y=2.3;kaide(g);this.w=[P.KIR,P.MAV,P.SARI].map(r=>D.mesh(new T3.BufferGeometry(),T.govde(r),0,0,0,g));this.K=new D.Kayan(5);this.e=D.etiket('180°',g,V(0,1.95,.9),'sayi');this.gorunum={hedef:V(0,3.3,0),yaw:.16,egim:.12,en:9.4,boy:8,serbest:[1,.4]};},
 kontrol(){return[...aciK(this),{t:'dugme',dugmeler:[{ad:()=>this.diz?'Köşeleri geri koy':'Köşeleri yan yana diz',ana:1,yap:()=>this.diz=!this.diz}]}];},
 ciz(){const {A,B,u}=this,C=180-A-B,n=P.sigdir(P.ucAci(A,B),7.6,4,0,0);u.ciz(n,{koseAd:[A+'°',B+'°',C+'°'],kalin:.07});const a=[A,B,C].map(x=>x*PI/180),r=Math.min(.75,Math.min(...[[0,1],[1,2],[0,2]].map(([i,j])=>Math.hypot(n[i][0]-n[j][0],n[i][1]-n[j][1])))*.42),bas=[0,PI-a[1],PI+a[0]],son=[0,a[0]+a[2],a[0]];
  this.w.forEach((m,i)=>{m.geometry.dispose();m.geometry=P.dilim(1,a[i],.2);const d=this.diz;this.K.git(m,d?V(0,.36,.5):V(n[i][0],n[i][1]+2.3,.34),d?V(1.35,1.35,1):V(r,r,1),[0,0,d?son[i]:bas[i]],d?i*.25:0);});this.e.acik=this.diz;const t=C>90||A>90||B>90?'geniş açılı':C===90||A===90||B===90?'dik açılı':'dar açılı';return `${A}° + ${B}° + ${C}° = <b>180°</b><br>${t} üçgen`;},
 not(){const s=[this.A,this.B,180-this.A-this.B],e=new Set(s).size;return e===1?'Üç açı da 60°: eşkenar üçgen.':e===2?'İki açı eşit: ikizkenar üçgen.':`Üçüncü açı: 180° − (${this.A}° + ${this.B}°) = ${s[2]}°.`;},
 tik(dt){this.K.tik(dt);}});

D.ders('t3h2',{
 ozet:'Her açı ile karşısındaki kenar aynı renkte. Aşağıda kenarlar yan yana ölçülüyor: açı büyüdükçe karşısındaki kenar uzar.',
 dikkat:'Açının yanındaki kenarlara değil, karşısındaki kenara bak. A’nın karşısı |BC|, B’nin karşısı |AC|, C’nin karşısı |AB|’dir.',
 kur(g){this.A=80;this.B=60;this.u=new P.Ucgen(g);this.u.g.position.y=2.55;kaide(g);this.c=[P.KIR,P.MAV,P.SARI].map(r=>{const m=D.mesh(P.AZ,T.govde(r),0,0,.2,g);m.e=D.etiket('',g,V(),'kucuk');return m;});this.K=new D.Kayan(7);this.gorunum={hedef:V(0,3.5,0),yaw:.14,egim:.1,en:9.6,boy:8.2,serbest:[1,.4]};},
 kontrol(){return aciK(this);},
 ciz(){const {A,B,u}=this,C=180-A-B,n=P.sigdir(P.ucAci(A,B),7.2,3.9);u.ciz(n,{koseAd:[`A ${A}°`,`B ${B}°`,`C ${C}°`],kalin:.11,ayir:.5});const U=(i,j)=>Math.hypot(n[i][0]-n[j][0],n[i][1]-n[j][1]),l=[U(1,2),U(0,2),U(0,1)],ad=['|BC|','|AC|','|AB|'],a=[A,B,C],hrf='ABC',s=[0,1,2].sort((x,y)=>a[y]-a[x]);
  s.forEach((i,q)=>{const m=this.c[i];this.K.git(m,V(-3.6+l[i]/2,1.75-q*.5,.2),V(l[i],.38,.38));m.e.yaz(ad[i]).koy(-3.6+l[i]/2,1.75-q*.5,.5);});const is=(x,y)=>a[x]===a[y]?'=':'&gt;';this.s=s;this.a=a;return `m(${hrf[s[0]]}) ${is(s[0],s[1])} m(${hrf[s[1]]}) ${is(s[1],s[2])} m(${hrf[s[2]]})<br><b>${ad[s[0]]} ${is(s[0],s[1])} ${ad[s[1]]} ${is(s[1],s[2])} ${ad[s[2]]}</b>`;},
 not(){const [x,y,z]=this.s,a=this.a;return a[x]===a[z]?'Açılar eşit, kenarlar da eşit: eşkenar üçgen.':a[x]===a[y]||a[y]===a[z]?'Eşit açıların karşısındaki kenarlar da eşit: ikizkenar üçgen.':'Açıların sırası ile karşı kenarların sırası aynı.';},
 tik(dt){this.K.tik(dt);}});

const ucAdim=(o,mn,mx)=>['a','b','c'].map(k=>({t:'adim',ad:`${k} kenarı (cm)`,al:()=>o[k],min:()=>mn,max:()=>mx,ver:v=>o[k]=v}));
D.ders('t3h3',{
 ozet:'En uzun çubuk altta duruyor, diğer ikisi uçlarından ona bağlı. Buluşabilirlerse üçgen kurulur.',
 dikkat:'Toplam eşit çıkarsa üçgen olmaz: 3, 4 ve 7 cm’lik çubuklar düz bir çizgi gibi yatar. Toplam en uzundan büyük olmalı.',
 kur(g){this.a=3;this.b=4;this.c=6;kaide(g,8.8);this.m=['a','b','c'].map((k,i)=>{const h=new T3.Group();g.add(h);const r=[P.KIR,P.MAV,P.SARI][i],c=D.mesh(new T3.CylinderGeometry(.13,.13,1,16),T.govde(r),.5,0,0,h);c.rotation.z=PI/2;h.c=c;h.u=[P.top(h,r,.2),P.top(h,r,.2)];h.e=D.etiket('',h,V(),'sayi');return h;});this.yay=[0,1].map(i=>{const m=new T3.Mesh(new T3.BufferGeometry(),new T3.MeshBasicMaterial({color:D.renk([P.KIR,P.MAV][i]),transparent:true,opacity:.55}));g.add(m);return m;});this.bos=P.cubuk(g,'#b53a22');this.K=new D.Kayan(5);this.gorunum={hedef:V(0,2.7,0),yaw:.16,egim:.12,en:10,boy:6.8,serbest:[1,.4]};},
 kontrol(){return ucAdim(this,1,10);},
 ciz(){const L=['a','b','c'].map((k,i)=>({k,i,v:this[k]})).sort((x,y)=>x.v-y.v||x.i-y.i),[p,q,z]=L,t=p.v+q.v,ol=t>z.v,u=7.6/Math.max(z.v,6),y=.55,x0=-z.v*u/2,x1=-x0;let ap=0,aq=0;if(ol){const f=v=>Math.acos(Math.max(-1,Math.min(1,v)));aq=f((q.v*q.v+z.v*z.v-p.v*p.v)/(2*q.v*z.v));ap=f((p.v*p.v+z.v*z.v-q.v*q.v)/(2*p.v*z.v));}
  const kur=(o,x,ro,z)=>{const h=this.m[o.i],l=o.v*u;this.K.git(h,V(x,z.y,z.z),1,[0,0,ro]);h.c.scale.y=l;h.c.position.x=l/2;h.u[1].position.x=l;h.e.yaz(`${o.k} = ${o.v}`).koy(l/2,ro>1.6?-.5:.5,.1);};kur(z,x0,0,{y,z:0});this.m[z.i].e.p.y=-.02;this.m[z.i].e.p.z=.4;kur(q,x0,aq,{y:ol?y:y+.42,z:.02});kur(p,x1,PI-ap,{y:ol?y:y+.42,z:.02});
  this.yay.forEach((m,i)=>{const o=i?q:p,r=o.v*u;m.geometry.dispose();m.geometry=new T3.TorusGeometry(r,.025,6,60,PI);m.position.set(i?x0:x1,y,-.1);m.material.color.copy([R.k,R.m,R.s][o.i]);});this.bos.visible=t<z.v;if(t<z.v)D.kiris(this.bos,V(x0+q.v*u+.2,y+.42,0),V(x1-p.v*u-.2,y+.42,0),.05);
  this.L=[p,q,z];return `${p.v} + ${q.v} = ${t} ${ol?'&gt;':t===z.v?'=':'&lt;'} ${z.v}<br><b>${ol?'Üçgen kurulur':'Üçgen kurulmaz'}</b>`;},
 not(){const [p,q,z]=this.L,t=p.v+q.v;return t>z.v?`${p.v} ve ${q.v} cm’lik iki kenara üçüncü olarak ${q.v-p.v} ile ${t} arasında (uçlar hariç) bir uzunluk uyar.`:t===z.v?'Uçlar tam değiyor ama çubuklar dümdüz yatıyor.':`İki kısa çubuk arasında ${z.v-t} cm boşluk kalıyor.`;},
 tik(dt){this.K.tik(dt);}});

const KOS={KKK:{ad:'Üç kenar',k:[1,1,1],w:[0,0,0],s:1},KAK:{ad:'İki kenar ve aralarındaki açı',k:[0,1,1],w:[1,0,0],s:1},AKA:{ad:'İki açı ve aralarındaki kenar',k:[0,0,1],w:[1,1,0],s:1},AAA:{ad:'Üç açı',k:[0,0,0],w:[1,1,1],s:1.4}};
D.ders('t3h4',{
 ozet:'Renkli parçalar iki üçgende de eşit olan elemanlar. Koşulu seç, sonra üçgenleri üst üste koyup oturuyor mu bak.',
 dikkat:'Üç açının eşit olması eşlik için yetmez. KAK’ta açı mutlaka verilen iki kenarın arasında olmalıdır.',
 kur(g){this.k='KKK';this.ust=false;kaide(g,10);this.u=[new P.Ucgen(g,{govde:'#bfe0f5'}),new P.Ucgen(g,{govde:'#ffd9b8'})];this.K=new D.Kayan(4.5);this.gorunum={hedef:V(0,2.3,0),yaw:.12,egim:.14,en:11.4,boy:6,serbest:[1,.4]};},
 kontrol(){return[{t:'sec',genis:1,ad:'Eşit olan elemanlar',al:()=>this.k,ver:v=>{this.k=v;this.ust=false;},sec:Object.keys(KOS).map(k=>[k,k])},{t:'dugme',dugmeler:[{ad:()=>this.ust?'Üçgenleri ayır':'Üst üste koy',ana:1,yap:()=>this.ust=!this.ust}]}];},
 ciz(){const S=KOS[this.k],s=.53,n=P.ucKenar(5,6,7).map(p=>[(p[0]-3.5)*s,p[1]*s]),o=n.map(p=>[p[0]*S.s,p[1]*S.s]),ko=['A','B','C'],kd=['D','E','F'],x=S.s>1?2.35:2.6,x0=S.s>1?-3.1:-2.6;this.u[0].ciz(n,{koseAd:ko,kalin:.1,kenarAd:S.k.map((v,i)=>v?`${[5,6,7][i]}`:'')});this.u[1].ciz(o,{koseAd:this.ust&&S.s===1?['','','']:kd,kalin:.1,kenarAd:this.ust?['','','']:S.k.map((v,i)=>v?`${[5,6,7][i]}`:'')});
  this.u.forEach(u=>{u.goster([1,1,1],S.w);u.k.forEach((m,i)=>{m.material=T.govde(S.k[i]?[P.KIR,P.MAV,P.SARI][i]:'#8d99ad');if(!S.k[i]){m.scale.x=m.scale.z=.045;}});});this.K.git(this.u[0].g,V(this.ust?0:x0,.5,0));this.K.git(this.u[1].g,V(this.ust?0:x,.5,this.ust?(S.s>1?-.42:.42):0));return `${this.k}: ${S.ad.toLowerCase()}<br><b>${S.s===1?'ABC ≅ DEF, üçgenler eş':'Eş olmak zorunda değil'}</b>`;},
 not(){return this.k==='AAA'?(this.ust?'Açılar aynı ama turuncu üçgen taşıyor: bunlar benzer, eş değil.':'Aynı açılarla farklı büyüklükte üçgenler çizilebilir. Üst üste koyup dene.'):this.ust?'Turuncu üçgen mavinin üstüne tam oturdu.':'Bu üç bilgi üçgeni tek biçimde belirler. Üst üste koyup dene.';},
 tik(dt){this.K.tik(dt);}});

D.ders('t3h5',{
 ozet:'Lamba küçük üçgenin gölgesini büyütüyor. Açılar hiç değişmiyor, bütün kenarlar aynı sayıyla çarpılıyor.',
 dikkat:'Benzer üçgenlerde kenarların farkı değil, oranı sabittir: 6 → 9 ise 8 → 11 değil, 8 · 1,5 = 12 olur.',
 kur(g){this.k=2;this.K=new D.Kayan(7);const L=this.L=V(-4.3,2.75,0);this.g1=new T3.Group();this.g2=new T3.Group();[this.g1,this.g2].forEach(k=>{k.rotation.y=PI/2;g.add(k);});this.u=[new P.Ucgen(this.g1,{derin:.12}),new P.Ucgen(this.g2,{derin:.12,govde:'#c9bfe8'})];this.is=[0,1,2].map(()=>{const m=P.cubuk(g,P.SARI);m.material=new T3.MeshBasicMaterial({color:D.renk('#ffd84d'),transparent:true,opacity:.75});m.castShadow=false;return m;});
  D.mesh(new T3.CylinderGeometry(.06,.3,2.5,12),T.govde(P.KOYU),L.x,1.25,0,g);const a=D.mesh(new T3.SphereGeometry(.24,20,14),new T3.MeshBasicMaterial({color:D.renk('#ffe88a')}),L.x,L.y,0,g);a.castShadow=false;const h=D.mesh(new T3.ConeGeometry(.42,.5,20,1,true),new T3.MeshStandardMaterial({color:D.renk(P.KIR),side:T3.DoubleSide,roughness:.6}),L.x-.16,L.y,0,g);h.rotation.z=-PI/2+PI;this.gorunum={hedef:V(-.9,2.5,0),yaw:.8,egim:.16,en:9.4,boy:6.6,serbest:[.5,.45]};},
 kontrol(){return[{t:'kaydir',ad:'Benzerlik oranı k',al:()=>this.k,min:()=>1,max:()=>2.5,adim:.25,ver:v=>this.k=v}];},
 ciz(){const k=this.k,s=.25,n0=P.ucKenar(8,7,6),mx=(Math.min(...n0.map(p=>p[0]))+Math.max(...n0.map(p=>p[0])))/2,my=n0[2][1]/2,n=n0.map(p=>[(p[0]-mx)*s,(p[1]-my)*s]),d=2.6;this.u[0].ke.forEach(e=>e.d.className='etiket kucuk');this.u[0].ciz(n,{koseAd:['','',''],kalin:.05,r:.5,kenarAd:['8','7','6']});this.u[1].ciz(n.map(p=>p.map(q=>q*k)),{koseAd:['','',''],kalin:.05,r:.5*k,kenarAd:k===1?['','','']:[8,7,6].map(x=>say(x*k))});{const [A,,C]=n,e=this.u[1].ke[1].p;e.x=(A[0]+(C[0]-A[0])*.8)*k-.35;e.y=(A[1]+(C[1]-A[1])*.8)*k+.35;}this.K.git(this.g1,V(this.L.x+d,this.L.y,0));this.K.git(this.g2,V(this.L.x+d*k+(k===1?.12:0),this.L.y,0));this.n=n;this.d=d;
  return `k = <b>${say(k)}</b><br>6 → ${say(6*k)}, 7 → ${say(7*k)}, 8 → ${say(8*k)}`;},
 not(){const k=this.k;return k===1?'Oran 1: üçgenler hem benzer hem eş.':`${say(6*k)} ÷ 6 = ${say(7*k)} ÷ 7 = ${say(8*k)} ÷ 8 = ${say(k)}. Çevre de ${say(k)} katına çıkar.`;},
 tik(dt){this.K.tik(dt);const t=this.g2.position.x-this.L.x,o=t/this.d;this.is.forEach((m,i)=>D.kiris(m,this.L,V(this.g2.position.x,this.L.y+this.n[i][1]*o,-this.n[i][0]*o),.018));}});

D.ders('t3h6',{
 ozet:'Dik kenarların üstündeki karelerde kaç küp varsa, hipotenüsün karesinde de tam o kadar küp vardır.',
 dikkat:'Hipotenüs dik kenarların toplamı değildir; toplanan şey kareleridir. Bağıntı yalnız dik üçgende geçerlidir.',
 kur(g){this.u3=[3,4,5];this.tasi=false;this.k=P.havuz(g,169);this.sek=new T3.Group();g.add(this.sek);this.et=[0,1,2].map(()=>D.etiket('',g,V(),'sayi'));this.gorunum={hedef:V(0,.4,0),yaw:.3,egim:.92,en:10.8,boy:9.4,serbest:[9,.55]};},
 kontrol(){return[{t:'sec',genis:1,ad:'Kenarlar',sec:[['3,4,5','3, 4, 5'],['6,8,10','6, 8, 10'],['5,12,13','5, 12, 13']],al:()=>this.u3.join(),ver:v=>{this.u3=v.split(',').map(Number);this.tasi=false;}},{t:'dugme',dugmeler:[{ad:()=>this.tasi?'Küpleri geri al':'Küpleri taşı',ana:1,yap:()=>this.tasi=!this.tasi}]}];},
 ciz(){const [a,b,c]=this.u3,u=8.6/Math.max(a+2*b,2*a+b),cx=a/2,cz=b/2,X=x=>(x-cx)*u,Z=z=>(z-cz)*u,ac=Math.atan2(b,a),g=this.sek,h=.16;g.children.slice().forEach(m=>{g.remove(m);m.geometry.dispose();});
  const tepsi=(w,x,z,yaw,r)=>{const m=D.mesh(D.yuvarlakKup(.02,3),T.govde(r),X(x),h/2+.02,Z(z),g);m.scale.set(w*u+.12,h,w*u+.12);m.rotation.y=yaw;};tepsi(a,a/2,-a/2,0,T.tepsi[0]);tepsi(b,-b/2,b/2,0,T.tepsi[1]);const nx=b/c,nz=a/c,mx=a/2+nx*c/2,mz=b/2+nz*c/2;tepsi(c,mx,mz,ac,T.tepsi[2]);
  const s=new T3.Shape();s.moveTo(X(0),-Z(0));s.lineTo(X(a),-Z(0));s.lineTo(X(0),-Z(b));const e=D.mesh(new T3.ExtrudeGeometry(s,{depth:.42,bevelEnabled:false}),T.govde(P.YES),0,.02,0,g);e.rotation.x=-PI/2;const q=u*.92,S=V(q,q,q),y=h+.02+q/2;let i=0;const hd=j=>{const p=j%c,r=Math.floor(j/c),d=(p+.5)/c;return V(X(a-a*d+nx*(r+.5)),y,Z(b*d+nz*(r+.5)));};
  const at=(p,r)=>{const j=i++;this.tasi?this.k.git(j,hd(j),S,ac,r,j*(1.4/(c*c)),1.6+Math.min(1.6,j*.02),.8):this.k.git(j,p,S,0,r,j*(.5/(c*c)),.6,.55);};for(let z=0;z<a;z++)for(let x=0;x<a;x++)at(V(X(x+.5),y,Z(-a+z+.5)),R.k);for(let z=0;z<b;z++)for(let x=0;x<b;x++)at(V(X(-b+x+.5),y,Z(z+.5)),R.m);for(;i<169;i++)this.k.sakla(i);
  const L=(k,x,z,t)=>this.et[k].yaz(t).koy(X(x),y+q/2+.55,Z(z));L(0,a/2,-a/2,`${a}² = ${a*a}`);L(1,-b/2,b/2,`${b}² = ${b*b}`);L(2,mx,mz,this.tasi?`${c}² = ${c*c}`:`${c}² = ?`);return `${a}² + ${b}² = ${a*a} + ${b*b} = <b>${c*c}</b>${this.tasi?`<br>${c*c} = ${c}², hipotenüs <b>${c}</b>`:''}`;},
 not(){return this.tasi?'Küpler hiç artmadan ve eksilmeden büyük kareyi doldurdu.':'Sence bu küpler büyük kareyi tam doldurur mu? Taşı ve gör.';},
 tik(dt){this.k.guncelle(dt);}});

D.ders('t3h7',{
 ozet:'En uzun kenarın karesini, diğer iki kenarın kareleri toplamıyla tart. Terazi üçgenin türünü söyler.',
 dikkat:'Uzun kenarın uzun olması tek başına bir şey söylemez; kareleri karşılaştır. 6, 8, 9: 81 &lt; 100, yani dar açılıdır.',
 kur(g){this.a=6;this.b=8;this.c=9;this.u=new P.Ucgen(g,{kenar:['#8d99ad','#8d99ad',P.KIR],kose:[P.KREM,P.KREM,P.SARI]});this.u.g.position.set(-2.8,.5,0);P.kutu(g,P.AHSAP,4.2,.34,1.4,-2.8,.17,0);const t=this.t=new T3.Group();t.position.set(2.6,0,0);g.add(t);P.kutu(t,P.AHSAP,1.7,.3,1.2,0,.15,0);D.mesh(new T3.CylinderGeometry(.1,.16,3.6,14),T.govde(P.KOYU),0,2,0,t);P.top(t,P.SARI,.24).position.y=3.85;this.kol=new T3.Group();this.kol.position.y=3.75;t.add(this.kol);P.kutu(this.kol,P.KOYU,3.7,.18,.22);
  this.kf=[-1,1].map(s=>{const k=new T3.Group();t.add(k);D.mesh(new T3.CylinderGeometry(.78,.6,.14,28),T.govde('#d9a566'),0,-1.7,0,k);[-.6,.6].forEach(x=>D.kiris(D.mesh(new T3.CylinderGeometry(1,1,1,6),T.govde('#5b6b85'),0,0,0,k),V(0,0,0),V(x,-1.65,0),.022));k.y=P.kutu(k,s<0?P.MAV:P.KIR,1,1,1);k.e=D.etiket('',k,V(0,-2.15,.4),'sayi');k.s=s;return k;});this.ac=0;this.hd=0;this.K=new D.Kayan(7);this.yok=D.etiket('Üçgen kurulmaz',g,V(-2.8,2,0),'sayi');this.gorunum={hedef:V(0,2.3,0),yaw:.12,egim:.14,en:10.8,boy:6.2,serbest:[1,.4]};},
 kontrol(){return ucAdim(this,2,13);},
 ciz(){const [p,q,c]=[this.a,this.b,this.c].sort((x,y)=>x-y),t=p*p+q*q,k=c*c,ol=p+q>c;this.v=[p,q,c,t,k];this.u.g.visible=ol;this.yok.acik=!ol;if(ol){const n=P.sigdir(P.ucKenar(p,q,c),3.6,3.4);this.u.ciz(n,{koseAd:['','',''],kenarAd:[p,q,c].map(String),kalin:.09,r:.85});}
  const f=k-t;this.hd=f?-Math.sign(f)*Math.min(.3,.07+Math.abs(f)/Math.max(t,k)*.45):0;const bo=v=>.42+Math.cbrt(v/338)*.75;[t,k].forEach((v,i)=>{const s=bo(v);this.kf[i].y.scale.setScalar(s);this.kf[i].y.position.y=-1.63+s/2;this.kf[i].e.yaz(i?`${c}² = ${k}`:`${p}² + ${q}² = ${t}`);});
  if(!ol)return `${p} + ${q} ${p+q===c?'=':'&lt;'} ${c}<br><b>Üçgen kurulmaz</b>`;return `${k} ${f<0?'&lt;':f>0?'&gt;':'='} ${t}<br><b>${f<0?'Dar açılı':f>0?'Geniş açılı':'Dik açılı'} üçgen</b>`;},
 not(){const [p,q,c,t,k]=this.v;return p+q<=c?'Önce üçgen eşitsizliği sağlanmalı; tür sorusu ondan sonra gelir.':k===t?`c² = a² + b²: ${c} cm’lik kenarın karşısındaki açı tam 90°.`:`${c} cm’lik kenarın karşısındaki açı (sarı) ${k<t?'90°’den küçük':'90°’den büyük'}.`;},
 tik(dt){this.ac+=(this.hd-this.ac)*(D.AZ?1:1-Math.exp(-dt*3.5));this.kol.rotation.z=this.ac;this.kf.forEach(k=>k.position.set(k.s*Math.cos(this.ac)*1.75,3.75+k.s*Math.sin(this.ac)*1.75,0));}});

D.ders('t3h8',{
 ozet:'Duvara dayalı merdiven bir dik üçgen kurar. Merdiven hipotenüstür; ayağını kaydır, ne kadar yükseğe çıktığını bul.',
 dikkat:'Hipotenüs herhangi bir kenar değil, dik açının karşısındaki en uzun kenardır. Burada hipotenüs merdivenin kendisidir.',
 kur(g){this.L=10;this.x=6;const K=(r,...a)=>P.kutu(g,r,...a);this.dx=2.1;const W=this.dx;K('#fff3d9',2.4,5.9,3,W+1.2,2.95,-.1);for(let i=0;i<9;i++)for(let j=0;j<3;j++)if((i+j)%2)K('#f0c9a0',.06,.32,.7,W-.02,.4+i*.62,-1+j*.95);K(P.MAV,.1,1.1,1,W-.03,3.9,.75);K('#dff1fb',.12,.85,.36,W-.06,3.9,.53);K('#dff1fb',.12,.85,.36,W-.06,3.9,.97);const c=D.mesh(new T3.CylinderGeometry(.02,2.5,1.5,4),T.govde(P.KIR),W+1.2,6.6,-.1,g);c.rotation.y=PI/4;
  this.m=new T3.Group();g.add(this.m);this.s=[-.38,.38].map(z=>P.kutu(this.m,'#b87d45',1,.14,.12,0,0,z));this.b=[...Array(11)].map(()=>P.kutu(this.m,'#d9a566',.09,.09,.76));this.yat=P.cubuk(g,P.SARI);this.dik=P.cubuk(g,P.MAV);this.ko=P.kutu(g,P.KOYU,.34,.34,.06,W-.24,.24,.85);this.e=[0,1,2].map(()=>D.etiket('',g,V(),'sayi'));this.K=new D.Kayan(6);this.gorunum={hedef:V(.5,3.5,0),yaw:-.14,egim:.14,en:10,boy:8.6,serbest:[.7,.4]};},
 kontrol(){return[{t:'sec',ad:'Merdiven (m)',al:()=>this.L,ver:v=>{this.L=v;this.x=Math.min(this.x,v-1);},sec:[5,10,13].map(x=>[x,x])},{t:'kaydir',ad:'Ayağın duvara uzaklığı',al:()=>this.x,min:()=>1,max:()=>this.L-1,ver:v=>this.x=v,yaz:v=>v+' m'}];},
 ciz(){const {L,x,dx}=this,h=Math.sqrt(L*L-x*x),u=5.4/L,a=Math.atan2(h,x),l=L*u;this.K.git(this.m,V(dx-x*u,.06,.1),1,[0,0,a]);this.s.forEach(m=>{m.scale.x=l;m.position.x=l/2;});this.b.forEach((m,i)=>m.position.x=l*(i+1)/12);D.kiris(this.yat,V(dx-x*u,.1,.85),V(dx,.1,.85),.07);D.kiris(this.dik,V(dx-.06,.1,.85),V(dx-.06,h*u,.85),.07);
  const tam=Number.isInteger(Math.round(h*1e6)/1e6),k=L*L-x*x;this.t=tam;this.e[0].yaz(`${x} m`).koy(dx-x*u/2,.35,1.3);this.e[1].yaz(`${tam?'':'≈ '}${say(h)} m`).koy(dx+.75,h*u*.62,1.5);this.e[2].yaz(`${L} m`).koy(dx-x*u/2-.55,h*u/2+.45,.2);return `h² = ${L}² − ${x}² = ${L*L} − ${x*x} = ${k}<br>h = ${kok(k)} ${tam?'=':'≈'} <b>${say(h)} m</b>`;},
 not(){return this.t?'Tam çıktı: bu üç uzunluk bir Pisagor üçlüsü.':'Karekök tam çıkmadı, yaklaşık değer yazdık. Ayağı yaklaştırınca merdiven daha yükseğe ulaşır.';},
 tik(dt){this.K.tik(dt);}});
})();
