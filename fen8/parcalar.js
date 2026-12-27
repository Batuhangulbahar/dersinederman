/* Derslerin ortak 3B parçaları: sayı cetveli, bayrak, rakam küpü, koordinat tahtası, üçgen */
(function(){
'use strict';
const D=DD,T3=THREE,T=D.T,V=D.V,P=D.P={};
P.KIR='#ff8a5c';P.MAV='#a99bff';P.SARI='#ffc93c';P.YES='#4fd1b5';P.KOYU=P.MUR='#2a1f45';P.AHSAP='#4a3b6b';P.KREM='#fffdf6';P.GRI=P.SOLUK='#e6dccb';
const PI=Math.PI,G=T.govde;
P.DUZ=new T3.BoxGeometry(1,1,1);P.AZ=D.yuvarlakKup(.035,4);
P.kutu=(ana,renk,w,h,d,x=0,y=0,z=0,geo)=>{const b=Math.max(w,h,d),k=Math.min(w,h,d),m=D.mesh(geo||(b/k>3||b>2.6?P.DUZ:T.YK),G(renk),x,y,z,ana);m.scale.set(w,h,d);return m;};
P.havuz=(ana,n)=>new D.Kupler(T.YK,new T3.MeshStandardMaterial({color:0xffffff,roughness:.5}),n,ana);
P.cubuk=(ana,renk)=>D.mesh(new T3.CylinderGeometry(1,1,1,16),G(renk),0,0,0,ana);
P.top=(ana,renk,r=.2)=>D.mesh(new T3.SphereGeometry(r,28,20),G(renk),0,0,0,ana);
P.cam=(renk,o=.4)=>new T3.MeshStandardMaterial({color:D.renk(renk),transparent:true,opacity:o,roughness:.4,depthWrite:false,side:T3.DoubleSide});

/* üstünde yazı olan küp */
const yaziMat={};
P.kontur=new T3.MeshBasicMaterial({color:D.renk(P.MUR),side:T3.BackSide});
P.yaziMat=(t,renk)=>yaziMat[t+renk]||(yaziMat[t+renk]=new T3.MeshStandardMaterial({roughness:.55,map:D.doku(128,128,c=>{c.fillStyle=renk;c.fillRect(0,0,128,128);c.fillStyle=renk===P.MUR?'#fff':P.MUR;c.font=`900 ${String(t).length>1?70:92}px "Segoe UI",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,64,70);})}));
P.yaziKup=(ana,t,renk,boy=.9)=>{const m=D.mesh(T.YK,P.yaziMat(t,renk),0,0,0,ana);m.scale.setScalar(boy);const k=new T3.Mesh(T.YK,P.kontur);k.scale.setScalar(1.075);m.add(k);return m;};

/* canlı rakam küpleri: adım adım derslerin sahnesi. Her küpün adı (anahtar) vardır; aynı adlı küp yok olmaz, yeni yerine gider. */
P.TUR=P.KIR;P.MOR=P.MAV;
const geri=a=>1+2.7*Math.pow(a-1,3)+1.7*Math.pow(a-1,2),yum=a=>a*a*(3-2*a),sek=a=>{const n=7.5625,d=2.75;return a<1/d?n*a*a:a<2/d?n*(a-=1.5/d)*a+.75:a<2.5/d?n*(a-=2.25/d)*a+.9375:n*(a-=2.625/d)*a+.984375;};
P.Toz=class{ // uçuşan küçük küpler
  constructor(ana){this.t=[];this.i=0;const r=[P.KIR,P.MAV,P.SARI,P.YES];for(let i=0;i<36;i++){const m=D.mesh(T.YK,G(r[i%4]),0,0,0,ana);m.castShadow=false;m.visible=false;m.v=V();m.o=0;this.t.push(m);}}
  patla(p,guc=1){if(D.AZ)return;for(let i=0;i<9;i++){const m=this.t[this.i++%36],a=i/9*6.283;m.visible=true;m.position.copy(p);m.o=.6*guc;m.v.set(Math.cos(a)*(1.6+i%3*.7)*guc,(1.6+i%4*.6)*guc,(Math.sin(a)*1.2+.6)*guc);}}
  tik(dt){this.t.forEach(m=>{if(!(m.o>0))return;m.o-=dt;m.v.y-=9*dt;m.position.addScaledVector(m.v,dt);m.rotation.x+=dt*7;m.rotation.z+=dt*5;m.scale.setScalar(Math.max(.001,m.o*.3));if(m.o<=0)m.visible=false;});}
};
P.CanliKup=class{
  constructor(ana){this.g=new T3.Group();ana.add(this.g);this.m=new Map();this.toz=new P.Toz(ana);}
  al(ad,yazi){let q=this.m.get(ad);if(!q){q=P.yaziKup(this.g,yazi,P.TUR,.001);q.visible=false;q.userData={yazi,yol:[]};this.m.set(ad,q);}return q;}
  boya(q,renk){q.material=P.yaziMat(q.userData.yazi,renk);}
  /* istenen: [ad, yazı, yer, boy, renk]; yeni küp için giris(q,yer,boy,sıra) hareketi yazılır */
  diz(istenen,giris){const kal=new Set(istenen.map(x=>x[0]));let y=0;
    this.m.forEach((q,ad)=>{if(!kal.has(ad)&&q.visible){q.userData.gidiyor=true;q.userData.yol=[{d:.2,s:.001,son:()=>{q.visible=false;}}];}});
    istenen.forEach(([ad,yazi,p,s,renk])=>{const q=this.al(ad,yazi),yeni=!q.visible||q.userData.gidiyor;q.userData.gidiyor=false;q.userData.yol=[];this.boya(q,renk);q.visible=true;
      if(yeni)giris(q,p,s,y++);else q.userData.yol.push({d:.35,p,s,e:yum});});}
  duser(q,p,s,i){q.position.set(p.x,p.y+4.2,p.z);q.scale.setScalar(.001);q.userData.yol.push({b:i*.09,d:.01,s},{d:.62,p,e:sek});}
  patla(p){this.toz.patla(p);}
  sevin(){[...this.m.values()].filter(q=>q.visible&&!q.userData.gidiyor).forEach((q,i)=>{const son=[...q.userData.yol].reverse().find(y=>y.p),p=(son?son.p:q.position).clone();q.userData.yol.push({b:.1+i*.07,d:.45,p,yay:.8,e:yum,son:i%3===1?()=>this.patla(p):null});});}
  tik(dt){this.m.forEach(q=>{let k=dt;const Y=q.userData.yol;while(Y.length&&(k>0||D.AZ)){const y=Y[0];if(!D.AZ&&y.b>0){const x=Math.min(y.b,k);y.b-=x;k-=x;if(y.b>0)break;}
      if(!y.p0){y.p0=q.position.clone();y.s0=q.scale.x;y.t=0;if(y.bas)y.bas();}const x=D.AZ?y.d:Math.min(k,y.d-y.t);y.t+=x;k-=x;const bit=y.t>=y.d-1e-6,a=bit?1:(y.e||yum)(y.t/y.d);
      if(y.p){q.position.lerpVectors(y.p0,y.p,a);if(y.yay&&!bit)q.position.y+=Math.sin(Math.PI*y.t/y.d)*y.yay;}if(y.s!==undefined)q.scale.setScalar(y.s0+(y.s-y.s0)*a);if(!bit)break;Y.shift();if(y.son)y.son();}});
    this.toz.tik(dt);}
  gec(q,...y){q.userData.yol.push(...y);}
};
P.geriYay=geri;P.sek=sek;
/* sahnenin durumunu değiştirip yeniden çizer; ilk: her çağrıda önce dönülecek değerler */
P.ayarla=(d,ilk)=>o=>{Object.assign(d,ilk,o);return d.ciz();};

/* ahşap cetvel: üstü y+kalınlık yüksekliğinde sayı doğrusu */
P.cetvel=function(g,{a,b,u,y=0,z=0,ara=1,kalin=.95}){const w=(b-a)*u+1,X=v=>(v-(a+b)/2)*u,pw=2048,ph=Math.round(pw*kalin/w),o=pw/w;
  const dk=D.doku(pw,ph,c=>{c.fillStyle='#fffdf6';c.fillRect(0,0,pw,ph);c.strokeStyle=c.fillStyle=P.MUR;c.textAlign='center';c.textBaseline='middle';const f=Math.min(ph*.46,u*o*.5);c.font=`800 ${f}px "Segoe UI",sans-serif`;
    for(let i=0;i<=(b-a)*ara;i++){const v=a+i/ara,x=(X(v)+w/2)*o,tam=i%ara===0;c.lineWidth=tam?ph*.05:ph*.025;c.beginPath();c.moveTo(x,0);c.lineTo(x,ph*(tam?.3:.17));c.stroke();if(tam)c.fillText(D.say(v),x,ph*.64);}});
  P.kutu(g,P.MUR,w+.14,kalin+.12,.96,0,y+kalin/2,z,P.DUZ);const yan=G(P.MUR),m=D.mesh(new T3.BoxGeometry(w,kalin,1),[yan,yan,G('#ffe0a6'),yan,new T3.MeshStandardMaterial({map:dk,roughness:.8}),yan],0,y+kalin/2,z,g);
  for(let i=0;i<=b-a;i++){const v=a+i;P.kutu(g,P.KOYU,.05,.03,.7,X(v),y+kalin+.005,z);}
  return{X,ust:y+kalin,z,m};};
P.bayrak=function(g,renk,boy=1.5){const k=new T3.Group();g.add(k);D.mesh(new T3.CylinderGeometry(.045,.06,boy,10),G(P.MUR),0,boy/2,0,k);const f=D.mesh(new T3.ConeGeometry(.26,.62,3),G(renk),.3,boy-.24,0,k);f.rotation.z=-PI/2;const s=P.top(k,renk,.1);s.position.y=boy;k.e=D.etiket('',k,V(0,boy+.42,0),'sayi');return k;};

/* koordinat tahtası; P(x,y,z) tahtadaki yeri verir */
P.tahta=function(g,{x=[-5,5],y=[-5,5],ux=.62,uy=.62,xs=1,ys=1,pay=.4}={}){
  const t=T.tahta,w=(x[1]-x[0])*ux+2*pay*.62,h=(y[1]-y[0])*uy+2*pay*.62,o=1280/w,W=1280,H=Math.round(h*o),cx=(x[0]+x[1])/2,cy=(y[0]+y[1])/2,X=v=>((v-cx)*ux+w/2)*o,Y=v=>H-((v-cy)*uy+h/2)*o;
  const dk=D.doku(W,H,c=>{c.fillStyle=t.zemin;c.fillRect(0,0,W,H);const cz=(eks,x1,y1,x2,y2)=>{c.strokeStyle=eks?t.eksen:t.cizgi;c.lineWidth=eks?9:3;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();};
    const tur=f=>{for(let v=x[0];v<=x[1]+1e-9;v+=xs)if((v===0)===f)cz(f,X(v),0,X(v),H);for(let v=y[0];v<=y[1]+1e-9;v+=ys)if((v===0)===f)cz(f,0,Y(v),W,Y(v));};tur(false);tur(true);
    c.fillStyle=t.yazi;c.font=`800 ${x[0]===0?50:54}px ${t.font}`;c.textBaseline='middle';c.textAlign='center';for(let v=x[0];v<=x[1];v+=xs)if(v)c.fillText(D.say(v),X(v),Y(0)+(y[0]===0?34:40));c.textAlign=x[0]===0?'left':'right';for(let v=y[0];v<=y[1];v+=ys)if(v)c.fillText(D.say(v),X(0)+(x[0]===0?14:-16),Y(v)-(x[0]===0?26:0));});
  const kok=new T3.Group();kok.position.y=h/2+.38;g.add(kok);const yan=G(t.kenar),on=new T3.MeshStandardMaterial({map:dk,roughness:.85,emissive:D.renk('#ffffff'),emissiveMap:dk,emissiveIntensity:t.isilti});
  D.mesh(new T3.BoxGeometry(w,h,.3),[yan,yan,yan,yan,on,yan],0,0,-.15,kok);D.mesh(new T3.BoxGeometry(w+.35,h+.35,.22),yan,0,0,-.24,kok);[-1,1].forEach(s=>D.mesh(new T3.BoxGeometry(.5,.36,1.5),yan,s*w*.36,-h/2-.22,-.1,kok));
  const nokta=(a,b,z=.3)=>V((a-cx)*ux,(b-cy)*uy,z);
  const uc=(m,n)=>{let l=x[0],r=x[1];if(m){const p=(y[1]-n)/m,q=(y[0]-n)/m;l=Math.max(l,Math.min(p,q));r=Math.min(r,Math.max(p,q));}else if(n>y[1]||n<y[0])return null;return l<r?[l,r]:null;};
  return{kok,P:nokta,w,h,ux,uy,dogru(cub,m,n,z=.3,kalin=.1){const s=uc(m,n);if(!s){cub.visible=false;return;}D.kiris(cub,nokta(s[0],m*s[0]+n,z),nokta(s[1],m*s[1]+n,z),kalin);}};};
P.gorTahta=t=>({hedef:V(0,t.kok.position.y+.15,0),yaw:.2,egim:.13,en:t.w+.7,boy:t.h+.8,serbest:[.75,.4]});

/* üçgen: A sol altta, B sağ altta, C tepede; a, b, c kenarları karşılarındadır */
P.ucAci=(A,B)=>{const a=A*PI/180,b=B*PI/180,s=Math.sin(a+b);const AC=Math.sin(b)/s;return[[0,0],[1,0],[Math.cos(a)*AC,Math.sin(a)*AC]];};
P.ucKenar=(a,b,c)=>{const x=(b*b+c*c-a*a)/(2*c),k=b*b-x*x;return[[0,0],[c,0],[x,Math.sqrt(Math.max(0,k))]];};
P.sigdir=(n,w,h,x=0,y=0)=>{const X=n.map(p=>p[0]),l=Math.min(...X),r=Math.max(...X),t=Math.max(...n.map(p=>p[1])),s=Math.min(w/(r-l),h/t);const o=n.map(p=>[(p[0]-(l+r)/2)*s+x,p[1]*s+y]);o.olcek=s;return o;};
P.aci=(p,q,r)=>{const u=[q[0]-p[0],q[1]-p[1]],v=[r[0]-p[0],r[1]-p[1]];return Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/Math.hypot(...u)/Math.hypot(...v))));};
P.dilim=(r,aci,d=.08)=>{const s=new T3.Shape();s.moveTo(0,0);const n=Math.max(4,Math.ceil(aci/.08));for(let i=0;i<=n;i++)s.lineTo(Math.cos(aci*i/n)*r,Math.sin(aci*i/n)*r);s.closePath();return new T3.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});};
P.Ucgen=class{
  constructor(g,{govde=P.KREM,kenar=[P.KIR,P.MAV,P.SARI],kose=null,derin=.3}={}){this.g=new T3.Group();g.add(this.g);this.d=derin;this.pl=D.mesh(new T3.BufferGeometry(),G(govde),0,0,0,this.g);this.k=kenar.map(r=>P.cubuk(this.g,r));this.w=(kose||kenar).map(r=>D.mesh(new T3.BufferGeometry(),G(r),0,0,0,this.g));this.t=[0,1,2].map(()=>P.top(this.g,P.KOYU,.15));this.e=[0,1,2].map(()=>D.etiket('',this.g,V(),'kucuk'));this.ke=[0,1,2].map(()=>D.etiket('',this.g,V(),'sayi'));this.dik=D.mesh(new T3.BufferGeometry(),G(P.KOYU),0,0,0,this.g);}
  ciz(n,{kalin=.09,r=.75,koseAd=['A','B','C'],kenarAd=['','',''],ayir=.42}={}){this.n=n;const [A,B,C]=n,s=new T3.Shape();s.moveTo(...A);s.lineTo(...B);s.lineTo(...C);s.closePath();this.pl.geometry.dispose();this.pl.geometry=new T3.ExtrudeGeometry(s,{depth:this.d,bevelEnabled:false});
    const z=this.d+.06,v=p=>V(p[0],p[1],z);[[B,C],[A,C],[A,B]].forEach(([p,q],i)=>D.kiris(this.k[i],v(p),v(q),kalin));
    const al=P.aci(A,B,C),be=P.aci(B,A,C),ga=PI-al-be;this.acilar=[al,be,ga];const en=Math.min(...[[B,C],[A,C],[A,B]].map(([p,q])=>Math.hypot(p[0]-q[0],p[1]-q[1]))),R=Math.min(r,en*.42);
    [[A,0,al],[B,PI-be,be],[C,PI+al,ga]].forEach(([p,ro,ac],i)=>{const m=this.w[i];m.geometry.dispose();m.geometry=P.dilim(R,ac);m.position.set(p[0],p[1],this.d+.02);m.rotation.z=ro;this.t[i].position.copy(v(p));});
    const M=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];n.forEach((p,i)=>{const l=Math.hypot(p[0]-M[0],p[1]-M[1])||1;this.e[i].yaz(koseAd[i]).koy(p[0]+(p[0]-M[0])/l*ayir,p[1]+(p[1]-M[1])/l*ayir,z);this.e[i].acik=!!koseAd[i];});
    [[B,C],[A,C],[A,B]].forEach(([p,q],i)=>{const x=(p[0]+q[0])/2,y=(p[1]+q[1])/2,l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;let nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l;if((x-M[0])*nx+(y-M[1])*ny<0){nx=-nx;ny=-ny;}this.ke[i].yaz(kenarAd[i]).koy(x+nx*.5,y+ny*.42,z);this.ke[i].acik=!!kenarAd[i];});}
  goster(k,w){this.k.forEach((m,i)=>m.visible=!!k[i]);this.w.forEach((m,i)=>m.visible=!!w[i]);}
};
P.derece=r=>Math.round(r*180/PI)+'°';
/* p/q sayısının ondalık açılımı */
P.basamak=(p,q)=>{let r=p%q;const b=[],g={};while(r&&!(r in g)){g[r]=b.length;r*=10;b.push(Math.floor(r/q));r%=q;}return{tam:Math.floor(p/q),b,bas:r?g[r]:-1};};
P.ondalik=(p,q)=>{const {tam,b,bas}=P.basamak(Math.abs(p),q);let s=b.join('');if(bas>=0){const d=s.slice(bas);while(s.length<3)s+=d;s+='…';}return(p<0?'−':'')+tam+(s?','+s:'');};
})();
