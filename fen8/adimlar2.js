/* 2. ünite · Yaşamı Kolaylaştıran Kuvvet: derslerin adımları. Alanlar README'de. */
(function(){
'use strict';
const D=DD,A=D.adimlar,P=D.P;

/* H3 · Kaldıraç. Programın sınırı: formül yok, yalnız oran-orantı.
   KONTROL: "kol 2 katına çıkınca kuvvet yarıya iner" dili ve 10 cm / 30 cm yol örneği öğretmence doğrulansın. */
A.t2h3=d=>{const k=P.ayarla(d,{yk:1,kk:2,N:60,bas:false,yaz:'sayi',cm:false,olcu:true}),pay={2:'yarısı',3:'üçte biri',4:'dörtte biri'};return[
  {ad:'Hatırla',metin:'Kaldıraç, bir destek üstünde dönen sert bir çubuktur.',ciz(){k({yaz:'ad'});return'<small>Kol: destekten yüke ya da kuvvete olan uzaklık.<br>Çubuğun ağırlığını saymıyoruz.</small>';}},
  {ad:'Kolu uzat',metin:'Yük 60 N. Kuvveti destekten uzaklaştır, kaç N yettiğine bak.',ayar:{ad:'Kuvvet kolu',ilk:1,min:1,max:4,yaz:n=>`${n} kat`},
   ciz(n){k({kk:n});return n===1?'Kollar eşit: <b>60 N</b> gerekir.':`Kuvvet yükün ${pay[n]}: <b>${60/n} N</b>`;},kural:'Kuvvet kolu 2 katına çıkınca kuvvet yarıya, 3 katına çıkınca üçte bire iner.'},
  {ad:'Ya yol?',metin:'Kola bas. Elin mi çok yol alıyor, yük mü?',dugme:['Kola bas','Bırak'],
   ciz(v){k({kk:3,bas:v});return v?'Yük <b>10 cm</b> çıktı, elin <b>30 cm</b> indi.':'60 N’luk yük, 20 N ile kalkacak.';},kural:'Kuvvetten kazanırsın ama yoldan kaybedersin.'},
  {ad:'Kolları karıştırma',metin:'Desteği kuvvete yaklaştır. Şimdi hangi kol uzun?',dugme:['Desteği kuvvete yaklaştır','Desteği geri al'],
   ciz(v){k(v?{yk:2,kk:1}:{});return v?'Kuvvet kolu kısa: <b>120 N</b> gerekir.':'Kuvvet kolu uzun: <b>30 N</b> yeter.';},kural:'Kuvvet kolu kısaysa yükten büyük kuvvet gerekir.'},
  {ad:'Birlikte çözelim',metin:'Yük 90 N. Yük kolu 20 cm, kuvvet kolu 60 cm. Kaç N gerekir?',ciz(){k({kk:3,N:90,yaz:'soru',cm:true});},satirlar:[
   ['60 cm, 20 cm’nin <b>3 katı</b>.'],
   ['Kuvvet kolu 3 katıysa kuvvet <b>üçte bire</b> iner.'],
   ['90 N’un üçte biri: <b>30 N</b>',()=>k({kk:3,N:90,cm:true})]]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede kol parçalarını say.',yardim:o=>k({yaz:o?'sayi':'soru'})},
  {ad:'Sıra sende',soru:1,ipucu:'Sahnedeki iki yol çizgisine bak.',yardim:o=>k({bas:true,olcu:o})},
  {ad:'Aklında kalsın',son:1,ciz(){k({kk:3});},ozet:[['Uzun kuvvet kolu','kuvvet küçülür','2 kat kol, yarı kuvvet'],['Yoldan kayıp','elin uzun yol alır','yük 10 cm, el 30 cm'],['Kısa kuvvet kolu','kuvvet büyür','yükten de fazla']]}];};

/* H1 · İş, enerji ve enerjinin korunumu (hazırlık halkası). */
A.t2h1=d=>{const k=(mod,n=1,o={})=>{Object.assign(d,{mod,n,itiyor:false,is:null},o);d.ciz();};return[
  {ad:'Hatırla',metin:'Kuvvet uygular ve cismi kuvvet yönünde hareket ettirirsen iş yaparsın.',ciz(){k('kaldir');return'<small>Enerji, iş yapabilme yeteneğidir.</small>';}},
  {ad:'Kutuyu kaldır',metin:'Kutuyu basamak basamak çıkar. İki sütunu izle.',ayar:{ad:'Basamak',ilk:1,min:1,max:3},
   ciz(n){k('kaldir',n);return`İşin <b>${n} birim</b>, kutunun enerjisi <b>${n} birim</b>.`;},kural:'Yaptığın iş kadar enerji kutuya aktarılır.'},
  {ad:'Duvarı itmek',metin:'Duvarı var gücünle it. İş yaptın mı?',dugme:['Duvarı it','Bırak'],
   ciz(v){k('duvar',0,{itiyor:v});return v?'Kuvvet var, hareket yok: <b>iş yok</b>.':'Duvar yerinde duruyor.';},kural:'İş için hem kuvvet hem yer değiştirme gerekir.'},
  {ad:'Düşen kutu',metin:'Kutu üçüncü basamaktan düşüyor. Aşağı indir ve sütunları izle.',ayar:{ad:'Basamak',ilk:3,min:0,max:3,dene:'Dene: − düğmesine bas.'},
   ciz(n){k('dus',n);return`Yükseklik <b>${n}</b> + hareket <b>${3-n}</b> = <b>3 birim</b>`;},kural:'Enerji yok olmaz, türden türe dönüşür. Toplam aynı kalır.'},
  {ad:'Birlikte çözelim',metin:'Yüke 4 birim enerji gerekiyor. Makine kullanırsan daha az iş mi yaparsın?',ciz(){k('makine',4,{is:0});},satirlar:[
   ['Enerji yoktan var olmaz: 4 birimi birinin vermesi gerek.'],
   ['Sürtünme yoksa en az <b>4 birim iş</b> yaparsın.',()=>k('makine',4)],
   ['Makine işi azaltmaz, yalnız <b>kolaylaştırır</b>.']]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede kutu hareket ediyor mu?',yardim:()=>k('kaldir',2)},
  {ad:'Sıra sende',soru:1,ipucu:'İki sütunu karşılaştır.',yardim:o=>k('makine',4,{is:o?null:0})},
  {ad:'Aklında kalsın',son:1,ciz(){k('kaldir',3);},ozet:[['İş','kuvvet + hareket','duvarı itmek iş değil'],['Enerji','yok olmaz','türden türe dönüşür'],['Makine','işi azaltmaz','yalnız kolaylaştırır']]}];};

/* H2 · Basit makine: giriş–çıkış kuvveti; kuvvetten ve yoldan kazanç. */
A.t2h2=d=>{const k=(gk,ck,gy,cy,gizli=false)=>{Object.assign(d,{gk,ck,gy,cy,gizli});d.ciz();};return[
  {ad:'Hatırla',metin:'Sen makineye giriş kuvveti uygularsın. Makine yüke çıkış kuvveti uygular.',ciz(){k(60,60,1,1);return'<small>Her küp 10 N, her karo 1 m.</small>';}},
  {ad:'Kuvvetten kazan',metin:'Yük 60 N ve 1 m gidecek. Kazancı artır, küpleri ve karoları say.',ayar:{ad:'Kuvvet kazancı',ilk:1,min:1,max:3,yaz:n=>`${n} kat`},
   ciz(n){k(60/n,60,n,1);return`Sen <b>${60/n} N</b> ile <b>${n} m</b> çekersin.`;},kural:'Kuvvet kaça bölünürse yol o kadar katına çıkar.'},
  {ad:'İkisi birden?',metin:'Bu kez yoldan kazanmayı dene. Kuvvetine ne oluyor?',dugme:['Yoldan kazanmayı dene','Kuvvetten kazan'],
   ciz(v){v?k(60,30,1,2):k(30,60,2,1);return v?'Yük 2 m, sen 1 m. Ama <b>60 N</b> uyguladın.':'30 N uyguluyorsun ama <b>2 m</b> çekiyorsun.';},kural:'Kuvvetten ve yoldan aynı anda kazanamazsın.'},
  {ad:'Birlikte çözelim',metin:'Yük 90 N ve 1 m gidecek. Sen 3 m çekiyorsun. Kaç N uygularsın?',ciz(){k(30,90,3,1,true);},satirlar:[
   ['Senin yolun, yükün yolunun <b>3 katı</b>.'],
   ['O zaman kuvvetin <b>üçte bire</b> iner.'],
   ['90 N’un üçte biri: <b>30 N</b>',()=>k(30,90,3,1)]]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede küpler azaldı; karolara bak.',yardim:o=>k(30,60,o?2:1,1)},
  {ad:'Sıra sende',soru:1,ipucu:'Giriş ve çıkış küplerini karşılaştır.',yardim:o=>k(50,100,o?2:1,1)},
  {ad:'Aklında kalsın',son:1,ciz(){k(30,60,2,1);},ozet:[['Kuvvetten kazanç','az kuvvet, çok yol','30 N ile 2 m'],['Yoldan kazanç','az yol, çok kuvvet','60 N ile 1 m'],['İkisi birden','olmaz','iş azalmaz']]}];};

/* H4 · Sabit ve hareketli makara, makara sistemi. */
A.t2h4=d=>{const k=(tip,c=0,N=60,br='cm')=>{Object.assign(d,{tip,c,N,br});d.ciz();},AD={sabit:'Sabit',hareketli:'Hareketli',sistem:'İkisi'};return[
  {ad:'Hatırla',metin:'Makara, üstünden ip geçen ve dönen bir tekerlektir.',ciz(){k('sabit');return'<small>İpin ucunu sen çekersin, yük yükselir.</small>';}},
  {ad:'Üç düzenek',metin:'Yük 60 N. Düzeneği değiştir; kuvvete ve yönüne bak.',ayar:{ad:'Makara',liste:['sabit','hareketli','sistem'],yaz:x=>AD[x]},
   ciz(x){k(x);return x==='sabit'?'Aşağı çekersin: <b>60 N</b>':x==='hareketli'?'Yukarı çekersin: <b>30 N</b>':'Aşağı çekersin: <b>30 N</b>';},kural:'Sabit makara yönü değiştirir; hareketli makara kuvveti yarıya indirir.'},
  {ad:'Sabit makara tuzağı',metin:'Sabit makaranın ipini çek. Kuvvetten kazandın mı?',dugme:['İpi çek','Geri bırak'],
   ciz(v){k('sabit',v?1:0);return v?'İp <b>10 cm</b>, yük <b>10 cm</b>: kazanç yok.':'Yük 60 N, sen de 60 N uyguluyorsun.';},kural:'Sabit makara kuvveti azaltmaz, yalnız yönünü değiştirir.'},
  {ad:'Hareketli makara',metin:'İpi çek. Yük ne kadar yükseldi?',dugme:['İpi çek','Geri bırak'],
   ciz(v){k('hareketli',v?1:0);return v?'İpi <b>20 cm</b> çektin, yük <b>10 cm</b> çıktı.':'Yükü iki ip parçası birlikte taşıyor.';},kural:'Kuvvet yarıya iner, çektiğin ip 2 katına çıkar.'},
  {ad:'Birlikte çözelim',metin:'80 N’luk yükü sabit ve hareketli makarayla 1 m çıkaracaksın.',ciz(){k('sistem',0,80,'m');},satirlar:[
   ['Hareketli makara yükü iki ipe paylaştırır: <b>40 N</b>.'],
   ['İpi iki kat çekersin: <b>2 m</b>.',()=>k('sistem',1,80,'m')],
   ['Sabit makara yönü değiştirir: <b>aşağı</b> çekersin.']]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede yükü kaç ip parçası taşıyor?',yardim:o=>{k('hareketli');if(!o)d.eF.yaz('? N');}},
  {ad:'Sıra sende',soru:1,ipucu:'İpin ucundaki oka bak.',yardim:o=>k('sabit',o?1:0)},
  {ad:'Aklında kalsın',son:1,ciz(){k('sistem');},ozet:[['Sabit','yön değişir','kuvvet = yük'],['Hareketli','kuvvet yarıya iner','ip 2 kat'],['Sistem','yarım kuvvet','aşağı çekersin']]}];};
})();
