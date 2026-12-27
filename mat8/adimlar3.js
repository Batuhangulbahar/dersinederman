/* 3. tema · Geometrik Şekiller: derslerin adımları. Sahneler ada3.js içinde; alanların anlamı README'de. */
(function(){
'use strict';
const D=DD,A=D.adimlar,P=D.P,kes=D.kes,kok=D.kok,say=D.say,kare=x=>`${x}<sup>2</sup>`;

A.t3h1=d=>{const k=P.ayarla(d,{diz:false,sor:false});return[
  {ad:'Üç köşe, üç açı',metin:'Üçgenin üç kenarı, üç köşesi ve üç iç açısı vardır.',ciz(){k({A:60,B:70});return'60°, 70° ve 50°';}},
  {ad:'Açıları topla',metin:'Üç açıyı yan yana koyunca ne olur?',dugme:['Köşeleri yan yana diz','Köşeleri geri koy'],ciz(v){k({A:60,B:70,diz:v});return v?'60° + 70° + 50° = <b>180°</b>':'60° + 70° + 50° = ?';},kural:'Üçgenin iç açıları toplamı hep 180°’dir: düz bir çizgi.'},
  {ad:'Üçgenin türü',metin:'Turuncu açıyı büyüt. Üçgenin adı ne zaman değişiyor?',ayar:{ad:'Turuncu açı',ilk:60,min:40,max:110,adim:10,yaz:v=>v+'°'},ciz:v=>k({A:v,B:50}),kural:'En büyük açıya bak: 90°’den küçükse dar, 90° ise dik, büyükse geniş.'},
  {ad:'Birlikte çözelim',metin:'Açılar x, 2x ve 3x. x kaç derecedir?',gizli:1,satirlar:[
   ['Hepsini topla: x + 2x + 3x = 180°'],['6x = 180°, yani x = <b>30°</b>'],['Açılar 30°, 60° ve 90°: dik açılı üçgen',()=>k({A:90,B:60})]]},
  {ad:'Sıra sende',soru:0,ipucu:'İki açıyı topla, 180°’den çıkar.',yardim:o=>k({A:90,B:45,sor:!o})},
  {ad:'Sıra sende',soru:1,ipucu:'En büyük açı kaç derece?',yardim:()=>k({A:40,B:50})},
  {ad:'Aklında kalsın',son:1,ciz(){k({A:60,B:70});},ozet:[['Toplam','hep 180°','60° + 70° + 50°'],['Dik açılı','bir açı 90°','90°, 50°, 40°'],['Geniş açılı','bir açı 90°’den büyük','110°, 50°, 20°']]}];};

A.t3h2=d=>{const k=P.ayarla(d),s=o=>k(o).split('<br>')[1];return[
  {ad:'Karşıdaki kenar',metin:'Her açı, karşısındaki kenarla aynı renkte. Turuncu A açısının karşısı |BC|.',ciz(){k({A:80,B:60});}},
  {ad:'Açı büyürse',metin:'A açısını büyüt. Turuncu kenara ne oluyor?',ayar:{ad:'A açısı',ilk:40,min:40,max:110,adim:10,yaz:v=>v+'°'},ciz:v=>s({A:v,B:50}),kural:'Büyük açının karşısındaki kenar daha uzundur.'},
  {ad:'Açılar eşitse',metin:'A açısı 60°. B açısını da 60° yap.',ayar:{ad:'B açısı',ilk:40,min:40,max:60,adim:10,yaz:v=>v+'°'},ciz:v=>s({A:60,B:v}),kural:'Eşit açıların karşısındaki kenarlar da eşittir.'},
  {ad:'Birlikte çözelim',metin:'|AB| = 5, |BC| = 8, |AC| = 7. Açıları büyükten küçüğe sırala.',ciz(){k({A:82,B:60});},satirlar:[
   ['En uzun kenar |BC| = 8. Karşısında <b>A</b> var.'],['Sonra |AC| = 7 gelir. Karşısında <b>B</b> var.'],['En kısa |AB| = 5. Karşısında <b>C</b> var: A &gt; B &gt; C']]},
  {ad:'Sıra sende',soru:0,ipucu:'En kısa çubuğu bul.',yardim:()=>k({A:70,B:50})},
  {ad:'Sıra sende',soru:1,ipucu:'En uzun çubuğun rengine, sonra aynı renkteki açıya bak.',yardim:()=>k({A:80,B:60})},
  {ad:'Aklında kalsın',son:1,ciz(){k({A:80,B:60});},ozet:[['Büyük açı','karşısındaki kenar uzun','80° → |BC|'],['Küçük açı','karşısındaki kenar kısa','40° → |AB|'],['Eşit açılar','karşı kenarlar eşit','ikizkenar']]}];};

A.t3h3=d=>{const k=P.ayarla(d);return[
  {ad:'Üç çubuk',metin:'3, 4 ve 6 cm’lik çubukların uçları buluştu. Üçgen oldu.',ciz:()=>k({a:3,b:4,c:6})},
  {ad:'Uzun çubuk',metin:'Uzun çubuğu büyüt. Kısa çubuklar ne zaman yetişemiyor?',ayar:{ad:'Uzun çubuk (cm)',ilk:6,min:5,max:10},ciz:c=>k({a:3,b:4,c}),kural:'İki kısa kenarın toplamı, uzun kenardan büyük olmalı.'},
  {ad:'Üçüncü kenar',metin:'İki kenar 5 ve 7 cm. Üçüncü en az, en çok kaç olabilir?',ayar:{ad:'Üçüncü kenar (cm)',ilk:4,min:1,max:12},ciz:c=>k({a:5,b:7,c}),kural:'Üçüncü kenar, fark ile toplamın arasındadır: 2 &lt; x &lt; 12.'},
  {ad:'Birlikte çözelim',metin:'İki kenar 7 ve 12 cm. Üçüncü kenar en çok kaç tam cm olur?',gizli:1,satirlar:[
   ['Fark: 12 − 7 = 5. Kenar 5’ten büyük olmalı.',()=>k({a:7,b:12,c:5})],['Toplam: 12 + 7 = 19. Kenar 19’dan küçük olmalı.',()=>k({a:7,b:12,c:19})],['5 &lt; x &lt; 19. En büyük tam sayı <b>18 cm</b>',()=>k({a:7,b:12,c:18})]]},
  {ad:'Sıra sende',soru:0,ipucu:'2, 3 ve 6 buluşamadı: 2 + 3 küçük kaldı.',yardim:o=>k(o?{a:4,b:5,c:8}:{a:2,b:3,c:6})},
  {ad:'Sıra sende',soru:1,ipucu:'Üçüncü kenar 5 olunca çubuklar dümdüz yattı.',yardim:o=>k({a:3,b:8,c:o?9:5})},
  {ad:'Aklında kalsın',son:1,ciz(){k({a:3,b:4,c:6});},ozet:[['Toplam büyükse','üçgen kurulur','3 + 4 &gt; 6'],['Toplam eşitse','dümdüz yatar','3 + 4 = 7'],['Toplam küçükse','uçlar buluşmaz','3 + 4 &lt; 8']]}];};

A.t3h4=d=>{const k=P.ayarla(d,{ust:false}),ACIK={KKK:'üç kenar',KAK:'iki kenar ve aralarındaki açı',AKA:'iki açı ve aralarındaki kenar'};return[
  {ad:'Eş ne demek?',metin:'Bu iki üçgenin üç kenarı da eşit. Üst üste koyalım.',dugme:['Üst üste koy','Üçgenleri ayır'],ciz(v){k({k:'KKK',ust:v});return v?'ABC ≅ DEF, <b>eş</b>':'ABC ve DEF';},kural:'Üst üste tam oturan üçgenlere eş üçgenler denir.'},
  {ad:'Üç bilgi yeter',metin:'Renkli parçalar iki üçgende de eşit. Üç yolu da gör.',ayar:{ad:'Koşul',liste:['KKK','KAK','AKA'],yaz:x=>x},ciz(x){k({k:x});return ACIK[x];},kural:'K kenar, A açı demek. Bu üç koşuldan biri varsa üçgenler eştir.'},
  {ad:'Tuzak: üç açı',metin:'Bu kez yalnız açılar eşit. Yine oturacak mı?',dugme:['Üst üste koy','Üçgenleri ayır'],ciz(v){k({k:'AAA',ust:v});return v?'Turuncu <b>taştı</b>, eş değil':'Açılar eşit, kenarları bilmiyoruz';},kural:'Üç açının eşit olması yetmez. Boyları farklı olabilir.'},
  {ad:'Birlikte çözelim',metin:'ABC ≅ DEF, A açısı 40°, B açısı 60°. F açısı kaçtır?',ciz(){k({k:'ES'});},satirlar:[
   ['Harfler sırayla eşleşir: A ile D, B ile E, C ile F.'],['C açısı = 180° − 40° − 60° = 80°'],['F, C’nin eşi: F açısı = <b>80°</b>']]},
  {ad:'Sıra sende',soru:0,ipucu:'Burada üç açı eşitti ama turuncu taştı.',yardim:o=>k({k:o?'KKK':'AAA',ust:true})},
  {ad:'Sıra sende',soru:1,ipucu:'B’nin eşi E, C’nin eşi F.',yardim:o=>k({k:o?'BC':'ES'})},
  {ad:'Aklında kalsın',son:1,ciz(){k({k:'KKK'});},ozet:[['KKK','üç kenar','eş'],['KAK','iki kenar, aradaki açı','eş'],['AKA','iki açı, aradaki kenar','eş']]}];};

A.t3h5=d=>{const k=P.ayarla(d),y=v=>{k({k:v});return[6,7,8].map(x=>`${x} → <b>${say(x*v)}</b>`).join(', ');};return[
  {ad:'Büyüyen gölge',metin:'Lamba küçük üçgenin gölgesini büyütüyor. Şekli aynı, boyu farklı.',ciz(){k({k:2});return'Bunlar <b>benzer</b> üçgenler.';}},
  {ad:'Benzerlik oranı',metin:'Oranı büyüt. Kenarların hepsi aynı sayıyla mı çarpılıyor?',ayar:{ad:'Oran k',ilk:1,min:1,max:2.5,adim:.5},ciz:y,kural:'Benzer üçgenlerde bütün kenarlar aynı oranda büyür.'},
  {ad:'Açılar değişmez',metin:'Gölge büyüdü ama köşeler aynı kaldı. Açılar eşit.',ciz(){k({k:1.5});return'İki açı eşitse üçgenler <b>benzerdir</b> (AA).';}},
  {ad:'Birlikte çözelim',metin:'6 cm’lik kenar 9 cm oldu. 8 cm’lik kenar kaç cm olur?',ciz(){k({k:1});},satirlar:[
   ['Oranı bul: 9 ÷ 6 = <b>1,5</b>'],['Aynı oranla çarp: 8 · 1,5 = <b>12 cm</b>',()=>k({k:1.5})],['Dikkat: 3 ekleyip 11 demek yanlış olur.']]},
  {ad:'Sıra sende',soru:0,ipucu:'Küçük üçgenle gölgesinin açılarına bak.',yardim:()=>k({k:2})},
  {ad:'Sıra sende',soru:1,ipucu:'Oran 2 iken 6, 12 oldu. 5 kaç olur?',yardim:()=>k({k:2})},
  {ad:'Aklında kalsın',son:1,ciz(){k({k:2});},ozet:[['Açılar','hiç değişmez','eşit'],['Kenarlar','aynı sayıyla çarpılır','6 → 9, 8 → 12'],['AA','iki açı eşitse','benzer']]}];};

A.t3h6=d=>{const k=P.ayarla(d,{u3:[3,4,5],tasi:false});return[
  {ad:'Dik üçgen',metin:'Dik açının karşısındaki en uzun kenara hipotenüs denir. Öbür ikisi dik kenardır.',ciz(){k({});return'Dik kenarlar 3 ve 4';}},
  {ad:'Küpleri taşı',metin:'İki küçük karedeki küpler, büyük kareyi doldurur mu?',dugme:['Küpleri taşı','Küpleri geri al'],ciz(v){k({tasi:v});return`${kare(3)} + ${kare(4)} = 9 + 16 = <b>25</b>${v?`<br>25 = ${kare(5)}, hipotenüs <b>5</b>`:''}`;},kural:`Dik üçgende ${kare('a')} + ${kare('b')} = ${kare('c')} olur. Buna Pisagor bağıntısı denir.`},
  {ad:'Başka üçgenler',metin:'Başka dik üçgenlerde de küpler tam yetiyor mu?',ayar:{ad:'Kenarlar',liste:[[3,4,5],[6,8,10],[5,12,13]],yaz:u=>u.join(', ')},ciz(u){k({u3:u,tasi:true});const [a,b,c]=u;return`${kare(a)} + ${kare(b)} = ${kare(c)}<br>${a*a} + ${b*b} = <b>${c*c}</b>`;},kural:'Kenarlar değil, kareleri toplanır.'},
  {ad:'Birlikte çözelim',metin:'Hipotenüs 13 cm, bir dik kenar 5 cm. Öbür dik kenar kaç cm’dir?',gizli:1,satirlar:[
   [`Bağıntıyı yaz: ${kare(5)} + ${kare('b')} = ${kare(13)}`],[`${kare('b')} = 169 − 25 = 144`],[`b = ${kok(144)} = <b>12 cm</b>`,()=>k({u3:[5,12,13],tasi:true})]]},
  {ad:'Sıra sende',soru:0,ipucu:'Toplam 100 küp var. Kenarı kaç olan kare 100 küp alır?',yardim:o=>k({u3:[6,8,10],tasi:o})},
  {ad:'Sıra sende',soru:1,ipucu:'Küpler büyük kareyi tam doldurdu.',yardim:()=>k({u3:[5,12,13],tasi:true})},
  {ad:'Aklında kalsın',son:1,ciz(){k({tasi:true});},ozet:[['Hipotenüs','dik açının karşısı','en uzun kenar'],['Pisagor','kareleri topla',`${kare('a')} + ${kare('b')} = ${kare('c')}`],['Dikkat','yalnız dik üçgende','3, 4, 5']]}];};

A.t3h7=d=>{const k=P.ayarla(d);return[
  {ad:'Teraziyi kur',metin:'Bir yanda en uzun kenarın karesi, öbür yanda diğer iki karenin toplamı.',ciz:()=>k({a:6,b:8,c:10})},
  {ad:'Uzun kenarı değiştir',metin:'Uzun kenarı büyüt ya da küçült. Terazi ne yana eğiliyor?',ayar:{ad:'Uzun kenar',ilk:10,min:8,max:13,dene:'Dene: − ya da + düğmesine bas.'},ciz:c=>k({a:6,b:8,c}),kural:'Eşitse dik. Uzun kenarın karesi küçükse dar, büyükse geniş açılı.'},
  {ad:'Üç üçgeni tart',metin:'Aynı tartıyı başka üçgenlerde yap.',ayar:{ad:'Kenarlar',liste:[[5,12,13],[6,7,9],[4,5,8]],yaz:u=>u.join(', ')},ciz:([a,b,c])=>k({a,b,c}),kural:'Kenarın uzun olması yetmez. Karar için kareleri karşılaştır.'},
  {ad:'Birlikte çözelim',metin:'Kenarları 6, 8 ve 9 cm olan üçgenin türü nedir?',gizli:1,satirlar:[
   [`En uzun kenar 9: ${kare(9)} = 81`],[`Öbür ikisi: ${kare(6)} + ${kare(8)} = 36 + 64 = 100`],['81 &lt; 100: <b>dar açılı</b> üçgen',()=>k({a:6,b:8,c:9})]]},
  {ad:'Sıra sende',soru:0,ipucu:'Terazi dengede mi?',yardim:()=>k({a:5,b:12,c:13})},
  {ad:'Sıra sende',soru:1,ipucu:'Uzun kenarın karesi hafif kaldı. Sarı açıya bak.',yardim:()=>k({a:6,b:8,c:9})},
  {ad:'Aklında kalsın',son:1,ciz(){k({a:6,b:8,c:10});},ozet:[['Dik açılı','kareler eşit',`${kare('c')} = ${kare('a')} + ${kare('b')}`],['Dar açılı','uzun kenarın karesi küçük',`${kare('c')} &lt; ${kare('a')} + ${kare('b')}`],['Geniş açılı','uzun kenarın karesi büyük',`${kare('c')} &gt; ${kare('a')} + ${kare('b')}`]]}];};

A.t3h8=d=>{const k=P.ayarla(d,{sor:''});return[
  {ad:'Dik üçgeni gör',metin:'Duvar ile yer dik açı yapar. Merdiven bu dik üçgenin hipotenüsüdür.',ciz(){k({L:10,x:6,sor:'h'});return'Merdiven 10 m, duvara uzaklık 6 m';}},
  {ad:'Ayağı kaydır',metin:'Merdivenin ayağını oynat. Ne kadar yükseğe çıkıyor?',ayar:{ad:'Uzaklık (m)',ilk:6,min:1,max:9},ciz(x){k({L:10,x});const h=100-x*x,t=Number.isInteger(Math.sqrt(h));return`${kare(10)} − ${kare(x)} = ${h}<br>yükseklik ${t?'=':'≈'} <b>${say(Math.sqrt(h))} m</b>`;},kural:'Yüksekliğin karesi: merdivenin karesi eksi uzaklığın karesi.'},
  {ad:'Birlikte çözelim',metin:'13 m’lik merdivenin ayağı duvardan 5 m uzakta. Kaç m yükseğe çıkar?',ciz(){k({L:13,x:5,sor:'h'});},satirlar:[
   [`Dik üçgen var, Pisagor kullan: ${kare('h')} = ${kare(13)} − ${kare(5)}`],[`${kare('h')} = 169 − 25 = 144`],[`h = ${kok(144)} = <b>12 m</b>`,()=>k({L:13,x:5})]]},
  {ad:'Sıra sende',soru:0,ipucu:'Bu kez merdivenin boyu soruluyor: iki kareyi topla.',yardim:o=>k({L:15,x:9,sor:o?'':'L'})},
  {ad:'Sıra sende',soru:1},
  {ad:'Aklında kalsın',son:1,ciz(){k({L:10,x:6});},ozet:[['1. Çiz','verilenleri yaz','10 m ve 6 m'],['2. Bağıntıyı seç','dik üçgende Pisagor',`${kare('h')} = ${kare(10)} − ${kare(6)}`],['3. Çöz, kontrol et','hipotenüs en uzun mu?','8 &lt; 10']]}];};
})();
