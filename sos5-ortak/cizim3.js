/* 3. öğrenme alanı · Ortak Mirasımız: sekiz konunun çizimi */
(function(){
var D=window.DDCIZ,ins=D.ins,kol=D.kol,yer=D.yer,kut=D.kut,yaz=D.yaz,K=D.K,P=D.P,S=D.S,Y=D.Y,L=D.L,B=D.B;
var SU='#7fb4c9',TOPRAK='#b9845a',KIL='#d9a77e',TAS='#cfc3b0',KREM='#fbf4e2';
function yol(d,r,k,ek){return '<path d="'+d+'" fill="none" stroke="'+r+'" stroke-width="'+k+'" stroke-linecap="round" stroke-linejoin="round"'+(ek||'')+'/>'}
function sekil(d,r,ek){return '<path d="'+d+'" fill="'+r+'"'+(ek||'')+'/>'}
function daire(x,y,r,c,ek){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"'+(ek||'')+'/>'}
function ok(a,b,c,d,r,k){var t=Math.atan2(d-b,c-a),u=k*2.2,x=c-Math.cos(t)*u,y=d-Math.sin(t)*u,px=-Math.sin(t)*u*.75,py=Math.cos(t)*u*.75;
  return yol('M'+a+' '+b+'L'+x+' '+y,r,k)+sekil('M'+c+' '+d+'L'+(x+px)+' '+(y+py)+'L'+(x-px)+' '+(y-py)+'z',r)}
function etiket(x,y,t,w,r,c,b){return kut(x-w/2,y-12,w,24,r,12)+yaz(x,y+4.5,t,b||13,c)}
/* çivi: küçük kama */
function civi(x,y,a){return '<path d="M-5-3l8 0-4 6zM-1-1l1 11" transform="translate('+x+' '+y+') rotate('+a+')" fill="'+L+'" stroke="'+L+'" stroke-width="1.6" stroke-linecap="round"/>'}
function tablet(x,y,w,h){var s=kut(x,y,w,h,KIL,16)+kut(x+6,y+6,w-12,h-12,'#e6bd93',11),sut=Math.floor((w-20)/18),sat=Math.floor((h-20)/19);
  for(var r=0;r<sat;r++)for(var c=0;c<sut;c++)s+=civi(x+19+c*18,y+19+r*19,[0,-90,-45,0,45][(r*3+c*2)%5]);return s}
/* sikke: aslan başı */
function sikke(x,y,r){var s=daire(x,y,r,'#e0b84e')+daire(x,y,r*.84,'#eecf7a');
  for(var i=0;i<10;i++){var a=i*Math.PI/5;s+=daire(x+Math.cos(a)*r*.44,y+Math.sin(a)*r*.44,r*.17,K)}
  s+=[-1,1].map(function(u){return daire(x+u*r*.3,y-r*.34,r*.14,'#d9a23a')+daire(x+u*r*.3,y-r*.34,r*.06,L)}).join('');
  return s+daire(x,y,r*.42,'#d9a23a')+yol('M'+(x-r*.34)+' '+(y+r*.1)+'l'+r*.2+' '+r*.03+'M'+(x-r*.32)+' '+(y+r*.22)+'l'+r*.19+'-'+r*.04+'M'+(x+r*.34)+' '+(y+r*.1)+'l-'+r*.2+' '+r*.03+'M'+(x+r*.32)+' '+(y+r*.22)+'l-'+r*.19+'-'+r*.04,L,Math.max(1,r*.03))+daire(x-r*.14,y-r*.08,r*.06,L)+daire(x+r*.14,y-r*.08,r*.06,L)+sekil('M'+(x-r*.1)+' '+(y+r*.08)+'h'+r*.2+'l-'+r*.1+' '+r*.12+'z',L)}
D.sahneler({
 /* zaman şeridi: MÖ | Milat | MS */
 h1:function(){return kut(14,112,146,22,P,11)+kut(160,112,146,22,'#cfe0d6',11)+sekil('M20 106L2 123l18 17z',P)+sekil('M300 106l18 17-18 17z','#cfe0d6')+
  [[46,'200'],[104,'100'],[216,'100'],[274,'200']].map(function(a,j){return '<g class="paket" style="--g:'+j+'">'+daire(a[0],123,7,B,' stroke="'+L+'" stroke-width="3"')+yaz(a[0],158,(j<2?'MÖ ':'MS ')+a[1],13.5)+'</g>'}).join('')+
  kut(157,58,6,78,L,3)+sekil('M163 60h44l-11 14 11 14h-44z',S)+daire(160,123,10,S,' stroke="'+L+'" stroke-width="3"')+yaz(160,160,'Milat',16,S)+
  etiket(76,84,'MÖ',70,K,B,18)+etiket(256,84,'MS',70,Y,B,18)+
  ok(146,188,30,188,L,3)+ok(174,188,290,188,L,3)+yaz(88,208,'daha eski',13)+yaz(232,208,'daha yeni',13)},
 /* kazı alanı ve T biçimli dikilitaşlar */
 h2:function(){function T(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+kut(-12,-84,24,84,TAS,4)+kut(-30,-108,60,26,TAS,6)+kut(-12,-84,24,5,'#b3a58f',1)+yol('M-4-60v22M4-60v22M-6-30h12','#a3937a',3)+'</g>'}
  return sekil('M6 96h308v122q0 12-14 12H20q-14 0-14-12z','#e3c9a2')+sekil('M6 122h308v34H6z','#d4ac80')+sekil('M6 156h308v62q0 12-14 12H20q-14 0-14-12z',TOPRAK)+
   sekil('M56 96h190l-18 98q-3 12-18 12H92q-15 0-18-12z','#8f6444')+
   '<g class="paket" style="--g:0">'+T(116,200,1.15)+'</g><g class="paket" style="--g:2">'+T(194,196,1)+'</g>'+
   ins(276,100,Y,{b:.95,c:1,ek:'<path d="M-20-61h40q-2-6-8-7-2-9-12-9t-12 9q-6 1-8 7z" fill="'+K+'"/>',kol:kol(Y,'M10-22L30-14')})+yol('M244 88l-10 10',L,4)+sekil('M236 94l-12 8 4 6 12-8z',KIL)+
   daire(36,190,7,KIL)+kut(270,176,20,10,KREM,4)+etiket(160,220,'Göbeklitepe',116,B,L,14)},
 /* ilk köy: kerpiç evler, tarla, evcil hayvan */
 h3:function(){function ev(x,y,w,h,r){return kut(x,y,w,h,r,6)+kut(x-4,y-6,w+8,10,TOPRAK,4)+kut(x+w/2-10,y+h-30,20,30,L,6)+kut(x+8,y+14,14,12,'#7b5642',2)}
  function basak(x,y,j){return '<g class="kitap" style="--g:'+j+'">'+yol('M'+x+' '+y+'v-30',K,3)+[0,1,2].map(function(k){return '<ellipse cx="'+(x-4)+'" cy="'+(y-22-k*6)+'" rx="3" ry="5" fill="#e0b84e" transform="rotate(-30 '+(x-4)+' '+(y-22-k*6)+')"/><ellipse cx="'+(x+4)+'" cy="'+(y-22-k*6)+'" rx="3" ry="5" fill="#e0b84e" transform="rotate(30 '+(x+4)+' '+(y-22-k*6)+')"/>'}).join('')+'</g>'}
  var t='';for(var i=0;i<11;i++)t+=basak(182+i*12.5,(i%2)?208:198,i);
  return daire(280,42,22,'#f0c95c')+yer(208)+ev(16,104,80,82,KIL)+ev(86,74,76,96,'#c99a6b')+
   yol('M130 72l18-42M146 74l18-42M135 61l16 2M141 47l16 2',L,3.5)+
   kut(172,188,140,30,TOPRAK,12)+t+
   ins(128,212,Y,{b:1,kol:kol(Y,'M10-22L28-30')})+
   '<g class="paket" style="--g:3">'+yol('M42 196v16M56 198v14M72 198v14M84 196v16',L,5)+'<ellipse cx="63" cy="188" rx="30" ry="18" fill="'+B+'"/>'+daire(48,178,8,B)+daire(66,173,10,B)+daire(82,180,8,B)+'<ellipse cx="96" cy="180" rx="11" ry="13" fill="'+L+'"/>'+daire(99,176,2,B)+'</g>'},
 /* Mezopotamya ve Anadolu */
 h4:function(){return kut(6,20,150,190,KREM,18)+kut(164,20,150,190,'#eef4ef',18)+
  yaz(81,44,'Mezopotamya',15)+yaz(239,44,'Anadolu',15)+
  yol('M30 58q22 26 4 50t10 58',SU,9)+yol('M128 58q-20 30 2 52t-14 56',SU,9)+
  '<g class="paket" style="--g:1">'+kut(48,132,66,28,KIL,3)+kut(58,108,46,26,'#c99a6b',3)+kut(68,86,26,24,TOPRAK,3)+kut(76,132,10,28,L,2)+'</g>'+
  sekil('M164 164q30-40 76-30t74 30z','#a9cfb9')+
  '<g class="paket" style="--g:3">'+kut(200,136,78,10,TAS,3)+[0,1,2,3].map(function(j){return kut(206+j*19,92,10,44,TAS,3)}).join('')+kut(198,82,82,11,TAS,3)+sekil('M198 82l41-24 41 24z',S)+'</g>'+
  yaz(81,182,'Sümer · Babil',13)+yaz(81,200,'Asur',13)+yaz(239,182,'Hitit · Lidya',13)+yaz(239,200,'İyon',13)},
 /* çivi yazısı tableti ve sikke */
 h5:function(){return yer(182)+'<g class="paket" style="--g:0">'+tablet(22,44,132,130)+'</g>'+
  '<g class="kalp" style="--g:3">'+sikke(238,110,58)+'</g>'+
  yaz(88,204,'Çivi yazısı',15)+yaz(88,222,'Sümerler',12.5,K)+yaz(238,204,'Para',15)+yaz(238,222,'Lidyalılar',12.5,K)},
 /* iki medeniyet arasında alışveriş */
 h6:function(){return yer(202)+
  ins(52,198,S,{b:1.45,t:1,kol:kol(S,'M10-20L28-28'),ek:'<path d="M-15-62q15-16 30 0z" fill="'+B+'"/>'})+
  ins(268,198,Y,{b:1.45,t:0,c:1,kol:kol(Y,'M10-20L28-28'),ek:'<path d="M-14-63l4-11 10 7 10-7 4 11z" fill="'+K+'"/>'})+
  '<g class="paket" style="--g:1">'+tablet(78,126,42,44)+'</g><g class="paket" style="--g:2">'+sikke(222,150,22)+'</g>'+
  yol('M70 70q90-50 172-4',K,8)+sekil('M256 76l-28-2 14-24z',K)+yaz(160,70,'bilgi',17)+
  yol('M250 196q-90 34-170 4',Y,8)+sekil('M66 192l29 0-12 24z',Y)+yaz(160,196,'ticaret',17)},
 /* kale (somut) ve Karagöz perdesi (somut olmayan) */
 h7:function(){function burc(x,y,w,h){var s=kut(x,y,w,h,TAS,3);for(var i=0;i<3;i++)s+=kut(x+i*(w-9)/2,y-10,9,14,TAS,2);return s+kut(x+w/2-4,y+14,8,16,L,4)}
  return kut(38,100,66,82,'#ddd3c2',3)+[0,1,2,3].map(function(i){return kut(44+i*16,90,10,14,'#ddd3c2',2)}).join('')+burc(12,86,36,96)+burc(96,70,40,112)+
   sekil('M57 182v-28a14 14 0 0 1 28 0v28z',L)+yol('M116 60V34',L,3)+sekil('M116 34h24l-6 8 6 8h-24z',S)+
   kut(164,44,148,138,'#8f3a35',8)+kut(176,58,124,108,'#fdf1cf',3)+sekil('M164 44h148v18q-18 14-37 0-18 14-37 0-19 14-37 0-18 14-37 0z',S)+
   '<g class="paket" style="--g:1">'+yol('M208 166v-18M222 166v-18',L,6)+sekil('M198 150q2-40 16-44t20 10q8 8-2 34z','#2f7f68')+daire(214,100,13,'#c98d63')+sekil('M201 96q-2-22 20-24t12 24z',S)+sekil('M207 104q4 20 18 10l-2-10z',L)+daire(219,97,2,L)+yol('M226 122l18-8',S,6)+'</g>'+
   '<g class="paket" style="--g:3">'+yol('M262 166v-18M276 166v-18',L,6)+sekil('M252 150q-4-30 8-40t22 2q8 16 2 38z',S)+daire(268,100,12,'#c98d63')+sekil('M255 95l8-24 14 2 6 22z','#2f7f68')+sekil('M258 105q6 18 16 6v-6z',L)+daire(263,98,2,L)+yol('M256 120l-16-6',S,6)+'</g>'+
   kut(160,178,156,10,L,4)+etiket(74,212,'Somut',90,P,L,14)+etiket(238,212,'Somut olmayan',140,'#f0ddd6',L,14)},
 /* eseri koruyan çocuklar */
 h8:function(){return yer(208)+
  kut(128,152,64,42,TAS,5)+kut(120,146,80,12,'#b3a58f',4)+
  sekil('M148 146q-22-16-16-40 4-14 16-18v-14h24v14q12 4 16 18 6 24-16 40z',TOPRAK)+kut(143,68,34,9,'#8a6248',4)+yol('M148 82q-24 0-14 26M172 82q24 0 14 26',TOPRAK,6)+yol('M134 112q26 8 52 0M136 124q24 8 48 0',KIL,4)+
  '<g class="kalp" style="--g:4">'+sekil('M160 54c-17-10-21-18-21-25a10.5 10.5 0 0 1 21-4 10.5 10.5 0 0 1 21 4c0 7-4 15-21 25z',S)+'</g>'+
  ins(54,204,Y,{b:1.3,t:2,kol:kol(Y,'M10-20L26-30')})+
  '<g class="paket" style="--g:1">'+kut(70,128,42,54,B,5).replace('/>',' stroke="'+L+'" stroke-width="2.5"/>')+yaz(91,144,'Koru!',11.5,S)+sekil('M82 172q-6-8-2-14h-2v-4h26v4h-2q4 6-2 14z',K)+'</g>'+
  ins(268,204,S,{b:1.3,t:1,c:1})+
  [104,216].map(function(x){return kut(x-4,168,8,42,L,3)+daire(x,166,7,K)}).join('')+yol('M104 172q56 26 112 0','#8f3a35',6)}
},{h1:'0 46 320 178',h2:'0 46 320 190',h3:'0 16 320 208',h4:'0 14 320 202',h5:'0 30 320 204',h6:'0 30 320 194',h7:'0 24 320 204',h8:'0 8 320 208'});
})();
