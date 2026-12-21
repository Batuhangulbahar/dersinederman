# 8. sınıf Matematik · 1. tema: Sayılar ve Nicelikler (MAT.8.1.1–MAT.8.1.4)

> Taslak. Bilimsel/matematiksel içerik öğretmen kontrolünden geçmeden yayına alınmaz.

## Program: 8. sınıf Matematik, ilk üç tema (Türkiye Yüzyılı Maarif Modeli)

Kaynak (resmî): <https://tymm.meb.gov.tr/ogretim-programlari/ortaokul-matematik-dersi/9> (8. sınıf dizin sayfası; 12 Aralık 2026'da okundu). Sayfaların güncelleme tarihleri 24–28.08.2026'dır.

> **Not:** Bu programın 2026-27'de 8. sınıfa uygulandığı, ekip kaptanının (Batu) beyanıyla esas alındı; TYMM sayfaları uygulama yılını açıkça yazmıyor. Bazı ders siteleri bu yıl 8. sınıfta hâlâ 2018 programının işlendiğini yazıyor (resmî olmayan kaynaklar). Karar: Yeni Maarif (TYMM) programı esas. Klasör adları `mat8-unite1…3`, sırasıyla 1., 2., 3. **tema**dır.

| Klasör | Tema (ders saati) | Öğrenme çıktıları (kod: başlık) | Kaynak |
|---|---|---|---|
| `mat8-unite1` | Sayılar ve Nicelikler (38) | MAT.8.1.1 üslü ifadeler (taban rasyonel, üs tam sayı) · MAT.8.1.2 kareköklü ifadeler · MAT.8.1.3 rasyonel / irrasyonel sayılar · MAT.8.1.4 gerçek sayılar ve sayı aralıkları | <https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/472> |
| `mat8-unite2` | Cebirsel Düşünme ve Değişimler (42) | MAT.8.2.1 dik koordinat sistemi · MAT.8.2.2 doğrusal ilişkiler ve doğrusal fonksiyonlar · MAT.8.2.3 iki doğrusal fonksiyonun birbirine göre durumu · MAT.8.2.4 doğrusal fonksiyon problemleri ve algoritma | <https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/473> |
| `mat8-unite3` | Geometrik Şekiller (39) | MAT.8.3.1 üçgende açı-kenar ilişkisi · MAT.8.3.2 üçgen eşitsizliği · MAT.8.3.3 eş üçgen oluşturmak için yeterli elemanlar · MAT.8.3.4 benzer üçgen oluşturmak için yeterli elemanlar · MAT.8.3.5 Pisagor bağıntısı · MAT.8.3.6 açı-kenar, üçgen eşitsizliği ve Pisagor problemleri | <https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/474> |

Programın sonraki temaları (bu çalışmada kapsam dışı): 4. Geometrik Nicelikler · 5. Dönüşüm · 6. İstatistiksel Araştırma Süreci · 7. Veriden Olasılığa.

## Öğrenme çıktıları (Sayılar ve Nicelikler)

- **MAT.8.1.1** Farklı bağlamlardaki üslü ifadelere, özelliklerine ve üslü ifadelerle yapılan işlemlere ilişkin çıkarım yapabilme
- **MAT.8.1.2** Karşılaştığı problem durumlarında kareköklü ifadeler ile ilgili muhakeme yapabilme
- **MAT.8.1.3** Sayıların rasyonel ya da irrasyonelliğini değerlendirebilme
- **MAT.8.1.4** Gerçek sayıları ve aralıklarını sayı doğrusunda yorumlayabilme

| Dosya | Kim için | Ne yapar |
|---|---|---|
| `ogr-kesif-mat8-unite1.html` | Öğrenci | Konu anlatımı (örnek, çözümlü örnek, yanılgı kutusu, ipuçlu "kendini yokla") + "Dokun ve dene" etkileşimleri |
| `ogr-teshis-mat8-unite1.html` | Öğrenci / öğretmen | LGS tarzı 24 soru, uyarlamalı Kırık Halka teşhisi, 10 soruluk serbest deneme, öğretmen kodu |

İki sayfa da **tek dosya HTML**, internetsiz çalışır (dış CDN, yazı tipi, görsel yok), öğrenci adı istemez, sonuç yalnız cihazda (`localStorage`, önek `dd-mat8u1-`) kalır.

## Konu zinciri (iki sayfanın ortak sözleşmesi)

Halka kimlikleri iki sayfada **aynen** kullanılır. Teşhis sonucu "Önce H3'ü çalış" derken 3B derslerdeki aynı halkaya (`../mat8/index.html#t1h3`) bağlantı verir; yazılı anlatımda karşılığı `#h3` bölümüdür. Zincirde her halkanın önkoşulu bir önceki halkadır (sınıf sütunu, halkanın ilk öğrenildiği sınıf düzeyini gösterir).

| Kimlik | Halka | Önkoşul (sınıf) | Sık yanılgı |
|---|---|---|---|
| `h1` | Rasyonel sayılar ve ondalık gösterimleri | 6–7 | Payda büyükse kesir büyüktür; negatif sayılarda "büyük görünen" büyüktür sanmak |
| `h2` | Üslü ifade: tam sayı üs | 7–8 | 2^3 = 2×3 sanmak; (−2)^2 = −4 sanmak; sıfırıncı üssü 0 sanmak |
| `h3` | Üslü ifadelerde işlemler ve özellikler | 8 | Aynı tabanlı çarpmada üsleri çarpmak (2^3·2^4 = 2^12); tabanları çarpmak |
| `h4` | Karenin alanı, kenarı ve karekök | 6–7 | Karekökü ikiye bölmek (√16 = 8); √(a+b) = √a + √b sanmak |
| `h5` | Karekökün yaklaşık değeri ve sayı doğrusu | 8 | Karekökü ikiye bölerek yaklaşık değer bulmak (√40 ≈ 20) |
| `h6` | Rasyonel ve irrasyonel sayılar | 8 | Karekök işaretli her sayıyı irrasyonel; çok basamaklıyı irrasyonel sanmak |
| `h7` | Gerçek sayılar ve sayı doğrusu | 8 | Sayı doğrusunda irrasyonel sayılara yer olmadığını sanmak; negatiflerde sıralamayı ters yapmak |
| `h8` | Gerçek sayı aralıkları | 8 | Yuvarlak parantezde uç noktanın da aralıkta olduğunu sanmak |

## Teşhis testinin tasarımı

- **24 soru**, her halkada 3 soru; her sorunun 4 şıkkı, **tek doğru** cevabı var; her yanlış şıkkın yanılgı notu, her sorunun ipucu ve kısa çözümü var.
- **Uyarlamalı akış:** H4 halkasından başlar. Bir halka 2 soruyla yoklanır (ikisi doğru → geçti, ikisi yanlış → kaldı, biri doğru biri yanlış → 3. soru karar verir). Geçerse bir üst halkaya çıkar; kalırsa bir **önkoşul** halkasına iner. Kalan halkanın altındaki halka geçmişse kırık halka orasıdır. Yukarı çıkıp hepsini geçen öğrenci için, başlangıç halkasının altındaki halkalar H1'den başlayarak sırayla doğrulanır.
- **Serbest deneme:** her halkadan en az bir soru olmak üzere 10 soru; halkada doğru oranı %50'nin altındaysa "kırık" işaretlenir.
- **Öğretmen kodu (`XXXX-XXXX`, 8 karakter, ad içermez):** 35 bit durum → 7 karakter + 1 kontrol karakteri. Alfabe: `0123456789ABCDEFGHJKMNPQRSTVWXYZ` (I, L, O, U yok). Bit düzeni: ünite(2) · halka durumları 8×2 (0 sorulmadı, 1 tamam, 2 kırık) · doğru(6) · soru(6) · mod(1) · ipucu(4). Kontrol karakteri: ilk 7 değerin (2i+1) ağırlıklı toplamı mod 32. `kodla(durum)` ve `coz(kod)` sayfa betiğinde ayrı, belgeli iki fonksiyondur. Kodu çözme: sayfadaki "Öğretmen: kod çöz" bölümü.

## Öğretmenin kontrol etmesi gerekenler (`<!-- KONTROL -->` işaretleri)

- h2: MAT.8.1.1 açıklamaları gerçek yaşam bağlamları (bakteri, hücre bölünmesi, deprem büyüklüğü) ile genelleme kurmayı öneriyor; bu taslakta yalnız sayısal sınama ve ders kitabı tarzı örnek var, bağlamlı etkinlik eklenebilir.
- h3: 10 un kuvvetleriyle gösterim (bilimsel gösterim) MEB TYMM 8. sınıf programında bu temada açıkça geçiyor mu kontrol et; geçmiyorsa bu paragraf ve ilgili soru çıkarılabilir.
- h5: Yaklaşık değer için "5,5² = 30,25" gibi ondalık denemeler kullanıldı; MEB programı hesap makinesi/tablo kullanımını da öneriyor, yöntem sırası öğretmenle eşleştirilmeli.
- h6: Devirli ondalık gösterimi çubuk (üst çizgi) yerine "…" ile yazdım; kitabın gösterimine göre uyarlanabilir.
- teşhis: Soruların tek doğru cevabı iki kez elle kontrol edildi; yine de öğretmen kontrolü gerekir.
- teşhis: Teşhis, halka başına 3 soruyla çalışır; tek soruluk şans/dikkat hataları üçüncü soruyla dengelenir ama %100 güvenilir değildir.
- teşhis: "Yanılgı notları" öğrencinin seçtiği yanlış şıkka göre otomatik gösterilir; dil ve içerik öğretmenle gözden geçirilmeli.
