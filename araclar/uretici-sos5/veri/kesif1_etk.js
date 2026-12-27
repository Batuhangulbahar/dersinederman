/* ---------- (1) gruplarım ---------- */
isaretle('grupKap','grupOzet','grup',function(n){
  return n===0?'Henüz bir grup işaretlemedin.':'Dâhil olduğun '+n+' grup işaretledin. Başka gruplar da olabilir: spor takımı, kurs, kulüp...';
});
/* ---------- (2) hak mı sorumluluk mu ---------- */
siniflandir('hakKap','hakOzet',[
  {t:'Sevgi görmek ve güvende olmak',k:0,a:'Bu, çocuğun hakkıdır.'},
  {t:'Odanı toplamak',k:1,a:'Evdeki rolünün gereği yapman gereken iş: sorumluluk.'},
  {t:'Derse hazırlıklı gelmek',k:1,a:'Öğrencinin sorumluluğudur.'},
  {t:'Fikrini söyleyebilmek ve dinlenmek',k:0,a:'Bu, söz hakkıdır; bir haktır.'}
],['Hak','Sorumluluk']);
/* ---------- (3) kültür ögeleri ---------- */
siniflandir('kulturKap','kulturOzet',[
  {t:'Çorba',k:0,a:'Çorba bir yemektir.'},
  {t:'Şal',k:1,a:'Şal bir giysidir.'},
  {t:'Düğün töreni',k:2,a:'Tören bir kutlamadır.'},
  {t:'Türkçe',k:3,a:'Türkçe bir dildir.'}
],['Yemek','Giyim','Kutlama','Dil']);
/* ---------- (4) görev eşleştirme ---------- */
siniflandir('gorevKap','gorevOzet',[
  {t:'Projede gerekli malzeme ve desteği belirlemek',k:0,a:'Bu, kaynak belirleyicinin işidir.'},
  {t:'Kampanyayı duyurmak ve yürütmek',k:1,a:'Bu, kampanya sorumlusunun işidir.'},
  {t:'Çalışmayı yönetmek ve işleri koordine etmek',k:2,a:'Bu, yöneticinin işidir.'}
],['Kaynak belirleyici','Kampanya sorumlusu','Yönetici']);
