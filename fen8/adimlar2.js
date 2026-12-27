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
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede küpler azaldı; karolara bak.',yardim:o=>k(30,60,o?2:0,1)},
  {ad:'Sıra sende',soru:1,ipucu:'Giriş ve çıkış küplerini karşılaştır.',yardim:o=>k(50,100,o?2:0,1)},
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

/* H5 · Eğik düzlem ve vida. */
A.t2h5=d=>{const k=(mod,uz=2,W=120,o={})=>{Object.assign(d,{mod,k:uz,W,c:0,gizli:false},o);d.ciz();};return[
  {ad:'Hatırla',metin:'Eğik düzlemde yükü dik kaldırmaz, yatık yüzeyden çıkarırsın.',ciz(){k('rampa');return'<small>Yük 120 N, yükseklik 1 m.</small>';}},
  {ad:'Rampayı uzat',metin:'Yükseklik hep 1 m. Rampayı uzat; eğime ve kuvvete bak.',ayar:{ad:'Rampa',ilk:1,min:1,max:4,yaz:n=>`${n} m`},
   ciz(n){k('rampa',n);return n===1?'Dik kaldırırsan: <b>120 N</b>':`Kuvvet <b>${120/n} N</b>, yol <b>${n} m</b>`;},kural:'Rampa uzadıkça eğim ve kuvvet azalır, yol uzar.'},
  {ad:'Vida',metin:'Vida, silindire sarılmış eğik düzlemdir. İki vidayı da çevir.',dugme:['Vidaları çevir','Geri çıkar'],
   ciz(v){k('vida',2,120,{c:v?1:0});return v?'Sık diş <b>8 tur</b>, seyrek diş <b>4 tur</b>.':'İkisi de aynı derinliğe girecek.';},kural:'Sık dişli vida az kuvvetle döner ama çok tur ister.'},
  {ad:'Birlikte çözelim',metin:'200 N’luk yükü 4 m’lik rampayla 1 m yükseğe çıkaracaksın. Kaç N gerekir?',ciz(){k('rampa',4,200,{gizli:true});},satirlar:[
   ['Rampa, yüksekliğin <b>4 katı</b>.'],
   ['Kuvvet <b>dörtte bire</b> iner.'],
   ['200 N’un dörtte biri: <b>50 N</b>. Yapılan iş değişmez.',()=>k('rampa',4,200)]]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede rampa uzun; oka bak.',yardim:o=>k('rampa',o?4:2,120,{gizli:!o})},
  {ad:'Sıra sende',soru:1,ipucu:'İki vidanın tur sayısına bak.',yardim:()=>k('vida',2,120,{c:1})},
  {ad:'Aklında kalsın',son:1,ciz(){k('rampa',3);},ozet:[['Uzun rampa','az kuvvet, uzun yol','2 kat yol, yarı kuvvet'],['İş','değişmez','yalnız kolaylaşır'],['Vida','sarılmış rampa','sık diş: çok tur']]}];};

/* H6 · Çıkrık, çark ve kasnaklar. */
A.t2h6=d=>{const k=(mod,kol=2,W=60,o={})=>{Object.assign(d,{mod,kol,W,don:false,gizli:false,aci:0},o);d.ciz();};return[
  {ad:'Hatırla',metin:'Çıkrıkta kol ile silindir birlikte döner; ip silindire sarılır.',ciz(){k('cikrik');return'<small>Kol, silindirden uzağı dolaşır.</small>';}},
  {ad:'Kolu uzat',metin:'Yük 60 N. Kol, silindirin kaç katı olsun?',ayar:{ad:'Kol',ilk:1,min:1,max:4,yaz:n=>`${n} kat`},
   ciz(n){k('cikrik',n);return n===1?'Kazanç yok: <b>60 N</b>':`Kuvvet <b>${60/n} N</b> yeter.`;},kural:'Kol silindirin kaç katıysa kuvvet o kadar kata bölünür.'},
  {ad:'Çarklar',metin:'Büyük çarkı çevir. Küçük çark ne yöne dönüyor?',dugme:['Büyük çarkı çevir','Durdur'],
   ciz(v){k('cark',2,60,{don:v});return v?'Yönler <b>zıt</b>. Küçük çark <b>2 kat</b> çok döner.':'16 dişli ve 8 dişli iki çark.';},kural:'Birbirine geçen çarklar zıt yönde döner.'},
  {ad:'Kasnaklar',metin:'Kayışla bağlı kasnakları çevir. Yönleri aynı mı?',dugme:['Kasnakları çevir','Durdur'],
   ciz(v){k('kasnak',2,60,{don:v});return v?'Yönler <b>aynı</b>. Küçük kasnak daha hızlı.':'İki kasnağı bir kayış bağlıyor.';},kural:'Düz kayışlı kasnaklar aynı yönde döner; büyük olan daha az döner.'},
  {ad:'Birlikte çözelim',metin:'Kolun yarıçapı 40 cm, silindirinki 10 cm. 120 N’luk yük için kaç N?',ciz(){k('cikrik',4,120,{gizli:true});},satirlar:[
   ['40 cm, 10 cm’nin <b>4 katı</b>.'],
   ['Kuvvet <b>dörtte bire</b> iner.'],
   ['120 N’un dörtte biri: <b>30 N</b>',()=>k('cikrik',4,120)]]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede kol, silindirin 3 katı.',yardim:o=>k('cikrik',3,90,{gizli:!o})},
  {ad:'Sıra sende',soru:1,ipucu:'Sahnedeki iki oka bak.',yardim:()=>k('cark',2,60,{don:true})},
  {ad:'Aklında kalsın',son:1,ciz(){k('cikrik',3);},ozet:[['Çıkrık','uzun kol, az kuvvet','kol 3 kat: üçte bir'],['Çark','zıt yönde döner','küçük çark hızlı'],['Kasnak','aynı yönde döner','büyük kasnak yavaş']]}];};

/* H7 · Sınıflandırma ve bileşik makine. Programın sınırı: bileşik makinede hesap yok. */
A.t2h7=d=>{const k=(mod,o={})=>{Object.assign(d,{mod,ad:d.ad,don:false,vurgu:0,aci:0},o);d.ciz();};
 const AD={kaldirac:'Kaldıraç',sabit:'Sabit makara',rampa:'Eğik düzlem',masa:'Maşa',hareketli:'Hareketli makara',carklar:'Çarklar',cikrik:'Çıkrık',vida:'Vida'},GR=['kuvvetten kazanç','yoldan kazanç','yön değiştirir'],NO={kaldirac:0,sabit:2,rampa:0,masa:1,hareketli:0,carklar:2,cikrik:0,vida:0};return[
  {ad:'Hatırla',metin:'Basit makine; kuvvetten ya da yoldan kazandırır veya yönü değiştirir.',ciz(){k('sinif',{ad:'kaldirac'});return'<small>Üç taş, üç grup.</small>';}},
  {ad:'Grubunu bul',metin:'Makineyi değiştir. Hangi taşa konduğuna bak.',ayar:{ad:'Makine',liste:Object.keys(AD),yaz:x=>AD[x]},
   ciz(x){k('sinif',{ad:x});return`${AD[x]}: <b>${GR[NO[x]]}</b>`;},kural:'Basit makineler sağladığı kolaylığa göre gruplanır.'},
  {ad:'Bu da mı?',metin:'Elektrik motoru basit makine mi? Çalıştır ve düşün.',dugme:['Motoru çalıştır','Durdur'],
   ciz(v){k('motor',{don:v});return v?'Döner ama <b>basit makine değildir</b>.':'Sekiz basit makinenin arasında yok.';},kural:'Elektrikle çalışmak bir aleti basit makine yapmaz.'},
  {ad:'Bileşik makine',metin:'Bisikletin pedalını çevir. Hangi parçalar birlikte çalışıyor?',dugme:['Pedalı çevir','Durdur'],
   ciz(v){k('bisiklet',{don:v});return v?'Pedal kolu, çarklar ve zincir <b>birlikte</b> çalışıyor.':'Bisiklette birden çok basit makine var.';},kural:'Birkaç basit makine birlikte çalışırsa bileşik makine olur.'},
  {ad:'Birlikte çözelim',metin:'El arabası hangi basit makine gibi çalışır?',ciz(){k('araba');},satirlar:[
   ['Destek, öndeki <b>tekerlektir</b>.',()=>k('araba',{vurgu:1})],
   ['Yük ortada; sen kolun ucundan <b>kaldırırsın</b>.',()=>k('araba',{vurgu:3})],
   ['Kuvvet kolu uzun: <b>kaldıraç</b>, kuvvetten kazanç.']]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnedeki aleti düşün.',yardim:()=>k('motor',{don:true})},
  {ad:'Sıra sende',soru:1,ipucu:'Bisikletin parçalarına bak.',yardim:()=>k('bisiklet',{don:true})},
  {ad:'Aklında kalsın',son:1,ciz(){k('bisiklet');},ozet:[['Basit makine','sekiz tane','motor bunlardan değil'],['Gruplar','kuvvet, yol, yön','sabit makara: yön'],['Bileşik','birkaçı birlikte','bisiklet, makas']]}];};

/* H8 · Model tasarlama: seç, dene, yenile. */
A.t2h8=d=>{const k=(mod,o={})=>{Object.assign(d,{mod,uz:2,yk:1,kk:2},o);d.ciz();},SEC={sabit:['Sabit makara','sabit',{}],hareketli:['Hareketli','hareketli',{}],r2:['2 m rampa','rampa',{uz:2}],r3:['3 m rampa','rampa',{uz:3}]};return[
  {ad:'Hatırla',metin:'Önce problemi belirle, sonra makine seç, dene ve yenile.',ciz(){k('bos');return'<small>120 N’luk sandık, 1 m’lik raf.<br>Sen en çok 50 N uygulayabiliyorsun.</small>';}},
  {ad:'Model seç',metin:'Modelleri sırayla dene. Hangisi 50 N’u geçmiyor?',ayar:{ad:'Model',liste:Object.keys(SEC),yaz:x=>SEC[x][0]},
   ciz(x){k(SEC[x][1],SEC[x][2]);const F=d.guc();return`<b>${F} N</b> gerekiyor: ${F<=50?'bu olur':'olmaz'}.`;},kural:'Amaca uyan makine, gereken kuvveti sınırın altına indirendir.'},
  {ad:'Modeli yenile',metin:'2 m’lik rampa yetmedi. Modeli değiştirip yeniden dene.',dugme:['Rampayı 3 m yap','Yine 2 m yap'],
   ciz(v){k('rampa',{uz:v?3:2});return v?'<b>40 N</b>: sandık rafa çıkıyor.':'<b>60 N</b> gerekiyor: sandık çıkmıyor.';},kural:'Tutmayan modeli deneme sonucuna bakıp yenile.'},
  {ad:'Birlikte çözelim',metin:'Kaldıraç modelin çok kuvvet istiyor. Nasıl yenilersin?',ciz(){k('kaldirac',{yk:2,kk:1});},satirlar:[
   ['Kuvvet kolu kısa: <b>240 N</b> gerekiyor.'],
   ['Desteği yüke yaklaştır: <b>60 N</b>.',()=>k('kaldirac',{yk:1,kk:2})],
   ['Kuvvet kolunu uzat: <b>40 N</b>. Model tuttu.',()=>k('kaldirac',{yk:1,kk:3})]]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede henüz makine yok.',yardim:()=>k('bos')},
  {ad:'Sıra sende',soru:1,ipucu:'Sahnedeki kaldıraca bak.',yardim:o=>k('kaldirac',o?{yk:1,kk:3}:{yk:2,kk:1})},
  {ad:'Aklında kalsın',son:1,ciz(){k('rampa',{uz:3});},ozet:[['Belirle','zor olan ne?','ağır sandık'],['Seç ve dene','uygun makine','kuvveti ölç'],['Yenile','sonuca göre düzelt','rampayı uzat']]}];};
})();
