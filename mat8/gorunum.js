/* Sayı Adaları'nın görünümü: gökte yüzen adalar, ahşap oyuncaklar, ip köprüler */
(function(){
const T3=THREE,V=DD.V,R=DD.renk;
const GOVDE={};const govde=c=>GOVDE[c]||(GOVDE[c]=new T3.MeshStandardMaterial({color:R(c),roughness:.62}));
const duz=c=>GOVDE['d'+c]||(GOVDE['d'+c]=new T3.MeshStandardMaterial({color:R(c),roughness:.95,flatShading:true}));

function ada(D,r,derin,tohum,ana){ // gövdesi kaya, üstü çim, düz yüzeyli ada
  const n=D.gurultu(tohum),A=44,prof=[[0,0],[.45,0],[.8,0],[1,-.04],[1.03,-.13],[.95,-.2],[.82,-.4],[.6,-.62],[.36,-.82],[.14,-.95],[0,-1]],pt=[];
  prof.forEach(([k,y],j)=>{const l=[];for(let i=0;i<A;i++){const a=i/A*Math.PI*2,c=Math.cos(a),s=Math.sin(a);let q=1+(n(c*1.3+5,s*1.3+5,3)-.5)*.55*(j>1?1:.4);if(j>4)q*=1+(n(c*4+j*3,s*4+9,2)-.5)*.6;
    l.push(V(c*r*k*q,(j>4?y*derin*(1+(j<9?(n(c*3+j,s*3,2)-.5)*.5:0)):y*r*.55)+(j===2?(n(c*3,s*3)-.5)*.12:0),s*r*k*q));}pt.push(l);});
  const p=[],c=[],r2=D.rng(tohum+3),cim=['#8ccf5a','#7cc24e','#97d766'],top=['#a8743f','#97653a'],kaya=['#b99a80','#a58870','#c7aa90'];
  const uc=(a,b,d,j)=>{const l=j<4?cim:j<5?top:kaya,q=R(l[Math.floor(r2()*l.length)]);[a,b,d].forEach(v=>{p.push(v.x,v.y,v.z);c.push(q.r,q.g,q.b);});};
  for(let j=0;j<pt.length-1;j++)for(let i=0;i<A;i++){const k=(i+1)%A,a=pt[j][i],b=pt[j][k],d=pt[j+1][i],e=pt[j+1][k];if(j)uc(a,b,d,j);if(j<pt.length-2)uc(b,e,d,j);}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('color',new T3.Float32BufferAttribute(c,3));g.computeVertexNormals();
  return D.mesh(g,new T3.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true}),0,0,0,ana);
}
function agac(D,x,z,s,cam,ana){const g=new T3.Group();g.position.set(x,0,z);g.scale.setScalar(s);ana.add(g);D.mesh(new T3.CylinderGeometry(.09,.14,.9,7),duz('#8a5a35'),0,.4,0,g);
  if(cam)[[.62,.9,1],[.48,.8,1.5],[.32,.7,1.95]].forEach(([r,h,y],i)=>D.mesh(new T3.ConeGeometry(r,h,8),duz(['#2f8f63','#38a06f','#45b07c'][i]),0,y,0,g));
  else[[0,1.25,0,.62],[.36,1.05,.12,.42],[-.34,1.1,-.1,.45],[.05,1.65,.05,.42]].forEach(([a,b,c,r],i)=>D.mesh(new T3.IcosahedronGeometry(r,1),duz(['#f08a4b','#f39b56','#e77b40','#f7ad68'][i]),a,b,c,g));return g;}
function bulut(D,x,y,z,s,ana){const g=new T3.Group(),m=GOVDE.b||(GOVDE.b=new T3.MeshStandardMaterial({color:R('#ffffff'),roughness:1,emissive:R('#cfe6f5'),emissiveIntensity:.55}));g.position.set(x,y,z);g.scale.set(s,s*.72,s);
  [[0,0,0,1],[1,-.12,.1,.78],[-1.05,-.15,0,.74],[.4,.45,-.15,.7],[-.45,.38,.15,.62],[1.75,-.32,0,.46],[-1.75,-.34,.1,.44]].forEach(([a,b,c,r])=>{const q=D.mesh(new T3.IcosahedronGeometry(r,3),m,a,b,c,g);q.castShadow=false;q.receiveShadow=false;});ana.add(g);return g;}
function kopru(D,a,b,ana){const n=13,sar=1.1,p=t=>a.clone().lerp(b,t).add(V(0,-Math.sin(Math.PI*t)*sar,0)),yan=b.clone().sub(a).setY(0).normalize().cross(V(0,1,0)).multiplyScalar(.42);
  for(let i=0;i<=n;i++){const q=D.mesh(new T3.BoxGeometry(.95,.08,.3),duz(i%2?'#c98f55':'#b87d45'),0,0,0,ana),t=p(i/n);q.position.copy(t);q.lookAt(p(Math.min(1,i/n+.02)).add(i===n?b.clone().sub(a).multiplyScalar(.02):V()));}
  [1,-1].forEach(s=>{const k=[];for(let i=0;i<=16;i++)k.push(p(i/16).addScaledVector(yan,s).add(V(0,.6-Math.sin(Math.PI*i/16)*.12,0)));D.mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(k),30,.035,5),duz('#8a6238'),0,0,0,ana);
    [a,b].forEach(e=>D.mesh(new T3.CylinderGeometry(.07,.09,1,6),duz('#8a5a35'),e.x+yan.x*s,e.y+.35,e.z+yan.z*s,ana));});}
function vagon(D,olcek=1,[govdeR,kabin,koyu]=['#e4573d','#ffc43d','#2f4d8f']){const g=new T3.Group();g.scale.setScalar(olcek);const k=(w,h,d,c,x,y,z)=>D.mesh(YK,govde(c),x,y,z,g).scale.set(w,h,d);k(1.15,.42,.62,govdeR,0,.46,0);k(.5,.5,.58,kabin,-.3,.86,0);k(.62,.1,.7,koyu,-.3,1.14,0);
  D.mesh(new T3.CylinderGeometry(.09,.13,.36,12),govde(koyu),.33,.82,0,g);[-.36,.36].forEach(x=>[-.33,.33].forEach(z=>{const t=D.mesh(new T3.CylinderGeometry(.2,.2,.1,18),govde('#33415f'),x,.2,z,g);t.rotation.x=Math.PI/2;}));return g;}
const YK=DD.yuvarlakKup(.12,6);

const T=DD.T={
 ad:'Sayı Adaları',slogan:'Üç ada, üç tema.',aciklama:'Bir adaya dokun, taşları sırayla geç, konuyu kendi elinle dene.',fov:34,cizgi:'#2f4d8f',
 tepsi:['#ffcdb8','#d6cfff','#ffe59c'],
 tahta:{zemin:'#fffdf6',cizgi:'#d9d0ea',eksen:'#2a1f45',yazi:'#2a1f45',font:'"Segoe UI",sans-serif',kenar:'#2a1f45',isilti:.18},
 kupGeo:()=>YK,kupMat:()=>new T3.MeshStandardMaterial({color:0xffffff,roughness:.5}),govde,arac:D=>vagon(D,.95,['#ff8a5c','#ffc93c','#2a1f45']),
 ortam(s,D){
  const gok=D.doku(8,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);[[0,'#2f8fd0'],[.38,'#6fc3ea'],[.54,'#bfe6f2'],[.62,'#fff0d2'],[.72,'#c9e9f0'],[1,'#7cc7e6']].forEach(a=>g.addColorStop(...a));c.fillStyle=g;c.fillRect(0,0,w,h);});
  const k=new T3.Mesh(new T3.SphereGeometry(180,24,24),new T3.MeshBasicMaterial({map:gok,side:T3.BackSide,fog:false}));s.add(k);T.gok=k.material;T.gokler=[gok,D.doku(8,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);[[0,'#ffd9b8'],[.42,'#ffe9cd'],[.6,'#fff3dc'],[1,'#fff3dc']].forEach(a=>g.addColorStop(...a));c.fillStyle=g;c.fillRect(0,0,w,h);})];
  s.add(new T3.HemisphereLight(R('#dff3ff'),R('#b99a7c'),.66));const g=new T3.DirectionalLight(R('#fff0d0'),.86);g.position.set(-13,24,15);g.castShadow=true;g.shadow.mapSize.set(2048,2048);Object.assign(g.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:70});g.shadow.normalBias=.04;g.shadow.radius=5;s.add(g);
  const b=[[-24,3,-26,3.4],[21,6,-34,4.2],[2,10,-44,5],[-15,-7,-13,2.8],[15,-8,-10,3],[0,-10,5,3.2],[33,-3,-20,3.4],[-35,-6,-22,3.8]].map(q=>bulut(D,...q,s));
  T.bulutlar=b;
  return t=>b.forEach((m,i)=>m.position.x+=Math.sin(t*.12+i*2)*.004);
 },
 harita(g,D){
  const yer=D.DIK?[[-2.6,2.6,-10.5],[2.7,0,0],[-2.6,-2.6,10.5]]:[[-9.2,.4,1.8],[0,2.6,-6],[9.2,0,1.8]],grup=yer.map((p,i)=>{const a=new T3.Group();a.position.set(...p);g.add(a);ada(D,[4.1,4.3,4.2][i],[5.2,6,5.4][i],[7,19,31][i],a);return a;});
  const r=D.rng(12),ek=(a,l,cam)=>l.forEach(([x,z,s])=>agac(D,x,z,s,cam,a));ek(grup[0],[[-2.7,-1.7,1.15],[-1.2,-3,.85],[2.5,-2.3,.9]],false);ek(grup[1],[[-3,-1.2,1.15],[3,-1.6,1.3],[-1.6,-2.8,1]],true);ek(grup[2],[[3,-1.4,1],[-2.7,-2,1.1]],false);ek(grup[2],[[1,-3.1,.9]],true);
  grup.forEach(a=>{for(let i=0;i<9;i++){const q=Math.PI+.2+r()*2.7,m=2.4+r()*1,x=Math.cos(q)*m,z=Math.sin(q)*m;i%3?D.mesh(new T3.SphereGeometry(.09,8,6),duz(['#ffffff','#ffd84d','#ff8fa3'][i%3===1?i%2:2]),x,.12,z,a):D.mesh(new T3.DodecahedronGeometry(.16+r()*.16),duz('#b3a79b'),x,.08,z,a);}});
  // her adada 8 ders taşı
  const tasla=[];grup.forEach((a,i)=>{const h=D.mesh(new T3.TorusGeometry(3.15,.09,6,48,Math.PI*.93),duz('#e9c48f'),0,.03,0,a);h.rotation.set(Math.PI/2,0,Math.PI*.035);
   tasla.push([...Array(8)].map((_,j)=>{const q=Math.PI*(1-.045-j*.13),k=new T3.Group();k.position.set(Math.cos(q)*3.15,0,Math.sin(q)*3.15);k.userData.durak=j;a.add(k);const t=D.mesh(new T3.CylinderGeometry(.5,.56,.3,28),govde('#fffdf6'),0,.13,0,k);
     const y=new T3.Mesh(new T3.CircleGeometry(.42,32),new T3.MeshBasicMaterial({transparent:true,map:D.doku(128,128,c=>{c.fillStyle='#22386b';c.font='900 92px "Segoe UI",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(j+1,64,70);})}));y.rotation.x=-Math.PI/2;y.position.y=.29;k.add(y);return t;}));});
  // 1. ada: 1, 2, 4, 8 küplük yığınlar
  const kup=(x,y,z,s,c)=>D.mesh(YK,govde(c),x,y,z,grup[0]).scale.setScalar(s*.97),s=.72;[[1,1,1],[2,1,1],[2,1,2],[2,2,2]].forEach(([X,Y,Z],k)=>{const ox=[-2.15,-.95,.55,2.1][k]-.1,oz=[1,.95,.75,.5][k];for(let x=0;x<X;x++)for(let y=0;y<Y;y++)for(let z=0;z<Z;z++)kup(ox+(x-(X-1)/2)*s,(y+.5)*s,oz+(z-(Z-1)/2)*s,s,['#e4573d','#2f7fd1','#ffc43d','#2fa37c'][k]);});
  // 2. ada: rampa ve tren
  const e=Math.atan(.5),ra=new T3.Group();ra.position.set(-.2,0,.5);grup[1].add(ra);const sh=new T3.Shape();sh.moveTo(-2.5,0);sh.lineTo(2.5,0);sh.lineTo(2.5,2.5);D.mesh(new T3.ExtrudeGeometry(sh,{depth:1.1,bevelEnabled:false}),govde('#ffd98a'),0,0,-.55,ra);
  for(let i=0;i<11;i++){const t=(i+.5)/11,q=D.mesh(new T3.BoxGeometry(.16,.08,1.25),duz('#a56b3a'),-2.5+5*t,2.5*t+.05,0,ra);q.rotation.z=e;}[-.34,.34].forEach(z=>{const q=D.mesh(new T3.BoxGeometry(5.6,.09,.09),govde('#5b6b85'),0,1.36,z,ra);q.rotation.z=e;});
  const tr=vagon(D,.95);tr.rotation.z=e;ra.add(tr);D.mesh(new T3.CylinderGeometry(.04,.04,1.6,6),duz('#8a5a35'),2.35,3.2,-.4,ra);const by=D.mesh(new T3.ConeGeometry(.3,.75,3),govde('#e4573d'),1.95,3.75,-.4,ra);by.rotation.z=Math.PI/2;
  // 3. ada: ayakta duran Pisagor anıtı
  const an=new T3.Group();an.position.set(-.35,.02,.1);an.scale.setScalar(.34);an.rotation.y=.12;grup[2].add(an);const uc=(a,b,c,d,r2,x,y,rz)=>{for(let i=0;i<a;i++)for(let j=0;j<a;j++){const m=D.mesh(YK,govde(c),0,0,0,d);m.position.set(x+Math.cos(rz)*(i+.5)-Math.sin(rz)*(j+.5),y+Math.sin(rz)*(i+.5)+Math.cos(rz)*(j+.5),0);m.rotation.z=rz;m.scale.setScalar(.96);}};
  uc(4,0,'#2f7fd1',an,0,-1,0,0);uc(3,0,'#e4573d',an,0,-4,4,0);const S=new T3.Shape();S.moveTo(-1,4);S.lineTo(3,4);S.lineTo(-1,7);D.mesh(new T3.ExtrudeGeometry(S,{depth:1,bevelEnabled:false}),govde('#2fa37c'),0,0,-.5,an);uc(5,0,'#ffc43d',an,0,3,4,Math.atan2(3,-4)-Math.PI/2);
  const kp=new T3.Group();g.add(kp);if(D.DIK)[0,1].forEach(i=>{const a=V(...yer[i]),b=V(...yer[i+1]),y=b.clone().sub(a).setY(0).normalize();kopru(D,a.addScaledVector(y,3.7).add(V(0,.1,0)),b.addScaledVector(y,-3.7).add(V(0,.1,0)),kp);});
  else{kopru(D,V(-6.5,.55,-1.1),V(-3.5,2.65,-4.2),kp);kopru(D,V(3.6,2.65,-4.2),V(6.4,.2,-1.1),kp);}
  // balon
  const bl=new T3.Group();bl.scale.setScalar(.8);g.add(bl);const ser=D.doku(256,32,(c)=>{for(let i=0;i<12;i++){c.fillStyle=['#e4573d','#fff6e4','#ffc43d'][i%3];c.fillRect(i*256/12,0,22,32);}}),bg=new T3.SphereGeometry(1.5,36,24),bp=bg.attributes.position;for(let i=0;i<bp.count;i++){const y=bp.getY(i);if(y<0){const k=1-Math.pow(-y/1.5,2)*.55;bp.setX(i,bp.getX(i)*k);bp.setZ(i,bp.getZ(i)*k);bp.setY(i,y*1.25);}}bg.computeVertexNormals();
  D.mesh(bg,new T3.MeshStandardMaterial({map:ser,roughness:.7}),0,2.9,0,bl);D.mesh(YK,duz('#b87d45'),0,0,0,bl).scale.set(.72,.55,.72);[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([x,z])=>{const i=D.mesh(new T3.CylinderGeometry(1,1,1,5),duz('#8a6238'),0,0,0,bl);D.kiris(i,V(x*.32,.25,z*.32),V(x*.42,1.3,z*.42),.02);});
  return{grup,durak:(i,j,bitti)=>tasla[i][j].material=govde(bitti?'#ffc43d':'#fffdf6'),
   yakinda:v=>kp.visible=!(v&&D.DIK),yakin:i=>({hedef:V(yer[i][0],yer[i][1]+.7,yer[i][2]+.5),yaw:0,egim:.66,en:9.6,boy:8.4,serbest:[.9,.4]}),
   nokta:D.DIK?yer.map(p=>V(p[0],p[1]-1.3,p[2]+4.4)):[V(-9.2,-1.5,6.2),V(0,6.9,-6),V(9.2,-1.9,6.2)],salla:D.DIK?.04:.07,
   gorunum:()=>D.DIK?{hedef:V(0,-.8,1.5),yaw:0,egim:.62,en:14.6,boy:29.5,serbest:[.6,.25]}:{hedef:V(0,1,-.6),yaw:0,egim:.3,en:29,boy:15,serbest:[.7,.3]},
   tik(t){grup.forEach((a,i)=>a.position.y=yer[i][1]+Math.sin(t*.7+i*1.7)*.05);const q=(Math.sin(t*.55)+1)/2*3.6-1.7;tr.position.set(q,(q+2.5)*.5+.12,0);bl.position.set((D.DIK?5:-8.3)+Math.sin(t*.2)*.9,(D.DIK?3.4:4.6)+Math.sin(t*.5)*.3,(D.DIK?-9.5:-3)+Math.cos(t*.2));}};
 },
 dersZemin(g,D,i){const dis=g;g=dis.userData.sus=new T3.Group();dis.add(g);ada(D,7,6,[23,51,77][i],g).position.y=-.13;const c=[[1,1,0,0,0],[1,1,1,0,1],[0,0,1,1,0]][i],a=[[-5.6,-2.6,1.3],[-4.5,-4.4,1.5],[4.7,-4.2,1.4],[5.8,-2.2,1.1],[-6.1,1,.8]].map((q,j)=>[...q,c[j]]);a.forEach(([x,z,s,c])=>agac(D,x,z,s,c,g));
  const d=D.mesh(new T3.CylinderGeometry(5,5.1,.12,48),govde('#e9c48f'),0,-.05,0,g);d.castShadow=false;const h=D.mesh(new T3.TorusGeometry(5,.09,8,64),govde('#c98f55'),0,.02,0,g);h.rotation.x=Math.PI/2;}
};
/* adım adım derslerin sahnesi: giriş ekranının renkleri; ada, ağaç ve bulut yerine sade bir tabla ile renkli balonlar */
T.sade=(v,zemin)=>{T.bulutlar.forEach(b=>b.visible=!v);T.gok.map=T.gokler[v?1:0];if(!zemin)return;const u=zemin.userData;u.sus.visible=!v;
  if(v&&!u.sade){const D=DD,g=u.sade=new T3.Group();zemin.add(g);D.mesh(new T3.CylinderGeometry(5.6,5.6,.3,64),govde('#ffe0a6'),0,-.2,0,g);D.mesh(new T3.CylinderGeometry(5.7,5.7,.32,64),govde('#2a1f45'),0,-.34,0,g).castShadow=false;
    [['#ffc93c',-13,-1.5,-13,3],['#a99bff',11.5,6.5,-14,2],['#4fd1b5',-9.5,7,-15,1.4],['#ff9ec4',13.5,-1,-12,2.4]].forEach(([c,x,y,z,r])=>{const m=new T3.Mesh(new T3.SphereGeometry(r,40,28),new T3.MeshBasicMaterial({color:R(c),transparent:true,opacity:.55}));m.position.set(x,y,z);g.add(m);});}
  if(u.sade)u.sade.visible=v;};
T.YK=YK;T.duz=duz;
})();
