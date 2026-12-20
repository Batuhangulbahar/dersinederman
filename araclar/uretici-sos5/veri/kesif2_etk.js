/* ---------- (1) yön ---------- */
siniflandir('yonKap','yonOzet',[
  {t:'Güneş’in doğduğu yön',k:1,a:'Güneş doğudan doğar.'},
  {t:'Güneş’in battığı yön',k:3,a:'Güneş batıdan batar.'},
  {t:'Pusula iğnesinin bir ucunun gösterdiği yön',k:0,a:'Pusula iğnesi kuzeyi gösterir.'},
  {t:'Kuzeyin tersi yön',k:2,a:'Kuzeyin tersi güneydir.'}
],['Kuzey','Doğu','Güney','Batı']);
/* ---------- (2) göreceli konum ---------- */
siniflandir('konumKap','konumOzet',[
  {t:'Eskişehir, Ankara’ya göre hangi yönde?',k:3,a:'Eskişehir Ankara’nın batısındadır.'},
  {t:'Konya, Ankara’ya göre hangi yönde?',k:2,a:'Konya Ankara’nın güneyindedir.'},
  {t:'Van, Ankara’ya göre hangi yönde?',k:1,a:'Van Ankara’nın doğusundadır.'}
],['Kuzey','Doğu','Güney','Batı']);
/* ---------- (3) konum cümlem ---------- */
(function(){
  var il=$('#ozIl'); if(!il) return;
  var kom=$('#ozKom'), yon=$('#ozYon'), su=$('#ozSu'), cik=$('#ozCikti');
  function g(){
    var a=il.value.trim(), b=kom.value.trim(), c=su.value.trim();
    if(!a||!b){cik.textContent='İlini ve bir komşu ilini yaz; cümlen burada görünsün.';return;}
    cik.textContent='“'+a+', '+b+' iline göre '+({kuzeyinde:'güneyinde',kuzeydoğusunda:'güneybatısında',doğusunda:'batısında',güneydoğusunda:'kuzeybatısında',güneyinde:'kuzeyinde',güneybatısında:'kuzeydoğusunda',batısında:'doğusunda',kuzeybatısında:'güneydoğusunda'}[yon.value])+' yer alır.'+(c?' Yakınında '+c+' vardır.':'')+'”';
  }
  [il,kom,su].forEach(function(e){e.addEventListener('input',g)});yon.addEventListener('change',g);g();
})();
/* ---------- (4) doğal / beşerî ---------- */
siniflandir('cevreKap','cevreOzet',[
  {t:'Dağ',k:0,a:'Dağ doğal çevredir.'},
  {t:'Köprü',k:1,a:'Köprüyü insanlar yapar.'},
  {t:'Akarsu',k:0,a:'Akarsu doğal çevredir.'},
  {t:'Apartman',k:1,a:'Apartmanı insanlar yapar.'},
  {t:'Orman',k:0,a:'Orman doğal çevredir.'},
  {t:'Yol',k:1,a:'Yolu insanlar yapar.'}
],['Doğal çevre','Beşerî çevre']);
/* ---------- (5) neden / sonuç ---------- */
siniflandir('nedenKap','nedenOzet',[
  {t:'Ormanlar kesildi.',k:0,a:'Bu bir nedendir; sonrasında toprak kayabilir.'},
  {t:'Toprak kayması riski arttı.',k:1,a:'Bu, ormanların kesilmesinin sonucudur.'},
  {t:'Fabrika atıkları akarsuya karıştı.',k:0,a:'Bu bir nedendir.'},
  {t:'Akarsudaki balıklar azaldı.',k:1,a:'Bu, kirlenmenin sonucudur.'}
],['Neden','Sonuç']);
/* ---------- (6) afet ---------- */
siniflandir('afetKap','afetOzet',[
  {t:'Acil durum çantası hazırlamak',k:0,a:'Hazırlık afetten önce yapılır.'},
  {t:'Toplanma alanını öğrenmek',k:0,a:'Önceden öğrenilir.'},
  {t:'Deprem anında çök-kapan-tutun yapmak',k:1,a:'Deprem sırasında yapılır.'},
  {t:'Güvenilir kurumların duyurularını takip etmek',k:2,a:'Afetten sonra doğru bilgi için güvenilir kaynaklar izlenir.'}
],['Afetten önce','Afet sırasında','Afetten sonra']);
/* ---------- (7) komşu başkentleri ---------- */
siniflandir('komsuKap','komsuOzet',[
  {t:'Yunanistan',k:0,kats:['Atina','Sofya','Tiflis','Şam'],a:'Yunanistan’ın başkenti Atina’dır.'},
  {t:'Bulgaristan',k:1,kats:['Atina','Sofya','Tiflis','Şam'],a:'Bulgaristan’ın başkenti Sofya’dır.'},
  {t:'Gürcistan',k:2,kats:['Atina','Sofya','Tiflis','Şam'],a:'Gürcistan’ın başkenti Tiflis’tir.'},
  {t:'Suriye',k:3,kats:['Atina','Sofya','Tiflis','Şam'],a:'Suriye’nin başkenti Şam’dır.'},
  {t:'İran',k:0,kats:['Tahran','Bağdat','Erivan','Bakü'],a:'İran’ın başkenti Tahran’dır.'},
  {t:'Irak',k:1,kats:['Tahran','Bağdat','Erivan','Bakü'],a:'Irak’ın başkenti Bağdat’tır.'}
],[]);
/* ---------- (8) kaynak ---------- */
siniflandir('kaynakKap','kaynakOzet',[
  {t:'Ders kitabı',k:0,a:'Ders kitabı güvenilir kaynaktır.'},
  {t:'Atlas',k:0,a:'Atlas güvenilir kaynaktır.'},
  {t:'Kaynağı belli olmayan sosyal medya paylaşımı',k:1,a:'Kaynağı belli olmayan paylaşım yanıltabilir.'},
  {t:'Resmî kurumun internet sitesi',k:0,a:'Resmî kurum siteleri güvenilirdir.'}
],['Güvenilir','Güvenilir değil']);
