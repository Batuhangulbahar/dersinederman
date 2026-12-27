/* 2. tema · Cebirsel Düşünme ve Değişimler: derslerin adımları. Sahneler ada2.js içinde; alanların anlamı README'de. */
(function(){
'use strict';
const D=DD,A=D.adimlar,P=D.P,kes=D.kes,say=D.say,dogru=D.dogru;
const fx=(m,n)=>`f(x) = ${dogru(m,n)}`;

A.t2h1=d=>{const k=P.ayarla(d);return[
  {ad:'x ne demek?',metin:'Bir kalemin fiyatını bilmiyoruz, ona x diyelim. 3 kalem 3 tane x eder.',ciz(){k({a:3,b:0,x:2});return'x + x + x = <b>3x</b>';}},
  {ad:'x’e değer ver',metin:'Üstüne 2 TL’lik poşet aldık. Kalemin fiyatını değiştir.',ayar:{ad:'x (TL)',ilk:2,min:1,max:6},ciz:x=>k({a:3,b:2,x}),kural:'x yerine sayıyı yaz: önce çarp, sonra topla.'},
  {ad:'x’leri topla',metin:'2 tane x vardı. Yanına x ekle, toplam kaç x oldu?',ayar:{ad:'Eklenen x',ilk:1,min:1,max:3},ciz(n){k({a:2+n,b:0,x:2});return`2x + ${n===1?'':n}x = <b>${2+n}x</b>`;},kural:'Aynı harfli terimlerde öndeki sayıları topla.'},
  {ad:'Tuzak',metin:'2x + 3 neden 5x olmaz? x’i değiştir, sarı küplere bak.',ayar:{ad:'x',ilk:2,min:2,max:6},ciz(x){k({a:2,b:3,x});return`2x + 3 = <b>${2*x+3}</b><br>5x = ${5*x}`;},kural:'Tek başına duran sayı x’e karışmaz. 2x + 3 böyle kalır.'},
  {ad:'Birlikte çözelim',metin:'x = 4 iken 3x + 2 kaçtır?',ciz(){k({a:3,b:2,x:4});},satirlar:[
   ['x yerine 4 yaz: 3 · 4 + 2'],['Önce çarp: 3 · 4 = 12'],['Sonra topla: 12 + 2 = <b>14</b>']]},
  {ad:'Sıra sende',soru:0,ipucu:'Mor küpler 4 · 5 eder. Bundan 3 çıkar.',yardim:()=>k({a:4,b:0,x:5})},
  {ad:'Sıra sende',soru:1},
  {ad:'Aklında kalsın',son:1,ciz(){k({a:3,b:2,x:4});},ozet:[['3x','3 tane x','x + x + x'],['Değer bulma','x yerine sayıyı yaz','3 · 4 + 2 = 14'],['Toplama','yalnız aynı harfliler','2x + 5x = 7x']]}];};

A.t2h2=d=>{const k=P.ayarla(d);return[
  {ad:'Noktanın adresi',metin:'Ortadan başla: önce 3 birim yana, sonra 2 birim yukarı git.',ciz:()=>k({x:3,y:2})},
  {ad:'Birinci sayı: x',metin:'Yalnız birinci sayıyı değiştir. Nokta ne yana gidiyor?',ayar:{ad:'x',ilk:3,min:-5,max:5},ciz:x=>k({x,y:2}),kural:'x artıysa sağa, eksiyse sola gidilir.'},
  {ad:'İkinci sayı: y',metin:'Şimdi yalnız ikinci sayıyı değiştir.',ayar:{ad:'y',ilk:2,min:-5,max:5},ciz:y=>k({x:3,y}),kural:'y artıysa yukarı, eksiyse aşağı gidilir.'},
  {ad:'Dört bölge',metin:'Eksenler tahtayı dörde ayırır. Bölgeleri sırayla gez.',ayar:{ad:'Bölge',liste:[[3,3],[-3,3],[-3,-3],[3,-3]],yaz:([x,y])=>x>0?(y>0?'I':'IV'):(y>0?'II':'III')},ciz:([x,y])=>k({x,y}),kural:'Sağ üstten başla, sola dönerek say: I, II, III, IV.'},
  {ad:'Birlikte çözelim',metin:'C(0, −3) noktası nerededir?',ciz(){k({x:0,y:0});},satirlar:[
   ['x = 0: sağa sola gidilmez.'],['y = −3: 3 birim aşağı in.',()=>k({x:0,y:-3})],['Nokta <b>y ekseninin üzerinde</b>. Hiçbir bölgede değil.']]},
  {ad:'Sıra sende',soru:0,ipucu:'Nokta sol altta. Bölgeleri sağ üstten say.',yardim:()=>k({x:-2,y:-5})},
  {ad:'Sıra sende',soru:1,ipucu:'Nokta hangi çizginin üstünde?',yardim:()=>k({x:4,y:0})},
  {ad:'Aklında kalsın',son:1,ciz(){k({x:3,y:2});},ozet:[['x','önce yana','artı sağ, eksi sol'],['y','sonra dikey','artı yukarı, eksi aşağı'],['Sıra önemli','yer değiştirme','(3, 5) ≠ (5, 3)']]}];};

A.t2h3=d=>{const k=(i,x)=>{Object.assign(d,{i,x});return`Değişim: <b>${d.ciz()}</b>`;};return[
  {ad:'Hep aynı artış',metin:'Taksi 5 TL ile açılır. Kilometre ekle, sarı parçalara bak.',ayar:{ad:'Gidilen km',ilk:1,min:1,max:4},ciz:x=>k('t',x),kural:'Her adımda aynı miktar ekleniyorsa ilişki doğrusaldır.'},
  {ad:'Hep aynı azalış',metin:'Mum yanıyor. Saat ekle, her saatte ne kadar kısalıyor?',ayar:{ad:'Geçen saat',ilk:1,min:1,max:4},ciz:x=>k('m',x),kural:'Her adımda aynı miktar azalıyorsa ilişki yine doğrusaldır.'},
  {ad:'Değişen artış',metin:'Bu sayı her adımda ikiye katlanıyor. Sarı parçalar aynı mı?',ayar:{ad:'Adım',ilk:1,min:1,max:4},ciz:x=>k('k',x),kural:'Artış her adımda değişiyorsa ilişki doğrusal değildir.'},
  {ad:'Birlikte çözelim',metin:'x = 0, 1, 2, 3 için y = 4, 7, 10, 13. x = 5 iken y kaçtır?',ciz(){k('c',3);},satirlar:[
   ['Artışlar +3, +3, +3. Hep aynı: <b>doğrusal</b>, değişim hızı 3.'],['x = 4 için 3 ekle: 13 + 3 = 16',()=>k('c',4)],['x = 5 için bir 3 daha: 16 + 3 = <b>19</b>']]},
  {ad:'Sıra sende',soru:0,ipucu:'Sarı parçanın üstündeki sayıya bak.',yardim:()=>k('s1',2)},
  {ad:'Sıra sende',soru:1,ipucu:'Burada artışlar 1, 2, 4, 8: hep aynı değil.',yardim:o=>o?k('s2',3):k('k',4)},
  {ad:'Aklında kalsın',son:1,ciz(){k('t',4);},ozet:[['Hep aynı artış','doğrusal','5, 8, 11, 14'],['Hep aynı azalış','doğrusal','17, 13, 9, 5'],['Değişen artış','doğrusal değil','2, 4, 8, 16']]}];};

A.t2h4=d=>{const k=P.ayarla(d);return[
  {ad:'Bir makine düşün',metin:'x makineye girer, 2 ile çarpılır, 3 eklenir. Çıkan sayıya f(x) deriz.',ciz:()=>k({m:2,n:3,x:4})},
  {ad:'Giren sayı',metin:'Makineye başka sayılar at.',ayar:{ad:'Giren x',ilk:4,min:-3,max:6},ciz:x=>k({m:2,n:3,x}),kural:'f(4), “x yerine 4 yaz” demektir. Çarpma işareti değildir.'},
  {ad:'Başlangıç: n',metin:'Makineye hep 0 atıyoruz. Eklenen sayıyı değiştir.',ayar:{ad:'Eklenen n',ilk:3,min:0,max:6},ciz:n=>k({m:2,n,x:0}),kural:'x = 0 iken çıkan sayı n’dir. Buna başlangıç değeri denir.'},
  {ad:'Değişim: m',metin:'Taksi: açılış 5 TL, her km 3 TL. x’i birer birer artır.',ayar:{ad:'x (km)',ilk:0,min:0,max:5},ciz(x){k({m:3,n:5,x});return`f(x) = 3x + 5<br>${[...Array(x+1)].map((_,i)=>i===x?`<b>${3*i+5}</b>`:3*i+5).join(', ')}`;},kural:'x bir artınca sonuç m kadar değişir. Burada hep 3 artar.'},
  {ad:'Birlikte çözelim',metin:'f(x) = −2x + 1 ise f(3) kaçtır?',gizli:1,satirlar:[
   ['x yerine 3 yaz: −2 · 3 + 1',()=>k({m:-2,n:1,x:3})],['Önce çarp: −2 · 3 = −6'],['Sonra 1 ekle: −6 + 1 = <b>−5</b>']]},
  {ad:'Sıra sende',soru:0,ipucu:'Makinenin yaptığını sırayla yap: önce çarp, sonra ekle.',yardim:()=>k({m:2,n:3,x:4})},
  {ad:'Sıra sende',soru:1,ipucu:'Burada x = 4 attık, −2 çıktı. 0 çıkması için kaç atmalı?',yardim:o=>k({m:1,n:-6,x:o?6:4})},
  {ad:'Aklında kalsın',son:1,ciz(){k({m:3,n:5,x:4});},ozet:[['f(4)','x yerine 4 yaz','3 · 4 + 5 = 17'],['m','x bir artınca değişim','her km 3 TL'],['n','başlangıç değeri','açılış 5 TL']]}];};

A.t2h5=d=>{const k=P.ayarla(d),y=o=>{k(o);return fx(d.m,d.n);};return[
  {ad:'Kural yol çizer',metin:'Kuraldaki noktaları birleştirince dümdüz bir yol çıkar.',ciz:()=>y({m:1,n:1,x:2})},
  {ad:'Başlangıç: n',metin:'Yalnız n’yi değiştir. Yol nereye kayıyor?',ayar:{ad:'n',ilk:1,min:-3,max:3},ciz:n=>y({m:1,n,x:0}),kural:'n, yolun y eksenini kestiği yerdir.'},
  {ad:'Eğim: m',metin:'Şimdi yalnız m’yi değiştir. Yol nasıl eğiliyor?',ayar:{ad:'m',ilk:1,min:-2,max:2},ciz:m=>y({m,n:1,x:0}),kural:'m artıysa yol yükselir, eksiyse alçalır, 0 ise dümdüz gider.'},
  {ad:'Eğimi say',metin:'Treni birer birer ilerlet. Her adımda kaç yükseliyor?',ayar:{ad:'x',ilk:0,min:-2,max:3},ciz(x){k({m:2,n:-1,x});return`f(x) = 2x − 1<br>f(${say(x)}) = <b>${say(2*x-1)}</b>`;},kural:'Eğim 2: her 1 sağa gidişte 2 yukarı.'},
  {ad:'Birlikte çözelim',metin:'(1, 1) ve (2, 3) noktalarından geçen yolun kuralı nedir?',ciz(){k({m:2,n:-1,x:1});},satirlar:[
   ['x 1 arttı, y 2 arttı: eğim <b>2</b>',()=>k({m:2,n:-1,x:2})],['(1, 1) noktasını yaz: 1 = 2 · 1 + n, yani n = <b>−1</b>'],['Kural: <b>f(x) = 2x − 1</b>']]},
  {ad:'Sıra sende',soru:0,ipucu:'Yeşil nokta y ekseninde nerede?',yardim:()=>k({m:4,n:-3,x:0})},
  {ad:'Sıra sende',soru:1,ipucu:'Yolu soldan sağa parmağınla izle.',yardim:()=>k({m:-1,n:2,x:0})},
  {ad:'Aklında kalsın',son:1,ciz(){k({m:1,n:1,x:2});},ozet:[['n','y eksenini kestiği yer','(0, n)'],['m artı','yol yükselir','2x + 1'],['m eksi','yol alçalır','−x + 2']]}];};

A.t2h6=d=>{const k=P.ayarla(d,{m:15,n:20,x:3}),tablo=(m,n,s=[0,1,2,3])=>`<table><tr><th scope="row">Saat</th>${s.map(i=>`<td>${i}</td>`).join('')}</tr><tr><th scope="row">TL</th>${s.map(i=>`<td>${m*i+n}</td>`).join('')}</tr></table>`;return[
  {ad:'Kural',metin:'Bisiklet kiralama: başta 20 TL, her saat için 15 TL.',ciz(){k({x:0});return fx(15,20);}},
  {ad:'Grafik',metin:'Saati artır, ücretin yolda nasıl yükseldiğine bak.',ayar:{ad:'Saat',ilk:0,min:0,max:8},ciz(x){k({x});return`${x} saat: <b>${15*x+20} TL</b>`;},kural:'Grafik, gidişi bir bakışta gösterir.'},
  {ad:'Tablo',metin:'Saat ücretini değiştir. Tabloda yan yana sayıların farkı ne oluyor?',ayar:{ad:'Saat ücreti (TL)',ilk:15,min:5,max:15,adim:5,dene:'Dene: − düğmesine bas.'},ciz(m){k({m});return tablo(m,20);},kural:'Yan yana iki sayının farkı saat ücretidir: m.'},
  {ad:'Tablodan kurala',metin:'Baştaki ücreti değiştir. Tabloda 0 saatin altına bak.',ayar:{ad:'Baştaki ücret (TL)',ilk:20,min:0,max:40,adim:10},ciz(n){k({n});return`${tablo(15,n)}${fx(15,n)}`;},kural:'0’ın altındaki sayı n, aradaki fark m’dir.'},
  {ad:'Birlikte çözelim',metin:'f(x) = 15x + 20. Ücret 110 TL ise kaç saat kiralanmış?',ciz(){k({x:0});},satirlar:[
   ['Eşitliği yaz: 15x + 20 = 110'],['20 çıkar: 15x = 90'],['15’e böl: x = <b>6 saat</b>',()=>k({x:6})]]},
  {ad:'Sıra sende',soru:0},
  {ad:'Sıra sende',soru:1,ipucu:'Baştaki 10 TL’yi ve 5 saatin ücretini topla.',yardim:o=>k({m:4,n:10,x:o?5:0})},
  {ad:'Aklında kalsın',son:1,ciz(){k({});},ozet:[['Kural','her x için kesin sonuç','15x + 20'],['Tablo','birkaç değeri hemen gösterir','20, 35, 50'],['Grafik','gidişi bir bakışta gösterir','yükselen yol']]}];};

A.t2h7=d=>{const k=P.ayarla(d),y=o=>{k(o);return`<b>${d.d}</b><br><small>mor: y = ${dogru(d.m,d.n)}<br>turuncu: y = ${dogru(d.p,d.r)}</small>`;},yaz=v=>v===-.5?'−'+kes(1,2):say(v);return[
  {ad:'Kesişen yollar',metin:'Eğimleri farklı iki yol tek bir noktada buluşur.',ciz:()=>y({m:2,n:1,p:.5,r:-2})},
  {ad:'Paralel yollar',metin:'Turuncunun eğimini büyüt, morun eğimi olan 2’ye getir.',ayar:{ad:'Turuncu eğim',ilk:0,min:0,max:2},ciz:p=>y({m:2,n:1,p,r:-3}),kural:'Eğimler eşit, başlangıçlar farklıysa yollar paraleldir.'},
  {ad:'Çakışık yollar',metin:'Eğimler eşit. Turuncunun başlangıcını 1’e getir.',ayar:{ad:'Turuncu başlangıç',ilk:-1,min:-3,max:1},ciz:r=>y({m:2,n:1,p:2,r}),kural:'Eğimler de başlangıçlar da eşitse iki yol üst üste gelir.'},
  {ad:'Dik yollar',metin:'Morun eğimi 2. Hangi eğimde köşe tam dik oluyor?',ayar:{ad:'Turuncu eğim',liste:[-2,-1,-.5],yaz},ciz(p){k({m:2,n:1,p,r:1});return`2 · (${yaz(p)}) = <b>${say(2*p)}</b><br><b>${d.d}</b>`;},kural:'Eğimlerin çarpımı −1 ise yollar diktir.'},
  {ad:'Birlikte çözelim',metin:'y = 3x + 1 yoluna dik olan y = mx + 5 yolunda m kaçtır?',ciz(){k({m:3,n:1,p:-1/3,r:5});d.yalniz();},satirlar:[
   ['Dik yollarda çarpım −1 olmalı: 3 · m = −1'],['İki yanı 3’e böl.'],[`m = <b>−${kes(1,3)}</b>`,()=>k({m:3,n:1,p:-1/3,r:5})]]},
  {ad:'Sıra sende',soru:0,ipucu:'Paralel yolun eğimi de 4 olmalı.',yardim:o=>{k({m:4,n:-1,p:4,r:7});if(!o)d.yalniz();}},
  {ad:'Sıra sende',soru:1,ipucu:'5 ile çarpınca −1 eden sayıyı ara.',yardim:o=>{k({m:5,n:0,p:-.2,r:0});if(!o)d.yalniz();}},
  {ad:'Aklında kalsın',son:1,ciz(){k({m:2,n:1,p:-.5,r:1});},ozet:[['Paralel','eğimler eşit, n’ler farklı','2x + 1 ile 2x − 3'],['Çakışık','ikisi de eşit','aynı yol'],['Dik','eğimlerin çarpımı −1',`2 ile −${kes(1,2)}`]]}];};

A.t2h8=d=>{const k=P.ayarla(d);return[
  {ad:'Sırayla yapılacaklar',metin:'Algoritma, sırası belli ve açık adımlardır. Tren üç adımı sırayla yapıyor.',ciz(){k({x:2});return'1. oku → 2. karar ver → 3. yaz';}},
  {ad:'Karar',metin:'x’i değiştir. Tren hangi yola giriyor?',ayar:{ad:'x',ilk:2,min:-4,max:4,dene:'Dene: − düğmesine basıp 0’ın altına in.'},ciz:x=>k({x}),kural:'Sorunun cevabı evetse bir yol, hayırsa öbür yol çalışır.'},
  {ad:'Sıra önemli',metin:'Tren önce x’i okur. Okumasaydı y’yi hesaplayamazdı.',ciz(){k({x:3});return'x = 3 okundu, y = 3 · 3 = <b>9</b>';}},
  {ad:'Birlikte çözelim',metin:'x = −4 girilirse çıktı kaç olur?',gizli:1,satirlar:[
   ['Soru: −4 ≥ 0 mı? <b>Hayır.</b>',()=>k({x:-4})],['Hayır yolunda y = −x hesaplanır.'],['y = −(−4) = <b>4</b>']]},
  {ad:'Sıra sende',soru:0},
  {ad:'Sıra sende',soru:1},
  {ad:'Aklında kalsın',son:1,ciz(){k({x:-4});},ozet:[['1. Oku','sayıyı al','x = −4'],['2. Karar ver','doğru yolu seç','y = −x'],['3. Yaz','sonucu göster','y = 4']]}];};
})();
