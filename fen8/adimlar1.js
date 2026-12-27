/* 1. ünite · Mevsimler ve İklim: derslerin adımları. Alanlar README'de. */
(function(){
'use strict';
const D=DD,A=D.adimlar,P=D.P;

/* Sahne: ada1.js. 12 parça enerji 2, 3, 4 ya da 6 kareye düşer. */
/* KONTROL: ders 'mevsimi ışınların açısı belirler' der (soru bankasıyla aynı). Gündüz süresi de etkiler; burada anlatılmaz, h4'ün konusu. Öğretmen onayı gerek. */
A.t1h3=d=>{const yor=d.yukari,
  isik=(aci,ad)=>{const n=d.isin(aci,ad);return`12 ÷ ${n} kare = her karede <b>${12/n} parça</b>`;};
 return[
  {ad:'Hatırla',metin:'Dünya’nın ekseni eğiktir. Bu yüzden Güneş ışınları bir yere bazen dik, bazen eğik gelir.',bak:yor,ciz(){d.yorunge('tem',false);}},
  {ad:'Dik ışın',metin:'Bu demet 12 parça enerji taşıyor. Yere dik gelince 2 kareye düştü.',ciz:()=>isik(90)},
  {ad:'Işını eğ',metin:'Açıyı küçült. Aynı enerji kaç kareye yayılıyor?',ayar:{ad:'Yerle açı',liste:[90,42,30,19],yaz:x=>`${x}°`},ciz:x=>isik(x),
   kural:'Işın eğildikçe geniş alana yayılır, her yer daha az ısınır.'},
  {ad:'Uzaklık mı?',metin:'“Yazın Dünya Güneş’e yaklaşır” doğru mu? Dünya’yı gezdir ve bak.',bak:yor,dugme:['Temmuz’a götür','Ocak’a götür'],
   ciz(temmuz){d.yorunge(temmuz?'tem':'oca',true);return temmuz?'Güneş’e en <b>uzak</b>, ama Kuzey’de <b>yaz</b>':'Güneş’e en <b>yakın</b>, ama Kuzey’de <b>kış</b>';},
   kural:'Mevsimi uzaklık değil, ışınların açısı belirler.'},
  {ad:'Birlikte çözelim',metin:'Aynı demet K’ye 90°, L’ye 30° ile geliyor. Hangisi daha çok ısınır?',gizli:1,satirlar:[
   ['K: ışın dik. 2 kareye düşer, her kareye <b>6 parça</b>.',()=>d.isin(90,'K: 90°')],
   ['L: ışın eğik. 4 kareye yayılır, her kareye <b>3 parça</b>.',()=>d.isin(30,'L: 30°')],
   ['Kareye çok enerji düşen yer çok ısınır: <b>K</b>',()=>d.isin(90,'K: 90°')]]},
  {ad:'Sıra sende',soru:0,ipucu:'Sahneye bak.',yardim:o=>{if(o)d.isin(90);else d.yorunge('tem',true);}},
  {ad:'Sıra sende',soru:1,ipucu:'N’nin her karesinde 4 parça var.',yardim:()=>d.isin(42,'N: 42°')},
  {ad:'Aklında kalsın',son:1,ciz(){d.isin(30);},ozet:[['Dik ışın','küçük alana düşer','çok ısıtır'],['Eğik ışın','geniş alana yayılır','az ısıtır'],['Uzaklık','mevsim yapmaz','ocakta yakın ama kış']]}];};

A.t1h1=d=>{const yol=d.yukari,
  saat=h=>{d.saat(h);return{6:'Saat 06: <b>Güneş doğuyor</b>',12:'Saat 12: <b>gündüz</b>',18:'Saat 18: <b>Güneş batıyor</b>',24:'Saat 24: <b>gece</b>'}[h];},
  tur=n=>{d.yol(n);return n===4?'1 tur: yaklaşık <b>365 kez</b> döndü':`${n*3} ayda yaklaşık <b>${[91,183,274][n-1]} kez</b> döndü`;};
 return[
  {ad:'Hatırla',metin:'Dünya iki hareket yapar: kendi çevresinde döner, Güneş’in çevresinde dolanır.',bak:yol,ciz(){d.yol(1);}},
  {ad:'Dönme',metin:'Saati ilerlet. “Sen” ne zaman Güneş’i görüyorsun?',ayar:{ad:'Saat',liste:[6,12,18,24],yaz:h=>String(h).padStart(2,'0')},ciz:saat,
   kural:'Gece ve gündüzü dönme yapar. Bir dönüş 24 saat: 1 gün.'},
  {ad:'Dolanma',metin:'Dünya’yı yörüngede ilerlet. Bu sırada dönmeye devam ediyor.',bak:yol,ayar:{ad:'Yol',liste:[1,2,3,4],yaz:n=>n===4?'1 tur':`${n*3} ay`},ciz:tur,
   kural:'Güneş’in çevresinde bir tur 365 gün 6 saat: 1 yıl.'},
  {ad:'Birlikte çözelim',metin:'Bir yılda neden yaklaşık 365 gün var?',gizli:1,satirlar:[
   ['1 dönme = <b>1 gün</b>.',()=>d.saat(12)],
   ['1 dolanma = <b>1 yıl</b>.',()=>d.yol(4)],
   ['Bir dolanmada Dünya yaklaşık <b>365 kez</b> döner.']]},
  {ad:'Sıra sende',soru:0,yardim:()=>d.saat(24)},
  {ad:'Sıra sende',soru:1,bak:yol,yardim:()=>d.yol(4)},
  {ad:'Aklında kalsın',son:1,ciz(){d.saat(12);},ozet:[['Dönme','kendi çevresinde','gece ve gündüz'],['Dolanma','Güneş’in çevresinde','1 yıl'],['Süreler','1 dönme, 1 tur','24 saat, 365 gün 6 saat']]}];};

A.t1h2=d=>{const yol=d.yukari,aylar=['Mart','Haziran','Eylül','Aralık'];
 return[
  {ad:'Hatırla',metin:'Dünya kendi çevresinde döner. Döndüğü hayali çizginin adı eksendir.',ciz(){d.egik(false);}},
  {ad:'Dik mi, eğik mi?',metin:'Eksen dik çizginin üstünde mi duruyor? Gerçek durumuna getir.',dugme:['Ekseni eğ','Dik tut'],
   ciz(v){d.egik(v);return v?'Gerçekte: <b>23,5°</b> eğik':'Dik olsaydı: <b>0°</b>';},kural:'Dünya’nın ekseni dik değil, yaklaşık 23,5° eğiktir.'},
  {ad:'Yön değişir mi?',metin:'Dünya’yı dört konumda gez. Eksenin ucu nereye bakıyor?',bak:yol,ayar:{ad:'Ay',liste:[0,1,2,3],ilk:1,yaz:i=>aylar[i],dene:'Dene: ‹ ya da › düğmesine bas.'},
   ciz(i){d.konum(i);return['Kuzey ucu <b>yana</b> bakıyor','Kuzey ucu <b>Güneş’e doğru</b>','Kuzey ucu <b>yana</b> bakıyor','Kuzey ucu <b>Güneş’ten uzağa</b>'][i];},
   kural:'Eksen yıl boyu aynı yöne bakar. Güneş’i takip etmez.'},
  {ad:'Birlikte çözelim',metin:'Eksen dik olsaydı mevsimler olur muydu?',bak:yol,gizli:1,satirlar:[
   ['Dik eksende bir yere ışınlar yıl boyu <b>aynı açıyla</b> gelirdi.',()=>d.konum(1,true)],
   ['Açı değişmezse ısınma da değişmez.',()=>d.konum(3,true)],
   ['Sonuç: mevsimler <b>oluşmazdı</b>.']]},
  {ad:'Sıra sende',soru:0,yardim:()=>d.egik(true)},
  {ad:'Sıra sende',soru:1,bak:yol,yardim:()=>d.konum(3)},
  {ad:'Aklında kalsın',son:1,bak:yol,ciz(){d.konum(1);},ozet:[['Eğiklik','dik değil','yaklaşık 23,5°'],['Yön','yıl boyunca','hep aynı'],['Sonucu','ışın açısı değişir','mevsimler oluşur']]}];};

A.t1h4=d=>{const AD=['21 Mart','21 Haziran','23 Eylül','21 Aralık'],
  tarih=i=>{d.tarih(i);return`Dik ışın: <b>${['Ekvator','Yengeç Dönencesi','Ekvator','Oğlak Dönencesi'][i]}</b><br><small>Türkiye’de gündüz ${['12 saat','yaklaşık 15 saat','12 saat','yaklaşık 9 saat'][i]}</small>`;};
 return[
  {ad:'Hatırla',metin:'Eksen eğik ve yönü sabit. Bu yüzden Güneş’in dik vurduğu yer yıl içinde değişir.',ciz(){d.tarih(1);}},
  {ad:'Dört tarih',metin:'Tarihi değiştir. Dik ışın nereye düşüyor?',ayar:{ad:'Tarih',liste:[0,1,2,3],ilk:0,yaz:i=>AD[i]},ciz:tarih,
   kural:'Dik ışın yıl boyunca iki dönence arasında gezer.'},
  {ad:'Ekinoks tuzağı',metin:'21 Mart’ta her yerde gündüz 12 saat. Işın da her yere dik mi?',dugme:['60° enlemine bak','Ekvator’a bak'],
   ciz(v){d.tarih(0,v?60:0);return v?'Gündüz 12 saat, ışın <b>eğik</b>':'Gündüz 12 saat, ışın <b>dik</b>';},kural:'Ekinoksta ışın yalnız Ekvator’a dik gelir.'},
  {ad:'Birlikte çözelim',metin:'21 Haziran’da Türkiye’de neden yaz başlar?',gizli:1,satirlar:[
   ['Dik ışın <b>Yengeç Dönencesi</b>’ndedir, Türkiye’ye yakın.',()=>d.tarih(1)],
   ['Türkiye’ye ışınlar <b>daha dik</b> gelir.'],
   ['Gündüz de en uzundur: <b>yaz başlar</b>.']]},
  {ad:'Sıra sende',soru:0,yardim:()=>d.tarih(1)},
  {ad:'Sıra sende',soru:1,yardim:()=>d.tarih(0)},
  {ad:'Aklında kalsın',son:1,ciz(){d.tarih(1);},ozet:[['21 Haziran','Yengeç’e dik','en uzun gündüz'],['21 Aralık','Oğlak’a dik','en kısa gündüz'],['Ekinoks','Ekvator’a dik','21 Mart, 23 Eylül']]}];};
})();
