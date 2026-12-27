/* 1. tema · Sayılar ve Nicelikler: derslerin adımları. Sahneler ada1.js içinde; alanların anlamı README'de. */
(function(){
'use strict';
const D=DD,A=D.adimlar,P=D.P,kes=D.kes,kok=D.kok,say=D.say,u=(a,x)=>`${a}<sup>${x}</sup>`;

A.t1h1=d=>{const k=P.ayarla(d,{p:3,q:4,kr:null});return[
  {ad:'Hatırla',metin:`Bütünü 4 eşit parçaya böldük, 3 parçasını aldık. Bu ${kes(3,4)} demektir.`,ciz:()=>k({p:3,q:4,kr:null})},
  {ad:'Ondalık yazılış',metin:'Her parça dörtte bir. Parça ekle, bayrağın yerine bak.',ayar:{ad:'Parça',ilk:1,min:1,max:8},ciz:n=>k({p:n,q:4,kr:null}),kural:'Payı paydaya böl: sayının ondalık yazılışını bulursun.'},
  {ad:'Eksi sayılar',metin:'Eksi sayılar sıfırın solundadır. Parça ekle, bayrak ne yana gidiyor?',ayar:{ad:'Parça',ilk:1,min:1,max:8},ciz:n=>k({p:-n,q:4,kr:null}),kural:'Sola gittikçe sayı küçülür. Sağdaki sayı hep daha büyüktür.'},
  {ad:'Birlikte çözelim',metin:`${kes(-3,4)} mü büyük, ${kes(-2,3)} mü?`,ciz(){k({p:-3,q:4,kr:[-2,3]});},satirlar:[
   [`Paydaları 12 yap: ${kes(-3,4)} = ${kes(-9,12)} ve ${kes(-2,3)} = ${kes(-8,12)}`,()=>k({p:-9,q:12,kr:[-8,12]})],
   [`Sıfıra yakın olan ${kes(-8,12)}. Yani daha sağda.`],
   [`Büyük olan: <b>${kes(-2,3)}</b>`,()=>k({p:-3,q:4,kr:[-2,3]})]]},
  {ad:'Sıra sende',soru:0,ipucu:'Bütün 4 parçaya bölündü, 1 parçası alındı.',yardim:()=>k({p:1,q:4,kr:null})},
  {ad:'Sıra sende',soru:1,ipucu:'En solda duran bayrağa bak.',yardim:()=>k({p:-3,q:4,kr:[-1,2]})},
  {ad:'Aklında kalsın',son:1,ciz(){k({p:3,q:4,kr:null});},ozet:[['Ondalık yazılış','payı paydaya böl',`${kes(3,4)} = 0,75`],['Sayı doğrusu','sağdaki daha büyük','0,75 &gt; 0,5'],['Eksi sayılar','sıfıra yakın olan büyük','−0,5 &gt; −0,75']]}];};

A.t1h2=d=>{const k=P.ayarla(d);return[
  {ad:'Hatırla',metin:`Aynı sayıyı kendisiyle çarpmanın kısa yolu üstür. ${u(2,3)}, üç tane 2’nin çarpımıdır.`,ciz:()=>k({a:2,n:3})},
  {ad:'Üssü artır',metin:'Üs her arttığında küpler nasıl değişiyor?',ayar:{ad:'Üs',ilk:1,min:1,max:6},ciz:n=>k({a:2,n}),kural:'Üs, tabanın kaç kez çarpılacağını söyler.'},
  {ad:'Üssü azalt',metin:'Üssü birer birer azalt. Her adımda yarısı kalır.',ayar:{ad:'Üs',ilk:2,min:-3,max:2,dene:'Dene: − düğmesine bas.'},ciz:n=>k({a:2,n}),kural:'Sıfırıncı kuvvet 1’dir. Eksi üs sayıyı eksi yapmaz, kesir yapar.'},
  {ad:'Taban eksiyse',metin:'Taban −2 olsun. Üs tek mi, çift mi? İşarete bak.',ayar:{ad:'Üs',ilk:1,min:1,max:6},ciz:n=>k({a:-2,n}),kural:'Çift üste sonuç artı, tek üste sonuç eksi olur.'},
  {ad:'Birlikte çözelim',metin:`${u('(−2)',3)} ile ${u('−2',4)} kaçtır?`,gizli:1,satirlar:[
   [`${u('(−2)',3)} = (−2) · (−2) · (−2) = <b>−8</b>`,()=>k({a:-2,n:3})],
   [`${u('−2',4)}: parantez yok, üs yalnız 2’nin. ${u(2,4)} = 16`,()=>k({a:2,n:4})],
   [`Eksi işareti başta kalır: ${u('−2',4)} = <b>−16</b>`]]},
  {ad:'Sıra sende',soru:0,ipucu:'Küp sayısı her adımda 2 katına çıktı.',yardim:o=>k({a:2,n:o?5:3})},
  {ad:'Sıra sende',soru:1,ipucu:`Renkli parça ${u(2,'−1')}: bütünün yarısı.`,yardim:()=>k({a:2,n:-1})},
  {ad:'Aklında kalsın',son:1,ciz(){k({a:2,n:3});},ozet:[['Üs','kaç kez çarpılır',`${u(2,3)} = 2 · 2 · 2`],['Sıfırıncı kuvvet','sonuç 1',`${u(2,0)} = 1`],['Eksi üs','kesir olur',`${u(2,'−3')} = ${kes(1,8)}`]]}];};

A.t1h3=d=>{const k=(...x)=>{d.kup(...x);},b=x=>d.bakis(x),yedi=j=>j<3?P.TUR:P.MOR,yok=()=>d.sifirla(),bitir=(o,...x)=>{k(...x);if(o)d.C.sevin();};return[
  {ad:'Hatırla',metin:`${u(2,3)}, üç tane 2’nin çarpımıdır. Üs, kaç tane 2 olduğunu söyler.`,bak:b('c'),ciz(){k('c',2,3,0);return`${u(2,3)} = 2 · 2 · 2 = <b>8</b>`;}},
  {ad:'Çarpma',metin:'Turuncuların yanına mor 2’ler ekle. Toplam kaç tane 2 oldu?',bak:b('c'),ayar:{ad:'Mor 2’ler',ilk:1,min:1,max:5},
   ciz(n){k('c',2,3,n);return`${u(2,3)} · ${u(2,n)} = ${u(2,'3+'+n)} = <b>${u(2,3+n)}</b>`;},kural:'Taban aynıysa, çarparken üsleri topla.'},
  {ad:'Bölme',metin:'Alttaki her 2, üstteki bir 2’yi götürür. Geriye kaç tane 2 kalır?',bak:b('b'),ayar:{ad:'Alttaki 2’ler',ilk:1,min:1,max:5},
   ciz(n){k('b',2,5,n);return`${u(2,5)} ÷ ${u(2,n)} = ${u(2,'5−'+n)} = <b>${u(2,5-n)}</b>${n===5?' = <b>1</b>':''}`;},kural:'Taban aynıysa, bölerken üsleri çıkar.'},
  {ad:'Üssün üssü',metin:`Her sırada ${u(2,3)} var. Sıra ekle ve bütün 2’leri say.`,bak:b('u'),ayar:{ad:'Sıra sayısı',ilk:1,min:1,max:4},
   ciz(n){k('u',2,3,n);return`(${u(2,3)})<sup>${n}</sup> = ${u(2,'3·'+n)} = <b>${u(2,3*n)}</b>`;},kural:'Üssün üssü varsa üsleri çarp.'},
  {ad:'Birlikte çözelim',metin:`(${u(2,3)} · ${u(2,4)}) ÷ ${u(2,5)} kaçtır?`,bak:b('b'),gizli:1,ciz:yok,satirlar:[
   [`Önce çarpma. Üsleri topla: ${u(2,3)} · ${u(2,4)} = <b>${u(2,7)}</b>`,()=>k('c',2,3,4)],
   [`Sonra bölme. Üsleri çıkar: ${u(2,7)} ÷ ${u(2,5)} = <b>${u(2,2)}</b>`,()=>k('b',2,7,5,{renk:yedi})],
   [`İki tane 2 kaldı: 2 · 2 = <b>4</b>`,()=>k('c',2,2,0,{bas:5,renk:()=>P.MOR})]]},
  {ad:'Sıra sende',soru:0,bak:b('c'),ciz:yok,ipucu:'Küpleri say.',yardim:o=>bitir(o,'c',5,2,3)},
  {ad:'Sıra sende',soru:1,bak:b('c'),ciz:yok,ipucu:'Küpleri say.',yardim:o=>bitir(o,'u',3,2,2)},
  {ad:'Üç kural',son:1,bak:b('c'),ciz:()=>k('c',2,3,4),ozet:[['Çarpma','üsleri topla',`${u(2,3)} · ${u(2,4)} = ${u(2,7)}`],['Bölme','üsleri çıkar',`${u(2,5)} ÷ ${u(2,3)} = ${u(2,2)}`],['Üssün üssü','üsleri çarp',`(${u(2,3)})<sup>2</sup> = ${u(2,6)}`]]}];};

A.t1h4=d=>{const k=P.ayarla(d);return[
  {ad:'Hatırla',metin:'Kenarı 5 olan karede her sırada 5 küp, toplam 5 sıra vardır.',ciz(){k({n:25});return`5 · 5 = ${u(5,2)} = <b>25</b>`;}},
  {ad:'Kare alma',metin:'Kenarı büyüt. Karenin içinde kaç küp oldu?',ayar:{ad:'Kenar',ilk:2,min:1,max:10},ciz(n){k({n:n*n});return`${n} · ${n} = ${u(n,2)} = <b>${n*n}</b>`;},kural:'Bir doğal sayının karesi olan sayılara tam kare denir.'},
  {ad:'Karekök',metin:'Şimdi tersi: alanı biliyoruz, kenarı arıyoruz.',ayar:{ad:'Alan',liste:[16,25,36,49,64,81,100]},ciz(n){k({n});return`${kok(n)} = <b>${Math.sqrt(n)}</b>`;},kural:'Karekök, alanı bilinen karenin kenarını verir.'},
  {ad:'Tam kare mi?',metin:'Küp ekle. Hiç küp artmadan ne zaman kare olur?',ayar:{ad:'Küp sayısı',ilk:16,min:16,max:25},ciz(n){k({n});const s=Math.sqrt(n);return Number.isInteger(s)?`${n} <b>tam kare</b>`:`${n} tam kare değil, <b>${n-16} küp arttı</b>`;},kural:'Küp artıyorsa sayı tam kare değildir.'},
  {ad:'Birlikte çözelim',metin:'Alanı 144 cm² olan karenin çevresi kaç cm’dir?',gizli:1,satirlar:[
   [`Kenarı bul: 12 · 12 = 144, yani ${kok(144)} = <b>12 cm</b>`,()=>k({n:144})],
   ['Karenin 4 kenarı da eşittir.'],
   ['Çevre = 4 · 12 = <b>48 cm</b>']]},
  {ad:'Sıra sende',soru:0,ipucu:'Bir sıradaki küpleri say.',yardim:()=>k({n:36})},
  {ad:'Sıra sende',soru:1,ipucu:'49 küp tam kare oldu. Bir küp daha gelirse ne olur?',yardim:o=>k({n:o?50:49})},
  {ad:'Aklında kalsın',son:1,ciz(){k({n:49});},ozet:[['Kare','kendisiyle çarp',`${u(7,2)} = 49`],['Karekök','kenarı bul',`${kok(49)} = 7`],['Dikkat','ikiye bölmek değildir',`${kok(16)} = 4`]]}];};

A.t1h5=d=>{const k=P.ayarla(d),alcak={...d.gorunum,hedef:D.V(0,2.9,0),boy:7.4},y=n=>{k({n});const v=Math.sqrt(n);return Number.isInteger(v)?`${kok(n)} = <b>${v}</b>`:`${Math.floor(v)} &lt; ${kok(n)} &lt; ${Math.ceil(v)}<br>${kok(n)} ≈ <b>${say(v)}</b>`;};return[
  {ad:'Tam çıkmayan kök',bak:alcak,metin:'Turuncu karenin alanı 12. Kenarı 3’ten uzun, 4’ten kısa.',ciz:()=>y(12)},
  {ad:'İki tam kare arasında',bak:alcak,metin:'Alanı 9’dan 16’ya büyüt. Kenar cetvelde nereye gidiyor?',ayar:{ad:'Alan',ilk:9,min:9,max:16},ciz:y,kural:'Kök, iki yanındaki tam karelerin kökleri arasındadır.'},
  {ad:'Hangisine yakın?',metin:`6 ile 7’nin ortası 6,5’tir ve ${u('6,5',2)} = 42,25 eder.`,ayar:{ad:'Alan',ilk:38,min:37,max:48},ciz:y,kural:'Alan 42,25’ten küçükse kök 6’ya, büyükse 7’ye yakındır.'},
  {ad:'Birlikte çözelim',metin:`${kok(30)} yaklaşık kaçtır?`,gizli:1,satirlar:[
   [`${u(5,2)} = 25 ve ${u(6,2)} = 36. Demek ki 25 &lt; 30 &lt; 36.`,()=>k({n:30})],
   [`Köklerini al: 5 &lt; ${kok(30)} &lt; 6`],
   [`${u('5,5',2)} = 30,25 çok yakın: ${kok(30)} ≈ <b>5,5</b>`]]},
  {ad:'Sıra sende',soru:0,bak:alcak,ipucu:'Turuncu karenin kenarı hangi iki sayının arasında?',yardim:()=>k({n:10})},
  {ad:'Sıra sende',soru:1,ipucu:'Turuncu nokta cetvelde nerede?',yardim:()=>k({n:50})},
  {ad:'Aklında kalsın',son:1,ciz(){k({n:30});},ozet:[['Tam kareleri bul','iki yanına bak','25 &lt; 30 &lt; 36'],['Köklerini al','kök arada kalır',`5 &lt; ${kok(30)} &lt; 6`],['Ortayı dene','hangisine yakın?',`${u('5,5',2)} = 30,25`]]}];};

A.t1h6=d=>{const k=s=>{d.s=s;return d.ciz();},ad=s=>d.SAYI[s].h,ras=s=>`${k(s)}<br><b>${d.SAYI[s].s?'irrasyonel':'rasyonel'}</b>`;return[
  {ad:'Biten basamaklar',metin:`${kes(3,4)} sayısını ondalık yazdık. Basamaklar bitti.`,ciz:()=>ras('a')},
  {ad:'Tekrar eden basamaklar',metin:'Bu basamaklar hiç bitmiyor. Ama hep aynı rakamlar dönüyor.',ayar:{ad:'Sayı',liste:['b','c','d'],yaz:ad},ciz:ras,kural:'Basamaklar bitiyorsa ya da tekrar ediyorsa sayı rasyoneldir.'},
  {ad:'Düzensiz basamaklar',metin:'Bunlar ne bitiyor ne de düzenli tekrar ediyor.',ayar:{ad:'Sayı',liste:['f','k','g'],yaz:ad},ciz:ras,kural:'Ne bitiyor ne tekrar ediyorsa sayı irrasyoneldir.'},
  {ad:'Kök tuzağı',metin:'Kök işaretini görünce hemen karar verme. Önce kökü al.',ayar:{ad:'Sayı',liste:['e','f','h','i'],yaz:ad},ciz:ras,kural:'Doğal sayının kökü tam çıkarsa rasyonel, çıkmazsa irrasyoneldir.'},
  {ad:'Birlikte çözelim',metin:`${kok(16)}, 0,25 ve ${kok(18)}: hangisi irrasyonel?`,gizli:1,satirlar:[
   [`${kok(16)} = 4. Kök tam çıktı: rasyonel.`,()=>k('h')],
   [`0,25 = ${kes(1,4)}. Basamaklar bitti: rasyonel.`,()=>k('j')],
   [`${kok(18)} = 4,2426… Bitmiyor, tekrar etmiyor: <b>irrasyonel</b>`,()=>k('i')]]},
  {ad:'Sıra sende',soru:0,ipucu:'25 tam kare; 4 ve 9 da tam kare. Kalan hangisi?',yardim:()=>k('k')},
  {ad:'Sıra sende',soru:1,ipucu:'Bloklardaki rakamlara bak.',yardim:()=>k('b')},
  {ad:'Aklında kalsın',son:1,ciz(){k('f');},ozet:[['Bitiyor','rasyonel','0,75'],['Tekrar ediyor','rasyonel','0,333…'],['İkisi de değil','irrasyonel',`${kok(2)} = 1,4142…`]]}];};

A.t1h7=d=>{const k=P.ayarla(d);return[
  {ad:'Onun da yeri var',metin:`${kok(2)} irrasyoneldir ama sayı doğrusunda bir yeri vardır.`,ciz(){k({h:'2',t:1.4});return`${kok(2)} ≈ <b>1,41</b>`;}},
  {ad:'Yerini bul',metin:`Bayrağı ${kok(5)} sayısına götür. Karesi 5’e en yakın sayıyı ara.`,ayar:{ad:'Tahminin',ilk:2,min:2,max:3,adim:.1},ciz:t=>k({h:'5',t}),kural:'Karesi küçük kaldıysa sağa, büyük çıktıysa sola git.'},
  {ad:'Eksi kökler',metin:`Şimdi −${kok(2)} sayısını bul. Sıfırın solunda ara.`,ayar:{ad:'Tahminin',ilk:-1,min:-2,max:-1,adim:.1,dene:'Dene: − düğmesine bas.'},ciz:t=>k({h:'-2',t}),kural:`${kok(2)} ile −${kok(2)} sıfıra aynı uzaklıktadır.`},
  {ad:'Birlikte çözelim',metin:`${kok(5)} sayısı 2,2 ile 2,3 arasında mı?`,gizli:1,satirlar:[
   [`${u('2,2',2)} = 4,84. Bu 5’ten küçük.`,()=>k({h:'5',t:2.2})],
   [`${u('2,3',2)} = 5,29. Bu 5’ten büyük.`,()=>k({h:'5',t:2.3})],
   [`<b>Evet:</b> 2,2 &lt; ${kok(5)} &lt; 2,3`]]},
  {ad:'Sıra sende',soru:0,ipucu:'Sayı doğrusundaki her nokta bir gerçek sayıdır.',yardim:()=>k({h:'2',t:1.4})},
  {ad:'Sıra sende',soru:1,ipucu:'Bayrak 2’de: karesi 4. Biraz daha sağa gitmeli.',yardim:o=>k({h:'6',t:o?2.4:2})},
  {ad:'Aklında kalsın',son:1,ciz(){k({h:'5',t:2.2});},ozet:[['Rasyonel','biter ya da tekrar eder','0,75'],['İrrasyonel','bitmez, tekrar etmez',kok(2)],['Gerçek sayılar','ikisi birlikte','sayı doğrusunun tamamı']]}];};

A.t1h8=d=>{const k=P.ayarla(d);return[
  {ad:'Aralık nedir?',metin:'Mor çizgi, 1 ile 4 arasındaki bütün sayıları gösterir. 1 ve 4 de içinde.',ciz:()=>k({a:1,b:4,sol:true,sag:'d'})},
  {ad:'Uç dahil mi?',metin:'Sağdaki ucu çıkar, sonra geri al. Nokta ve parantez nasıl değişiyor?',dugme:['4’ü çıkar','4’ü geri al'],ciz:v=>k({a:1,b:4,sol:true,sag:v?'y':'d'}),kural:'Dolu nokta ve [ ]: uç dahil. Boş nokta ve ( ): uç dahil değil.'},
  {ad:'Sonsuz',metin:'Bu aralık sağa doğru hiç bitmez. Başladığı yeri değiştir.',ayar:{ad:'Sol uç',ilk:2,min:-4,max:4},ciz:a=>k({a,b:a+1,sol:false,sag:'s'}),kural:'∞ bir sayı değildir, yanında hep yuvarlak parantez olur.'},
  {ad:'Birlikte çözelim',metin:'[−2, 3) aralığında kaç tam sayı var?',ciz(){k({a:-2,b:3,sol:true,sag:'y'});},satirlar:[
   ['Solda köşeli parantez var: −2 <b>dahil</b>.'],
   ['Sağda yuvarlak parantez var: 3 <b>dahil değil</b>.'],
   ['−2, −1, 0, 1, 2: <b>5 tam sayı</b>']]},
  {ad:'Sıra sende',soru:0,ipucu:'Uçtaki nokta dolu mu, boş mu?',yardim:()=>k({a:2,b:3,sol:false,sag:'s'})},
  {ad:'Sıra sende',soru:1,ipucu:'Sarı küpleri say.',yardim:()=>k({a:1,b:4,sol:true,sag:'d'})},
  {ad:'Aklında kalsın',son:1,ciz(){k({a:1,b:4,sol:true,sag:'y'});},ozet:[['Köşeli [ ]','uç dahil','dolu nokta'],['Yuvarlak ( )','uç dahil değil','boş nokta'],['Sonsuz ∞','hep yuvarlak','(2, ∞)']]}];};
})();
