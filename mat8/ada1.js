/* 1. ada · Sayılar ve Nicelikler: 8 ders */
(function(){
'use strict';
const D=DD,T3=THREE,T=D.T,V=D.V,P=D.P,say=D.say,us=D.us,kes=D.kes,kok=D.kok;
const R={k:D.renk(P.KIR),m:D.renk(P.MAV),s:D.renk(P.SARI),y:D.renk(P.YES),g:D.renk(P.GRI)};

D.ders('t1h1',{
 kur(g){this.p=-3;this.q=4;this.kr=null;this.c=P.cetvel(g,{a:-2,b:2,u:2.15,y:.5,ara:4});this.k=P.havuz(g,16);this.K=new D.Kayan();this.b1=P.bayrak(g,P.KIR,2.6);this.b2=P.bayrak(g,P.MAV,1.2);[-3.6,3.6].forEach(x=>P.kutu(g,P.AHSAP,.6,.5,1.3,x,.25,0));this.gorunum={hedef:V(0,2,0),yaw:.12,egim:.24,en:10.4,boy:4.9,serbest:[.9,.4]};},
 ciz(){const {p,q,c}=this,v=p/q,[r,s]=this.kr||[p,q],w=r/s,u=2.15/q,n=Math.abs(p),i0=Math.sign(p);let i=0;for(;i<n;i++)this.k.git(i,V(c.X((i+.5)/q*i0),c.ust+.24,.22),V(u*.93,.44,.44),0,i%2?R.k:D.renk('#ffb59a'),i*.03,.3,.4);for(;i<16;i++)this.k.sakla(i);
  this.K.git(this.b1,V(c.X(v),c.ust,-.2));this.K.git(this.b2,V(c.X(w),c.ust,-.32));this.b1.e.yaz(kes(p,q));this.b2.e.yaz(kes(r,s));this.b2.visible=!!this.kr;
  return `${kes(p,q)} = ${D.par(p)} ÷ ${q} = <b>${P.ondalik(p,q)}</b>`;},
 tik(dt){this.k.guncelle(dt);this.K.tik(dt);}});

D.ders('t1h2',{
 kur(g){this.a=2;this.n=3;this.k=P.havuz(g,81);this.cizgi=new T3.LineSegments(new T3.BufferGeometry(),new T3.LineBasicMaterial({color:D.renk(P.KOYU)}));g.add(this.cizgi);this.y=D.etiket('',g,V(0,5,0),'sayi');this.gorunum={hedef:V(0,2.5,0),yaw:.62,egim:.36,en:9.5,boy:7.4,serbest:[9,.5]};},
 ciz(){const {n,k}=this,a=Math.abs(this.a),eksi=this.a<0,N=Math.abs(n),e=[0,1,2].map(i=>Math.max(0,Math.ceil((N-i)/3))),b=e.map(x=>a**x),art=!eksi||N%2===0,pal=eksi?(art?[R.m,D.renk('#cabfff')]:[R.k,D.renk('#ffb59a')]):[R.k,R.m,R.s];let i=0,tepe;
  if(n>=0){const [X,Z,Y]=b,u=Math.min(1.45,5/Math.max(X,Z,Y)),es=n?(n-1)%3:-1;this.cizgi.visible=false;
   for(let y=0;y<Y;y++)for(let z=0;z<Z;z++)for(let x=0;x<X;x++){const c=[x,z,y],kop=es<0?0:Math.floor(c[es]/(b[es]/a));k.git(i++,V((x-(X-1)/2)*u,(y+.5)*u,(z-(Z-1)/2)*u),V(u*.95,u*.95,u*.95),0,pal[kop],kop*.13+(x+y+z)*.012,.5,.5);}tepe=Y*u+.75;}
  else{const S=3.4,[X,Z,Y]=b,p=[];k.git(i++,V(-S/2+S/X/2,S/Y/2,S/2-S/Z/2),V(S/X*.97,S/Y*.97,S/Z*.97),0,pal[eksi?0:1],0,.3,.5);
   for(let x=0;x<X;x++)for(let y=0;y<Y;y++)for(let z=0;z<Z;z++){const A=[-S/2+x*S/X,y*S/Y,-S/2+z*S/Z],B=[A[0]+S/X,A[1]+S/Y,A[2]+S/Z];for(let q=0;q<4;q++){const s=q&1,t=q>>1;p.push(A[0],s?B[1]:A[1],t?B[2]:A[2],B[0],s?B[1]:A[1],t?B[2]:A[2],s?B[0]:A[0],A[1],t?B[2]:A[2],s?B[0]:A[0],B[1],t?B[2]:A[2],s?B[0]:A[0],t?B[1]:A[1],A[2],s?B[0]:A[0],t?B[1]:A[1],B[2]);}}
   this.cizgi.geometry.dispose();this.cizgi.geometry=new T3.BufferGeometry();this.cizgi.geometry.setAttribute('position',new T3.Float32BufferAttribute(p,3));this.cizgi.position.y=.02;this.cizgi.visible=true;tepe=S+.7;}
  for(;i<81;i++)k.sakla(i);
  const is=art?'':'−',tb=D.par(this.a),bol=N===1&&eksi?'−'+kes(1,2):kes(art?1:-1,a**N);this.y.koy(0,tepe,0).yaz(n>=0?`${is}${a**n}`:bol);
  return n===1?`${tb}${us(1)} = <b>${say(this.a)}</b>`:n>0?`${tb}${us(n)} = ${Array(n).fill(tb).join(' · ')} = <b>${is}${a**n}</b>`:n===0?`${tb}${us(0)} = <b>1</b>`:`${tb}${us(n)} = <span class="fr"><span class="u">1</span><span class="a">${tb}${us(N)}</span></span> = <b>${bol}</b>`;},
 tik(dt){this.k.guncelle(dt);}});

D.ders('t1h3',{
 kur(g){this.C=new P.CanliKup(g);this.cizgi=P.kutu(g,P.MUR,1,.1,.4,0,2.2,0);this.cizgi.visible=false;[[9.7,.4,1.7,P.MUR,-.04,0],[9.4,.3,1.5,'#fffdf6',.0,.06]].forEach(([w,h,d,r,z,y])=>P.kutu(g,r,w,h,d,0,.15+y,z));this.e1=D.etiket('',g,V(),'sayi');this.e2=D.etiket('',g,V(),'sayi');this.gorunum=this.bakis('c');},
 bakis:k=>({c:{hedef:V(0,1.15,0),yaw:.12,egim:.16,en:10.4,boy:3.5,serbest:[.9,.4]},b:{hedef:V(0,2,0),yaw:.1,egim:.12,en:10.4,boy:4.7,serbest:[.9,.4]},u:{hedef:V(0,2.1,0),yaw:.16,egim:.14,en:10.4,boy:5,serbest:[.9,.4]}})[k],
 sifirla(){this.C.m.forEach(q=>{q.visible=false;q.userData.yol=[];});},
 /* k: c çarpma (yan yana), b bölme (üstte m, altta n), u üssün üssü (n sıra). bas: ilk küpün adı; renk: üst küplerin rengi */
 kup(k,a,m,n,{bas=0,renk}={}){const {C,e1,e2}=this,U=t=>`${a}<sup>${t}</sup>`,l=[];this.cizgi.visible=k==='b';e1.acik=true;e2.acik=n>0;
  if(k==='c'){const u=Math.min(.98,8.8/(m+n)),y=.36+u*.47,x=j=>(j-(m+n-1)/2)*u,ac=n?.32:0;for(let j=0;j<m+n;j++)l.push([`${a}t${j+bas}`,a,V(x(j),y,.1),u*.9,renk?renk(j):j<m?P.TUR:P.MOR]);
   C.diz(l,(q,p,s,i)=>C.duser(q,p,s,i));
   if(n){const son=Math.max(...l.map(([ad])=>C.m.get(ad).userData.yol.reduce((t,w)=>t+(w.b||0)+w.d,0)));l.forEach(([ad,,p],j)=>{const q=C.m.get(ad),Y=q.userData.yol,sure=Y.reduce((t,w)=>t+(w.b||0)+w.d,0),ayri=p.clone();ayri.x+=j<m?-ac:ac;Y.forEach(w=>{if(w.p)w.p=ayri;});if(q.position.y>p.y+1)q.position.x=ayri.x;Y.push({b:son-sure+.18,d:.32,p,e:P.geriYay});});}
   e1.yaz(U(m)).koy(x((m-1)/2)-ac*.5,y+u*.98,0);e2.yaz(U(n)).koy(x(m+(n-1)/2)+ac*.5,y+u*.98,0);}
  if(k==='b'){const u=1,x=j=>(j-(m-1)/2)*u,Y1=3.1,Y2=1.3,e=Math.min(m,n),once=new Set([...C.m].filter(([,q])=>q.visible&&!q.userData.gidiyor).map(([ad])=>ad)),yeniUst=!once.has(`${a}t${bas}`);
   for(let j=0;j<m;j++)l.push([`${a}t${j+bas}`,a,V(x(j),Y1,.1),j<e?.52:.88,j<e?P.SOLUK:renk?renk(j):P.TUR]);for(let j=0;j<n;j++)l.push([`${a}l${j}`,a,V(x(j),Y2,.1),.52,P.SOLUK]);
   C.diz(l,(q,p,s,i)=>C.duser(q,p,s,i));this.cizgi.scale.x=m*u+.5;
   let sira=0;for(let j=0;j<e;j++){const alt=C.m.get(`${a}l${j}`),ust=C.m.get(`${a}t${j+bas}`);if(once.has(`${a}l${j}`))continue;
    const b=(yeniUst?.75:.35)+sira*.42,r=renk?renk(j):P.TUR,pu=V(x(j),Y1,.1),pa=V(x(j),Y2,.1),orta=V(x(j),2.2,.1);sira++;C.boya(ust,r);C.boya(alt,P.MOR);
    alt.position.set(x(j),Y2,3.2);alt.scale.setScalar(.001);
    if(yeniUst){ust.position.set(x(j),Y1+4.2,.1);ust.scale.setScalar(.001);ust.userData.yol=[{b:j*.09,d:.01,s:.88},{d:.62,p:pu,e:P.geriYay},{b:Math.max(0,b+.4-.63-j*.09),d:.22,p:orta}];}else ust.userData.yol=[{d:.2,p:pu,s:.88},{b:b+.2,d:.22,p:orta}];
    ust.userData.yol.push({d:.3,p:pu,s:.52,bas:()=>C.boya(ust,P.SOLUK),e:P.geriYay});
    alt.userData.yol=[{b,d:.35,p:pa,s:.88,e:P.geriYay},{b:.05,d:.22,p:orta,son:()=>C.patla(orta)},{d:.3,p:pa,s:.52,bas:()=>C.boya(alt,P.SOLUK),e:P.geriYay}];}
   e1.yaz(U(m)).koy(x(0)-1.15,Y1,0);e2.yaz(U(n)).koy(x(0)-1.15,Y2,0);}
  if(k==='u'){const u=.92,x=j=>(j-(m-1)/2)*u;for(let r=0;r<n;r++)for(let j=0;j<m;j++)l.push([`${a}r${r}-${j}`,a,V(x(j),.36+(r+.47)*u,.1),u*.9,r%2?P.MOR:P.TUR]);
   C.diz(l,(q,p,s,i)=>{const r=Math.floor(i/m);q.position.set(p.x-7,p.y+1.2,p.z);q.scale.setScalar(.001);q.userData.yol.push({b:r*.22,d:.01,s},{d:.5,p:V(p.x,p.y+1.2,p.z)},{d:.3,p,e:P.sek});});
   e1.yaz(U(m)).koy(x(m-1)+1.15,.36+u/2,0);e2.yaz(`${n} sıra`).koy(0,.36+n*u+.5,0);}},
 tik(dt){this.C.tik(dt);}});

D.ders('t1h4',{
 kur(g){this.n=25;this.k=P.havuz(g,144);this.e=D.etiket('',g,V(),'sayi');this.f=D.etiket('',g,V(),'sayi');this.gorunum={hedef:V(0,.3,.3),yaw:.3,egim:.95,en:9,boy:7.4,serbest:[9,.5]};},
 ciz(){const n=this.n,s=Math.floor(Math.sqrt(n)+1e-9),tam=s*s===n,b=tam?s:s+1,u=Math.min(1,6.2/b),X=i=>(i-(b-1)/2)*u;let i=0;
  for(let z=0;z<s;z++)for(let x=0;x<s;x++)this.k.git(i++,V(X(x),u/2+.02,X(z)),V(u*.94,u*.94,u*.94),0,tam?R.y:R.m,(x+z)*.012,.25,.4);
  for(let j=0;j<n-s*s;j++){const x=j<s?s:2*s-j,z=j<s?j:s;this.k.git(i++,V(X(x),u/2+.02,X(z)),V(u*.94,u*.94,u*.94),0,R.s,.1+j*.02,.5,.45);}for(;i<144;i++)this.k.sakla(i);
  this.e.yaz(`kenar ${s}`).koy(X((s-1)/2),u*.9,X(s-1)+u*.5+(tam?.45:u+.45));this.f.yaz(`${s} · ${s} = ${s*s}`).koy(X((s-1)/2),u+.3,X((s-1)/2));
  return tam?`${kok(n)} = <b>${s}</b><br>${s} · ${s} = ${n}`:`${s} &lt; ${kok(n)} &lt; ${s+1}<br>${s*s} &lt; ${n} &lt; ${(s+1)**2}`;},
 tik(dt){this.k.guncelle(dt);}});

D.ders('t1h5',{
 kur(g){this.n=40;const u=this.u=1,c=this.c=P.cetvel(g,{a:0,b:8,u,y:0,ara:10,kalin:.9});this.K=new D.Kayan(9);const kare=(r,z,d)=>{const m=D.mesh(P.AZ,T.govde(r),0,0,z,g);m.userData.d=d;return m;};this.bu=kare('#e4deff',-.42,.12);this.ku=kare('#c9bfff',.18,.12);this.kr=kare(P.KIR,-.12,.2);this.ku.material=P.cam('#e4deff',.55);this.ku.castShadow=false;this.b=P.top(g,P.KIR,.17);
  this.e=[D.etiket('',g,V(),'kucuk'),D.etiket('',g,V(),'sayi'),D.etiket('',g,V(),'kucuk')];this.yan=true;this.gorunum={hedef:V(0,4.3,0),yaw:.2,egim:.12,en:10,boy:9.8,serbest:[.8,.4]};},
 ciz(){const n=this.n,v=Math.sqrt(n),s=Math.floor(v+1e-9),tam=s*s===n,b=tam?s:s+1,{c,u,K}=this;const koy=(m,k)=>K.git(m,V(c.X(k/2),c.ust+k*u/2,m.position.z),V(Math.max(k*u,.01),Math.max(k*u,.01),m.userData.d));koy(this.kr,v);koy(this.ku,s);koy(this.bu,b);this.ku.visible=this.bu.visible=!tam;K.git(this.b,V(c.X(v),c.ust,.5));
  this.e[0].yaz(`${s}² = ${s*s}`).koy(c.X(s/2),c.ust+s*u*.45,.4).acik=!tam;this.e[1].yaz(tam?`${kok(n)} = ${s}`:`${kok(n)} ≈ ${say(v)}`).koy(c.X(v),c.ust+.5,.75);this.e[2].yaz(`${b}² = ${b*b}`).koy(c.X(b)-.1,c.ust+b*u+.3,-.42).acik=!tam;
  return tam?`${kok(n)} = <b>${s}</b>`:`${s*s} &lt; ${n} &lt; ${b*b}<br>${s} &lt; ${kok(n)} &lt; ${b}<br>${kok(n)} ≈ <b>${say(v)}</b>`;},
 tik(dt){this.K.tik(dt);}});

const SAYI={a:{h:kes(3,4),p:3,q:4},b:{h:kes(1,3),p:1,q:3},c:{h:kes(4,33),p:4,q:33},d:{h:kes(1,7),p:1,q:7},e:{h:kok(9),p:3,q:1},f:{h:kok(2),s:'141421356237309'},g:{h:'π',s:'314159265358979'},h:{h:kok(16),p:4,q:1},i:{h:kok(18),s:'424264068711928'},j:{h:'0,25',p:1,q:4},k:{h:kok(7),s:'264575131106459'}};
D.ders('t1h6',{
 SAYI,
 kur(g){this.s='d';this.K=new D.Kayan(8);this.m=[];this.g=new T3.Group();g.add(this.g);[.25,2.05].forEach(y=>P.kutu(g,P.AHSAP,9.4,.26,1.3,0,y,0));[-4.5,4.5].forEach(x=>P.kutu(g,P.AHSAP,.3,3.6,1.3,x,1.8,0));this.v=P.top(g,P.KOYU,.13);this.v.position.set(-2.92,2.3,.3);this.u=D.etiket('…',g,V(4.05,.9,.5),'sayi');this.gorunum={hedef:V(0,1.9,0),yaw:.14,egim:.14,en:10.4,boy:5.2,serbest:[.8,.4]};},
 ciz(){const S=SAYI[this.s];let tam,b=[],bas=-1,d=0;if(S.s){tam=S.s[0];b=[...S.s.slice(1)];}else{const o=P.basamak(S.p,S.q);tam=o.tam;b=o.b.slice();bas=o.bas;if(bas>=0){d=b.length-bas;while(b.length<14)b.push(b[b.length-d]);}}
  this.dev=[];const yer=j=>j<7?V(-2.45+j*1.02+.02,2.18+.45,0):V(-4+ (j-7)*1.06,.38+.45,0);const koy=(i,t,r,p,g)=>{let q=this.m[i];if(!q){q=P.yaziKup(this.g,t,r,.86);this.m[i]=q;}q.visible=true;q.material=P.yaziMat(t,r);q.scale.setScalar(.86);this.K.git(q,p.clone().add(V(0,.9,0)));this.K.hemen(q);this.K.git(q,p,.86,[0,0,0],g);};
  koy(0,tam,P.KOYU,V(-3.45,2.63,0),0);for(let j=0;j<14;j++){if(j<b.length)koy(j+1,b[j],S.s?P.KIR:bas<0?P.SARI:Math.floor((j-bas)/d)%2?P.MAV:P.YES,yer(j),.04*(j+1));else if(this.m[j+1])this.m[j+1].visible=false;}
  this.v.visible=b.length>0;this.u.acik=b.length>=14;this.b=b;this.bas=bas;this.d=d;const og=S.s?`${tam},${b.slice(0,7).join('')}…`:P.ondalik(S.p,S.q);return `${S.h} = ${og}`;},
 tik(dt,t){this.K.tik(dt);if(this.bas>=0&&!D.AZ)for(let j=0;j<14;j++){const q=this.m[j+1];if(q)q.position.z=Math.max(0,Math.sin(t*2.2-Math.floor(j/this.d)*.9))*.16;}}});

const HED={'2':[1,2],'5':[1,5],'6':[1,6],'-2':[-1,2]};
D.ders('t1h7',{
 kur(g){this.h='5';this.t=1;this.c=P.cetvel(g,{a:-4,b:4,u:1.12,y:.5,ara:10});[-3.6,3.6].forEach(x=>P.kutu(g,P.AHSAP,.6,.5,1.3,x,.25,0));this.K=new D.Kayan(10);this.b=P.bayrak(g,P.KIR,1.5);this.d=P.bayrak(g,P.YES,2.5);this.gorunum={hedef:V(0,2.1,0),yaw:.12,egim:.22,en:10.6,boy:5.8,serbest:[.9,.4]};},
 ad(){const [i,n]=HED[this.h];return(i<0?'−':'')+kok(n);},
 ciz(){const [i,n]=HED[this.h],v=i*Math.sqrt(n),t=this.t,c=this.c;this.bul=Math.abs(Math.round(v*10)/10-t)<.01;this.K.git(this.b,V(c.X(t),c.ust,.1));this.K.git(this.d,V(c.X(v),c.ust,-.3));this.d.visible=this.bul;this.b.e.yaz(say(t));this.d.e.yaz(`${this.ad()} ≈ ${say(v)}`);
  const k=Math.round(t*t*100)/100,is=k<n?'&lt;':k>n?'&gt;':'=';return this.bul?`Buldun! ${this.ad()} ≈ <b>${say(t)}</b>`:`${D.par(t)}² = ${say(k)} ${is} ${n}`;},
 tik(dt){this.K.tik(dt);}});

D.ders('t1h8',{
 kur(g){this.a=-2;this.b=3;this.sol=true;this.sag='y';const c=this.c=P.cetvel(g,{a:-6,b:6,u:.76,y:.5});[-3.6,3.6].forEach(x=>P.kutu(g,P.AHSAP,.6,.5,1.3,x,.25,0));this.K=new D.Kayan(9);this.k=P.havuz(g,13);this.bar=P.cubuk(g,P.MAV);this.bar.rotation.z=Math.PI/2;this.ok=D.mesh(new T3.ConeGeometry(.24,.5,20),T.govde(P.MAV),0,0,0,g);this.ok.rotation.z=-Math.PI/2;
  this.u=[0,1].map(()=>{const k=new T3.Group();g.add(k);k.dolu=P.top(k,P.KIR,.27);k.bos=D.mesh(new T3.TorusGeometry(.23,.07,14,32),T.govde(P.KIR),0,0,0,k);k.e=D.etiket('',k,V(0,.6,0),'sayi');return k;});this.gorunum={hedef:V(0,1.9,0),yaw:.1,egim:.2,en:11.8,boy:5.2,serbest:[.9,.4]};},
 ciz(){const {a,b,sol,sag,c,K}=this,son=sag==='s',y=c.ust+1.25,s=c.X(a),e=son?c.X(6)+.5:c.X(b);K.git(this.bar,V((s+e)/2,y,0),V(.1,e-s,.1),[0,0,Math.PI/2]);this.ok.visible=son;this.ok.position.set(e+.15,y,0);
  [[a,sol],[b,sag==='d']].forEach(([v,d],i)=>{const k=this.u[i];K.git(k,V(c.X(v),y,0));k.dolu.visible=d;k.bos.visible=!d;k.e.yaz(say(v));});this.u[1].visible=!son;
  const ic=[];for(let v=-6;v<=6;v++){const i=(v>a||sol&&v===a)&&(son||v<b||sag==='d'&&v===b);if(i)ic.push(v);i?this.k.git(v+6,V(c.X(v),c.ust+.26,.05),V(.5,.5,.5),0,R.s,ic.length*.03,.4,.4):this.k.sakla(v+6);}this.ic=ic;
  return `<b>${sol?'[':'('}${say(a)}, ${son?'∞)':say(b)+(sag==='d'?']':')')}</b><br>${son?`x ${sol?'≥':'&gt;'} ${say(a)}`:`${say(a)} ${sol?'≤':'&lt;'} x ${sag==='d'?'≤':'&lt;'} ${say(b)}`}`;},
 tik(dt){this.K.tik(dt);this.k.guncelle(dt);}});
})();
