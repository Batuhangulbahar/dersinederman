/* 2. öğrenme alanı · Evimiz Dünya: sekiz konunun çizimi */
(function(){
var D=window.DDCIZ,ins=D.ins,kol=D.kol,yer=D.yer,kut=D.kut,yaz=D.yaz,K=D.K,P=D.P,S=D.S,Y=D.Y,L=D.L,B=D.B;
var SU='#7fb4c9',TOPRAK='#b9845a',KUM='#d9a77e',ACIK='#eef6f0';
function yol(d,r,k,ek){return '<path d="'+d+'" fill="none" stroke="'+r+'" stroke-width="'+k+'" stroke-linecap="round" stroke-linejoin="round"'+(ek||'')+'/>'}
function sekil(d,r,ek){return '<path d="'+d+'" fill="'+r+'"'+(ek||'')+'/>'}
function daire(x,y,r,c,ek){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"'+(ek||'')+'/>'}
/* ok: (a,b)'den (c,d)'ye, ucu dolu */
function ok(a,b,c,d,r,k){var t=Math.atan2(d-b,c-a),u=k*2.2,x=c-Math.cos(t)*u,y=d-Math.sin(t)*u,px=-Math.sin(t)*u*.75,py=Math.cos(t)*u*.75;
  return yol('M'+a+' '+b+'L'+x+' '+y,r,k)+sekil('M'+c+' '+d+'L'+(x+px)+' '+(y+py)+'L'+(x-px)+' '+(y-py)+'z',r)}
function etiket(x,y,t,w,r,c,b){return kut(x-w/2,y-12,w,24,r,12)+yaz(x,y+4.5,t,b||13,c)}
function agac(x,y,s,r){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+kut(-4,-20,8,20,'#a8745a',3)+daire(0,-34,18,r||K)+daire(-11,-24,11,r||K)+daire(11,-24,11,r||K)+'</g>'}
D.sahneler({
 /* harita ve pusula */
 h1:function(){return yer(212)+
  sekil('M14 58l50-16v140l-50 16z',ACIK)+sekil('M64 42l50 16v140l-50-16z','#dcebe1')+sekil('M114 58l50-16v140l-50 16z',ACIK)+
  sekil('M22 80q22-20 40-4t30 4q18 2 14 22t-24 16q-22-2-34 14t-24 2z',P)+sekil('M96 150q20-12 38 0t22-6v26q-20 14-38 6t-22-10z',P)+
  yol('M30 176q10-30 44-28t34-30 36-34',L,3,' stroke-dasharray="2 9"')+
  '<g class="paket" style="--g:2">'+sekil('M144 90c-16-18-16-24-16-28a16 16 0 0 1 32 0c0 4 0 10-16 28z',Y)+daire(144,62,6,B)+'</g>'+
  daire(244,112,66,B,' stroke="'+K+'" stroke-width="9"')+
  yaz(244,69,'K',18,Y)+yaz(244,168,'G',16)+yaz(294,118,'D',16)+yaz(194,118,'B',16)+
  sekil('M244 74l13 38h-26z',Y)+sekil('M244 150l13-38h-26z',L)+daire(244,112,6,B,' stroke="'+L+'" stroke-width="3"')},
 /* göreceli konum: Ankara'dan Eskişehir'e, batıya */
 h2:function(){function sehir(x,r,ad,g){return '<ellipse cx="'+x+'" cy="150" rx="56" ry="14" fill="'+P+'" opacity=".55"/>'+
    '<g class="paket" style="--g:'+g+'">'+kut(x-34,108,24,42,r,4)+kut(x-6,88,26,62,L,4)+kut(x+24,118,18,32,r,4)+
    [0,1,2].map(function(j){return kut(x,97+j*16,5,7,B,1)+kut(x+9,97+j*16,5,7,B,1)}).join('')+kut(x-28,118,5,8,B,1)+kut(x-19,118,5,8,B,1)+'</g>'+etiket(x,176,ad,90,B,L,14)}
  return sehir(68,K,'Eskişehir',0)+sehir(252,Y,'Ankara',3)+
   ok(212,66,108,66,S,9)+yaz(160,48,'batı',17)+
   daire(160,120,19,B)+sekil('M160 105l7 16h-14z',Y)+yaz(160,135,'K',11)+
   kut(34,200,252,28,ACIK,14)+yaz(160,219,'Eskişehir, Ankara\'nın batısında.',13.5)},
 /* bilgi kartı tutan çocuk */
 h3:function(){return yer(222)+ins(160,222,K,{b:2.1,t:1})+
  yol('M130 168Q102 160 92 178M190 168q28-8 38 10',K,11)+
  '<g class="paket" style="--g:1">'+kut(88,136,144,80,B,12)+kut(88,136,144,23,S,12)+kut(88,150,144,9,S,1)+yaz(160,153,'Bilgi kartı',13.5)+
   ok(112,196,112,170,Y,4)+yaz(112,210,'yön',11)+
   sekil('M146 196l15-26 15 26z',K)+sekil('M156 179l5-9 5 9-5-2z',B)+yaz(161,210,'dağ',11)+
   sekil('M208 170c8 11 11 15 11 19a11 11 0 0 1-22 0c0-4 3-8 11-19z',SU)+yaz(208,210,'su',11)+'</g>'+
  daire(91,180,11,'#c98d63')+daire(229,180,11,'#c98d63')+
  '<g class="kalp" style="--g:4">'+sekil('M52 92c-13-14-14-19-14-23a14 14 0 0 1 28 0c0 4-1 9-14 23z',Y)+daire(52,69,5,B)+'</g>'+agac(270,212,1.2)},
 /* doğal ve beşerî çevre */
 h4:function(){return kut(8,30,148,164,ACIK,16)+kut(164,30,148,164,'#f4efe6',16)+
  sekil('M16 156l42-84 42 84z',K)+sekil('M46 96l12-24 12 24-7-5-5 7-5-7z',B)+sekil('M66 156l34-60 40 60z',P)+
  sekil('M8 156h148v24q0 14-16 14H24q-16 0-16-14z','#a9cfb9')+yol('M26 188q24-14 46-4t40-8 34-10',SU,9)+agac(128,164,.9)+agac(30,168,.7)+
  kut(178,86,34,76,L,4)+kut(218,64,40,98,K,4)+kut(264,100,32,62,Y,4)+
  [0,1,2].map(function(j){return kut(185,96+j*20,7,9,B,1)+kut(198,96+j*20,7,9,B,1)+kut(226,76+j*24,9,11,B,1)+kut(242,76+j*24,9,11,B,1)}).join('')+kut(271,112,7,9,B,1)+kut(283,112,7,9,B,1)+
  sekil('M164 162h148v18q0 14-16 14h-116q-16 0-16-14z','#d8cdbd')+yol('M166 180q72-34 144 0',S,8)+yol('M196 171v16M238 163v22M280 171v16',S,6)+yol('M168 190h140',B,3,' stroke-dasharray="10 9"')+
  etiket(82,216,'Doğal',92,P,L,15)+etiket(238,216,'Beşerî',92,'#e6dccd',L,15)},
 /* kesilen ağaçlar, toprak kayması: neden ve sonuç */
 h5:function(){function kutuk(x,y){return kut(x-11,y-18,22,18,'#a8745a',4)+'<ellipse cx="'+x+'" cy="'+(y-18)+'" rx="11" ry="5" fill="'+KUM+'"/>'}
  return '<ellipse cx="72" cy="170" rx="66" ry="17" fill="'+P+'"/>'+agac(32,160,1.35)+kutuk(78,164)+kutuk(112,172)+kutuk(62,184)+
   yol('M84 120l24 34',L,6)+sekil('M92 114l-20 2q-8 16 4 30 6-12 24-18z','#8d949c')+
   ok(134,120,172,120,S,9)+
   sekil('M178 184l0-6 40-100q14-24 40-14l54 40v80z',K)+
   sekil('M236 66q20-2 22 20t28 46 26 46v6h-124q10-22 32-34t12-46q-12-26 4-38z',TOPRAK)+
   [[224,160,9],[250,134,6],[206,178,7],[270,174,8]].map(function(t,j){return '<g class="paket" style="--g:'+(j+2)+'">'+daire(t[0],t[1],t[2],'#8a6248')+'</g>'}).join('')+
   '<g transform="rotate(-18 196 160)">'+kut(182,148,28,24,B,3)+sekil('M178 150l18-17 18 17z',Y)+kut(192,158,9,14,L,1)+'</g>'+
   etiket(70,212,'Neden',90,P,L,15)+etiket(246,212,'Sonuç',90,'#ecd5c2',L,15)},
 /* afet çantası ve toplanma alanı */
 h6:function(){return yer(190)+
  '<g class="paket" style="--g:0">'+kut(36,66,14,44,L,6)+kut(34,58,18,12,S,4)+'</g>'+'<g class="paket" style="--g:1">'+kut(102,62,18,50,SU,8)+kut(106,54,10,10,L,2)+'</g>'+
  yol('M62 92q0-30 22-30t22 30',L,7)+kut(30,86,108,100,Y,28)+kut(46,128,76,46,'#b0533f',14)+kut(74,96,20,30,B,3)+kut(69,101,30,20,B,3)+kut(80,100,8,22,Y,1)+kut(73,107,22,8,Y,1)+
  kut(230,86,8,104,L,3)+kut(190,28,88,76,'#1f8a57',10)+
  [[204,42,1,1],[264,42,-1,1],[204,90,1,-1],[264,90,-1,-1]].map(function(a){return ok(a[0],a[1],a[0]+a[2]*17,a[1]+a[3]*14,B,4)}).join('')+
  [[222,62],[234,56],[246,62]].map(function(a){return daire(a[0],a[1],4.5,B)+kut(a[0]-5,a[1]+6,10,16,B,4)}).join('')+
  ins(186,188,K,{b:.95})+ins(284,188,S,{b:.95})+
  etiket(84,214,'Afet çantası',120,B,L,13.5)+etiket(234,214,'Toplanma alanı',140,ACIK,L,13.5)},
 /* kara komşuları: yönlerine göre kartlar (harita sınırı ve bayrak yok) */
 h7:function(){var T=[['Bulgaristan',52,38,88],['Yunanistan',46,92,84],['Gürcistan',258,30,84],['Ermenistan',266,66,86],['Azerbaycan',266,112,90,'(Nahçıvan)'],['İran',282,168,52],['Irak',228,210,56],['Suriye',140,212,68]];
  var cx=150,cy=122;
  return T.map(function(a){return yol('M'+cx+' '+cy+'L'+a[1]+' '+a[2],P,4)}).join('')+
   '<ellipse cx="'+cx+'" cy="'+cy+'" rx="62" ry="36" fill="'+K+'"/>'+yaz(cx,cy+6,'Türkiye',18,B)+
   T.map(function(a,j){var iki=!!a[4];return '<g class="paket" style="--g:'+j+'">'+kut(a[1]-a[3]/2,a[2]-13,a[3],iki?38:26,B,13).replace('/>',' stroke="'+K+'" stroke-width="2"/>')+yaz(a[1],a[2]+4.5,a[0],12.5)+(iki?yaz(a[1],a[2]+18,a[4],11):'')+'</g>'}).join('')+
   ok(150,50,150,18,Y,5)+yaz(167,32,'K',15,Y)},
 /* güvenilir kaynaklar */
 h8:function(){return yer(208)+
  [[176,K,'Ders kitabı',108],[150,Y,'Ansiklopedi',96]].map(function(a,j){var x=68-a[3]/2;return '<g class="paket" style="--g:'+j+'">'+kut(x,a[0],a[3],26,a[1],5)+kut(x+a[3]-9,a[0]+4,6,18,B,1)+yaz(x+a[3]/2-3,a[0]+17.5,a[2],12,B)+'</g>'}).join('')+
  '<g class="paket" style="--g:2">'+sekil('M128 116q30-14 56 0 26-14 56 0v82q-30-12-56 2-26-14-56-2z',L)+sekil('M134 118q26-10 47 2v72q-22-10-47-2z',B)+sekil('M187 120q21-12 47-2v72q-25-8-47 2z',B)+
   daire(158,152,19,SU)+sekil('M148 140q14-4 14 8t-10 10q-12 2-10-8zM164 154q12-2 10 8l-8 7q-6-6-2-15z',P)+yol('M196 138h28M196 152h28M196 166h20',P,4)+yaz(211,186,'Atlas',11)+'</g>'+
  ins(282,208,K,{b:1.25,c:1,kol:kol(K,'M10-20L30-30')})+
  '<g class="kalp" style="--g:6">'+daire(160,62,36,'#1f8a57')+yol('M142 62l13 13 24-26',B,9)+'</g>'+
  daire(62,82,24,ACIK,' stroke="'+L+'" stroke-width="7"')+yol('M80 100l22 22',L,10)+yaz(62,89,'?',20,K)}
},{h1:'0 30 320 200',h2:'0 28 320 206',h3:'0 48 320 190',h4:'0 20 320 218',h5:'0 40 320 190',h6:'0 20 320 212',h7:'0 8 320 222',h8:'0 20 320 204'});
})();
