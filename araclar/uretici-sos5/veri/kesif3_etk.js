/* ---------- (1) zaman ---------- */
siniflandir('zamanKap','zamanOzet',[
  {t:'MÖ 3000 mi, MÖ 2000 mi daha eski?',k:0,kats:['MÖ 3000','MÖ 2000'],a:'MÖ’de sayı büyüdükçe daha eskidir.'},
  {t:'MÖ 500 mü, MS 500 mü daha eski?',k:0,kats:['MÖ 500','MS 500'],a:'MÖ yıllar Milat’tan öncedir; MS yıllardan eskidir.'},
  {t:'MS 100 mü, MS 1500 mü daha eski?',k:0,kats:['MS 100','MS 1500'],a:'MS’de sayı küçüldükçe Milat’a yaklaşılır; MS 100 daha eskidir.'}
],[]);
/* ---------- (2) bilim dalı ---------- */
siniflandir('bilimKap','bilimOzet',[
  {t:'Kazılarda çıkan eserlerle geçmiş insanları inceler',k:0,a:'Bu, arkeolojidir.'},
  {t:'Hava durumunu inceler',k:1,a:'Bu, meteorolojidir.'},
  {t:'Yıldızları ve gezegenleri inceler',k:2,a:'Bu, astronomidir.'}
],['Arkeoloji','Meteoroloji','Astronomi']);
/* ---------- (3) yaşam biçimi ---------- */
siniflandir('yasamKap','yasamOzet',[
  {t:'Hayvan avlar, bitki toplar',k:0,a:'Bu, avcı-toplayıcı yaşamıdır.'},
  {t:'Tarla eker, hayvan besler',k:1,a:'Bu, yerleşik hayattır.'},
  {t:'Besin için sık sık yer değiştirir',k:0,a:'Bu, avcı-toplayıcı yaşamıdır.'},
  {t:'Kalıcı evlerde yaşar',k:1,a:'Bu, yerleşik hayattır.'}
],['Avcı-toplayıcı','Yerleşik hayat']);
/* ---------- (4) bölge ---------- */
siniflandir('bolgeKap','bolgeOzet',[
  {t:'Sümerler',k:0,a:'Sümerler Mezopotamya’dadır.'},
  {t:'Hititler',k:1,a:'Hititler Anadolu’dadır.'},
  {t:'Babiller',k:0,a:'Babiller Mezopotamya’dadır.'},
  {t:'Lidyalılar',k:1,a:'Lidyalılar Anadolu’dadır.'},
  {t:'Asurlular',k:0,a:'Asurlular Mezopotamya’dadır.'},
  {t:'İyonlar',k:1,a:'İyonlar Anadolu’nun Ege kıyılarındadır.'}
],['Mezopotamya','Anadolu']);
/* ---------- (5) katkı ---------- */
siniflandir('katkiKap','katkiOzet',[
  {t:'Çivi yazısını geliştirdi',k:0,kats:['Sümerler','Babiller','Lidyalılar','İyonlar'],a:'Çivi yazısını Sümerler geliştirdi.'},
  {t:'Hammurabi Kanunları',k:1,kats:['Sümerler','Babiller','Lidyalılar','İyonlar'],a:'Hammurabi Kanunları Babillere aittir.'},
  {t:'Parayı kullandı',k:2,kats:['Sümerler','Babiller','Lidyalılar','İyonlar'],a:'Parayı kullanan medeniyet Lidyalılardır.'},
  {t:'Bilim ve felsefede önemli adımlar attı',k:3,kats:['Sümerler','Babiller','Lidyalılar','İyonlar'],a:'Bu, İyonların katkısıdır.'}
],[]);
/* ---------- (6) başlık ---------- */
siniflandir('baslikKap','baslikOzet',[
  {t:'Çivi yazısı',k:1,a:'Yazı, kültür başlığına girer.'},
  {t:'Para kullanımı',k:2,a:'Para ticareti kolaylaştırır; ekonomi başlığı.'},
  {t:'Hammurabi Kanunları',k:3,a:'Kanunlar hukuk başlığına girer.'},
  {t:'Bilimsel düşünce ve felsefe',k:0,a:'Bu, bilim başlığına girer.'}
],['Bilim','Kültür','Ekonomi','Hukuk']);
/* ---------- (7) somut / somut olmayan ---------- */
siniflandir('mirasKap','mirasOzet',[
  {t:'Tarihî bir ören yeri',k:0,a:'Dokunulabilir; somut mirastır.'},
  {t:'Karagöz gösterisi',k:1,a:'Bir gösteri olduğu için somut olmayan mirastır.'},
  {t:'Eski bir kale',k:0,a:'Dokunulabilir; somut mirastır.'},
  {t:'Bir halk türküsü',k:1,a:'Dokunulamaz; somut olmayan mirastır.'}
],['Somut','Somut olmayan']);
/* ---------- (8) koruma ---------- */
siniflandir('koruKap','koruOzet',[
  {t:'Duvara adımızı yazmak',k:1,a:'Esere zarar verir; doğru değil.'},
  {t:'Eserlere dokunmadan izlemek',k:0,a:'Doğru davranış.'},
  {t:'Küçük bir parça hatıra diye almak',k:1,a:'Esere zarar verir; doğru değil.'},
  {t:'Gördüğünü ailene ve arkadaşlarına anlatmak',k:0,a:'Farkındalık oluşturur; doğru davranış.'}
],['Doğru davranış','Yanlış davranış']);
