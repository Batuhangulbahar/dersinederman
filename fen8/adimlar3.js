/* 3. ünite · Yaşamın Gizemi: derslerin adımları. Alanlar README'de. Sahneler: ada3.js.
   Program sınırı: nükleotid hesabı, bağ adı, pürin/pirimidin, büyüklük sıralaması ve bölünme evreleri yok. */
(function(){
'use strict';
const D=DD,A=D.adimlar;

/* H1 · Çekirdek, hücre bölünmesi, üreme */
A.t3h1=d=>[
  {ad:'Hatırla',metin:'Hücrenin yönetim merkezi çekirdektir. Kalıtım maddesi de oradadır.',ciz(){d.bolun(0,true);return'<small>Kalıtım maddesi, canlının kalıtsal bilgisini taşır.</small>';}},
  {ad:'Hücreyi böl',metin:'Yeni hücreler nereden gelir? Bölünme sayısını artır.',ayar:{ad:'Bölünme',ilk:0,min:0,max:3,yaz:n=>`${n} kez`},
   ciz(n){d.bolun(n);return n?`1 hücreden <b>${1<<n} hücre</b>`:'<b>1 hücre</b> var.';},kural:'Canlı, hücre bölünmesiyle büyür ve yarasını onarır.'},
  {ad:'Üreme',metin:'Yavru canlı üremeyle oluşur. İki yolu karşılaştır.',dugme:['Eşeyli üremeyi göster','Eşeysiz üremeyi göster'],
   ciz(v){d.ureme(v);return v?'İki üreme hücresi birleşti: <b>döllenme</b>':'<b>Eşeysiz üreme:</b> tek ebeveyn';},kural:'Eşeysiz üremede tek, eşeyli üremede iki ebeveyn vardır.'},
  {ad:'Birlikte çözelim',metin:'Bir bitkinin dalını diktik, yeni bir bitki oldu. Bu hangi üreme?',gizli:1,satirlar:[
   ['Kaç ebeveyn var? <b>Tek</b>: ana bitki.',()=>d.ureme(false)],
   ['İki üreme hücresi birleşti mi? <b>Hayır.</b>'],
   ['Öyleyse bu <b>eşeysiz üreme</b>.']]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede çekirdeğin içine bak.',yardim:()=>d.bolun(0,true)},
  {ad:'Sıra sende',soru:1,ipucu:'Sahnede iki hücre birleşiyor.',yardim:()=>d.ureme(true)},
  {ad:'Aklında kalsın',son:1,ciz(){d.bolun(2);},ozet:[['Çekirdek','yönetim merkezi','kalıtım maddesi içinde'],['Bölünme','büyütür, onarır','1 → 2 → 4'],['Üreme','eşeysiz ya da eşeyli','tek ya da iki ebeveyn']]}];

/* H2 · Kromozom, DNA, gen, nükleotid. KONTROL: "kromozom = paketlenmiş DNA" sadeleştirmesi (protein anlatılmaz). */
const IC={'kromozom':'<b>Kromozom:</b> paketlenmiş DNA','DNA':'Paket açılınca uzun <b>DNA</b> görünür.','gen':'<b>Gen:</b> bir özelliği belirleyen DNA bölümü','nükleotid':'<b>Nükleotid:</b> DNA’nın yapı birimi'};
A.t3h2=d=>[
  {ad:'Hatırla',metin:'Kalıtım maddesi çekirdektedir. Orada paketler hâlinde durur: bunlara kromozom denir.',ciz(){d.gor('çekirdek');}},
  {ad:'İçine bak',metin:'Kromozomun içinde ne var? Adım adım bak.',ayar:{ad:'Bakılan',liste:['kromozom','DNA','gen','nükleotid'],yaz:x=>x,dene:'Dene: › düğmesine bas.'},
   ciz(x){d.gor(x);return IC[x];},kural:'Nükleotidler DNA’yı kurar. Gen, DNA’nın bir bölümüdür.'},
  {ad:'Tersten kur',metin:'Şimdi küçük parçaları birleştir.',dugme:['Nükleotidleri birleştir','Dağıt'],
   ciz(v){d.birlestir(v);return v?'Nükleotidler birleşti: <b>DNA</b>':'Dağınık <b>nükleotidler</b>';},kural:'DNA nükleotidlerden kurulur. Genler birleşip nükleotid yapmaz.'},
  {ad:'Birlikte çözelim',metin:'Bezelyenin çiçek rengi bilgisi nerede saklanır?',gizli:1,satirlar:[
   ['Çiçek rengini bir <b>gen</b> belirler.',()=>d.gor('gen')],
   ['Gen, <b>DNA</b>’nın bir bölümüdür.',()=>d.gor('DNA')],
   ['DNA, çekirdekte <b>kromozom</b> hâlinde paketlidir.',()=>d.gor('kromozom')]]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnedeki tek parçaya bak.',yardim:()=>d.gor('nükleotid')},
  {ad:'Sıra sende',soru:1,ipucu:'Sahnede sarı olan, DNA’nın yalnız bir bölümü.',yardim:()=>d.gor('gen')},
  {ad:'Aklında kalsın',son:1,ciz(){d.gor('kromozom');},ozet:[['Nükleotid','DNA’nın yapı birimi','birleşip DNA olur'],['Gen','DNA’nın bir bölümü','bir özelliği belirler'],['Kromozom','paketlenmiş DNA','çekirdekte durur']]}];

/* H3 · DNA'nın yapısı */
const ESI={A:['nın','T'],T:['nin','A'],G:['nin','C'],C:['nin','G']};
A.t3h3=d=>[
  {ad:'Hatırla',metin:'DNA’nın yapı birimi nükleotiddir. Bir nükleotidde üç parça vardır.',ciz(){d.nuk();return'<small>Fosfat + şeker + azotlu organik baz</small>';}},
  {ad:'Merdiven',metin:'DNA iki zincirlidir. Burulmuş bir merdivene benzer.',dugme:['Merdiveni düzleştir','Yeniden bur'],
   ciz(v){d.merdiven(v);return v?'Dört baz: <b>A, T, G, C</b>':'<b>Çift sarmal</b>';},kural:'Yan kollar şeker ve fosfattan, basamaklar bazlardan oluşur.'},
  {ad:'Eşini bul',metin:'Bir baz seç. Karşısına hangisi gelir?',ayar:{ad:'Baz',liste:['A','T','G','C'],yaz:x=>x,dene:'Dene: › düğmesine bas.'},
   ciz(x){d.es(x);return`${x}’${ESI[x][0]} eşi <b>${ESI[x][1]}</b><br><small>A adenin · T timin · G guanin · C sitozin</small>`;},kural:'A ile T, G ile C eşleşir.'},
  {ad:'Kopyala',metin:'DNA kendini kopyalar. Zincirleri ayır ve bak.',dugme:['Zincirleri ayır','Baştan al'],
   ciz(v){d.kopya(v);return v?'<b>2 DNA</b>, dizileri aynı':'<b>1 DNA</b>';},kural:'Her eski zincir, karşısına yeni bir eş kurar.'},
  {ad:'Birlikte çözelim',metin:'Bir zincirde A T G C yazıyor. Karşı zinciri bulalım.',gizli:1,satirlar:[
   ['A’nın karşısına <b>T</b>, T’nin karşısına <b>A</b>.',()=>d.tam('ATGC',2)],
   ['G’nin karşısına <b>C</b>, C’nin karşısına <b>G</b>.',()=>d.tam('ATGC',4)],
   ['Karşı zincir: <b>T A C G</b>']]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnedeki üç parçayı oku.',yardim:()=>d.nuk()},
  {ad:'Sıra sende',soru:1,ipucu:'İlk basamak hazır: G’nin eşi C.',yardim:o=>d.tam('GAT',o?3:1)},
  {ad:'Aklında kalsın',son:1,ciz(){d.merdiven(false);},ozet:[['Çift zincir','burulmuş merdiven','kol: şeker, fosfat'],['Eşleşme','A–T ve G–C','ATGC → TACG'],['Kopyalama','zincirler ayrılır','2 aynı DNA']]}];

/* H4 · Mitoz ve mayoz. KONTROL: "mitozda 2, mayozda 4 hücre" ders kitabıyla doğrulansın. */
A.t3h4=d=>[
  {ad:'Hatırla',metin:'İki hücre bölünmesi var: mitoz ve mayoz. Örnek hücremizde 4 kromozom olsun.',ciz(){d.ana();}},
  {ad:'Mitoz',metin:'Yara kapanırken hücre böyle bölünür. Kromozomları say.',dugme:['Mitozla böl','Baştan al'],
   ciz(v){d.mitoz(v);return v?'<b>2 hücre</b>, her birinde 4 kromozom':'<b>1 hücre</b>, 4 kromozom';},kural:'Mitoz büyütür ve onarır. Kromozom sayısı aynı kalır.'},
  {ad:'Mayoz',metin:'Üreme hücreleri mayozla oluşur. Aşamaları ilerlet.',ayar:{ad:'Aşama',ilk:0,min:0,max:2,yaz:n=>['Başta','1.','2.'][n]},
   ciz(n){d.mayoz(n);return['<b>1 hücre</b>, 4 kromozom','<b>2 hücre</b>, her birinde 2 kromozom','<b>4 hücre</b>, her birinde 2 kromozom'][n];},kural:'Mayoz iki aşamalıdır: 4 hücre oluşur, kromozom sayısı yarıya iner.'},
  {ad:'Neden yarıya?',metin:'İki üreme hücresini birleştir.',dugme:['Döllenme olsun','Ayır'],
   ciz(v){d.dollen(v);return v?'2 + 2 = <b>4 kromozom</b>':'İki hücrede <b>2’şer</b> kromozom';},kural:'Döllenmede kromozom sayısı yeniden tamamlanır.'},
  {ad:'Birlikte çözelim',metin:'İnsanın vücut hücresinde 46 kromozom var. Üreme hücresinde kaç olur?',gizli:1,satirlar:[
   ['Üreme hücresi <b>mayozla</b> oluşur.',()=>d.insan(false)],
   ['Mayozda sayı <b>yarıya</b> iner.'],
   ['46’nın yarısı: <b>23</b>',()=>d.insan(true)]]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede iki hücre de ana hücreye benziyor.',yardim:()=>d.mitoz(true)},
  {ad:'Sıra sende',soru:1,ipucu:'Sahnede say: 4 kromozomdan kaça indi?',yardim:()=>d.mayoz(2)},
  {ad:'Aklında kalsın',son:1,ciz(){d.mayoz(2);},ozet:[['Mitoz','2 hücre, sayı aynı','büyüme, onarım'],['Mayoz','4 hücre, sayı yarım','iki aşamalı'],['Döllenme','sayı tamamlanır','23 + 23 = 46']]}];

/* H5 · Kalıtım kavramları */
const DOL={AA:'Aynı iki alel: <b>saf döl</b>',Aa:'Farklı iki alel: <b>melez döl</b>',aa:'Aynı iki alel: <b>saf döl</b>'};
A.t3h5=d=>[
  {ad:'Hatırla',metin:'Bir özellik için iki gen alırsın: biri anneden, biri babadan. Her birine alel denir.',ciz(){d.goster('Aa');}},
  {ad:'Alelleri değiştir',metin:'Bezelyenin alellerini değiştir, tohuma bak.',ayar:{ad:'Aleller',liste:['AA','Aa','aa'],yaz:x=>x,dene:'Dene: › düğmesine bas.'},
   ciz(x){d.goster(x);return DOL[x];},kural:'A baskındır, bir tanesi yeter. a çekiniktir, iki tane olunca görünür.'},
  {ad:'İki ayrı ad',metin:'Bu iki bezelye aynı görünüyor. Harfleri de aynı mı?',dugme:['Harfleri göster','Görünüşü göster'],
   ciz(v){d.ikili(v);return v?'Genotip: <b>AA</b> ve <b>Aa</b>, farklı':'Fenotip: ikisi de <b>yuvarlak</b>';},kural:'Genotip harflerdir. Fenotip dışarıdan görünen özelliktir.'},
  {ad:'Birlikte çözelim',metin:'Bir bezelyenin genotipi aa. Tohumu nasıl görünür?',gizli:1,satirlar:[
   ['İki alel aynı: <b>saf döl</b>.',()=>d.goster('aa')],
   ['Baskın A <b>yok</b>. a kendini gösterir.'],
   ['Fenotip: <b>kırışık tohum</b>']]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede harf değil, görünüş yazıyor.',yardim:()=>d.ikili(false)},
  {ad:'Sıra sende',soru:1,ipucu:'Sahnede iki farklı harf var.',yardim:()=>d.goster('Aa')},
  {ad:'Aklında kalsın',son:1,ciz(){d.goster('Aa');},ozet:[['Alel','genin bir biçimi','A ya da a'],['Saf, melez','aynı ya da farklı','AA, aa · Aa'],['Genotip, fenotip','harfler, görünüş','Aa · yuvarlak']]}];

/* H6 · Çaprazlama ve cinsiyet */
const SONUC={'Aa × Aa':'Beklenen: <b>3 yuvarlak : 1 kırışık</b>','Aa × aa':'Beklenen: <b>2 yuvarlak : 2 kırışık</b>','AA × aa':'Beklenen: <b>4 yuvarlak : 0 kırışık</b>'};
A.t3h6=d=>[
  {ad:'Hatırla',metin:'Her ebeveyn yavruya alellerinden yalnız birini verir. İki bezelyemiz de Aa.',ciz(){d.kare('Aa','Aa',false);}},
  {ad:'Kareyi doldur',metin:'Soldakiler annenin, üsttekiler babanın alelleri.',dugme:['Kareyi doldur','Boşalt'],
   ciz(v){d.kare('Aa','Aa',v);return v?'<b>AA, Aa, Aa, aa</b>':'4 boş kutu';},kural:'Her kutuya soldaki alel ile üstteki alel yazılır.'},
  {ad:'Ebeveyni değiştir',metin:'Anne ve babayı değiştir. Kırışık tohumları say.',ayar:{ad:'Anne × baba',liste:['Aa × Aa','Aa × aa','AA × aa'],yaz:x=>x,dene:'Dene: › düğmesine bas.'},
   ciz(x){d.kare(...x.split(' × '));return SONUC[x];},kural:'Aa × Aa’da genotip 1 : 2 : 1, fenotip 3 : 1 olur.'},
  {ad:'Kız mı, erkek mi?',metin:'İnsanda anne hep X verir. Babadan X ya da Y gelir.',dugme:['Babadan Y gelsin','Babadan X gelsin'],
   ciz(v){d.cins(v);return v?'X + Y: <b>erkek</b>':'X + X: <b>kız</b>';},kural:'Cinsiyeti babadan gelen eşey kromozomu belirler.'},
  {ad:'Birlikte çözelim',metin:'Rr (yuvarlak) ile rr (kırışık) bezelye çaprazlanıyor.',gizli:1,satirlar:[
   ['Rr bitki <b>R</b> ya da <b>r</b> verir. rr hep <b>r</b> verir.',()=>d.kare('Rr','rr',false)],
   ['Kutular: <b>Rr, Rr, rr, rr</b>',()=>d.kare('Rr','rr')],
   ['Beklenen: yarısı yuvarlak, yarısı kırışık.']]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede Y kimde, ona bak.',yardim:()=>d.cins(true)},
  {ad:'Sıra sende',soru:1,ipucu:'Kırışık kutuları say.',yardim:()=>d.kare('Aa','Aa')},
  {ad:'Aklında kalsın',son:1,ciz(){d.kare('Aa','Aa');},ozet:[['Kare','sol ve üst alel','her kutu bir olasılık'],['Aa × Aa','genotip 1 : 2 : 1','fenotip 3 : 1'],['Cinsiyet','babadan X ya da Y','XX kız, XY erkek']]}];

/* H7 · Akraba evliliği. KONTROL: hassas konu, dil öğretmenle gözden geçirilsin. */
const DURUM=['AA: hastalık <b>görülmez</b>.','Aa: taşıyıcı, hastalık <b>görülmez</b>.','Aa: taşıyıcı, hastalık <b>görülmez</b>.','aa: hastalık <b>görülür</b>.'];
A.t3h7=d=>[
  {ad:'Hatırla',metin:'Bazı kalıtsal hastalıklar çekinik bir alelle (a) aktarılır. Aa olan kişi hasta değildir ama a taşır.',ciz(){d.tasiyici();}},
  {ad:'İki evlilik',metin:'Çocuğa a aleli kimlerden gelebilir? İki çifti karşılaştır.',dugme:['Akraba olmayan çifte bak','Akraba çifte bak'],
   ciz(v){d.aile(!v);return v?'Bu örnekte yalnız biri <b>a</b> taşıyor.':'Ortak büyükten gelen <b>a</b> ikisinde de olabilir.';},kural:'Akrabaların aynı çekinik aleli taşıma olasılığı daha yüksektir.'},
  {ad:'Her çocuk mu?',metin:'Anne de baba da Aa. Dört olasılığa tek tek bak.',ayar:{ad:'Olasılık',ilk:1,min:1,max:4,yaz:n=>`${n} / 4`},
   ciz(n){d.cocuk(n);return DURUM[n-1];},kural:'Her çocuk hasta olmaz. Her çocuk için olasılık dörtte birdir (%25).'},
  {ad:'Birlikte çözelim',metin:'Bir çift akraba değil ama ikisi de Aa. Risk var mı?',gizli:1,satirlar:[
   ['İkisi de çocuğa <b>a</b> verebilir.',()=>d.cocuk(4,true)],
   ['Her çocuk için aa olasılığı <b>%25</b>.'],
   ['Yani akraba olmayanlarda da görülebilir. Akrabalıkta olasılık <b>artar</b>.']]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede ortak büyüklere bak.',yardim:()=>d.aile(true)},
  {ad:'Sıra sende',soru:1,ipucu:'Dört olasılıktan yalnız biri aa idi.',yardim:()=>d.cocuk(2)},
  {ad:'Aklında kalsın',son:1,ciz(){d.aile(true);},ozet:[['Ortak büyük','aynı çekinik alel','olasılık artar'],['Kesin değil','her çocukta görülmez','Aa × Aa: %25'],['Akraba olmayan','olasılık düşük','ama sıfır değil']]}];

/* H8 · Mutasyon, varyasyon, adaptasyon. KONTROL: böcek sayıları temsilîdir. */
const KOYU=[6,8,10,11];
A.t3h8=d=>[
  {ad:'Hatırla',metin:'Canlının kalıtsal bilgisi DNA’dadır. Bu bilgi bazen değişir.',ciz(){d.dna(false);}},
  {ad:'Mutasyon',metin:'DNA’da bir basamağı değiştir.',dugme:['Basamağı değiştir','Geri al'],
   ciz(v){d.dna(v);return v?'G–C yerine A–T geldi: <b>mutasyon</b>':'Değişiklik yok.';},kural:'Mutasyon yararlı, zararlı ya da etkisiz olabilir. Üreme hücresindeyse yavruya geçebilir.'},
  {ad:'Kuşlar gelince',metin:'Kuşlar kolay gördüğü böceği yer. Nesilleri ilerlet.',ayar:{ad:'Nesil',ilk:0,min:0,max:3,yaz:n=>n?`${n}.`:'İlk'},
   ciz(n){d.boceks('koyu',n);return`Koyu: <b>${KOYU[n]}</b> · Açık: <b>${12-KOYU[n]}</b>`;},kural:'Böcek renk değiştirmez. Koyular daha çok yaşar ve çoğalır: doğal seçilim.'},
  {ad:'Ortam değişirse',metin:'Gövde açık renkli olsaydı ne olurdu?',dugme:['Açık gövdeye bak','Koyu gövdeye bak'],
   ciz(v){d.boceks(v?'acik':'koyu',3);return v?'Açık: <b>11</b> · Koyu: <b>1</b>':'Koyu: <b>11</b> · Açık: <b>1</b>';},kural:'Hangi özelliğin uygun olduğunu çevre belirler.'},
  {ad:'Birlikte çözelim',metin:'Yeşil çimende yaşayan böceklerin çoğu yeşil. Neden?',gizli:1,satirlar:[
   ['Başta yeşil ve kahverengi böcekler vardı: <b>varyasyon</b>.',()=>d.boceks('cim',0)],
   ['Kuşlar kahverengileri daha kolay gördü.'],
   ['Yeşiller daha çok çoğaldı: <b>adaptasyon</b>.',()=>d.boceks('cim',3)]]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahnede değişen basamağa bak.',yardim:()=>d.dna(true)},
  {ad:'Sıra sende',soru:1,ipucu:'Kuşlara hangisi daha az yakalanır?',yardim:o=>d.boceks('koyu',o?3:0)},
  {ad:'Aklında kalsın',son:1,ciz(){d.boceks('koyu',3);},ozet:[['Mutasyon','DNA değişir','yararlı, zararlı, etkisiz'],['Varyasyon','bireyler farklıdır','açık ve koyu böcek'],['Adaptasyon','uygun olan çoğalır','istekle olmaz']]}];
})();
