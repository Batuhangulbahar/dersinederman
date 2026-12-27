# 8. sınıf Matematik · 2. tema: Cebirsel Düşünme ve Değişimler (MAT.8.2.1–MAT.8.2.4)

> Taslak. Bilimsel/matematiksel içerik öğretmen kontrolünden geçmeden yayına alınmaz.

Program ve kaynak bilgisi için bkz. [`../mat8-unite1/README.md`](../mat8-unite1/README.md). Bu klasör **2. tema**dır: Cebirsel Düşünme ve Değişimler. Kaynak: <https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/473>. Programın 2026-27'de 8. sınıfa uygulandığı Batu'nun beyanıyla esas alındı; TYMM sayfası uygulama yılını açıkça yazmıyor.

## Öğrenme çıktıları (Cebirsel Düşünme ve Değişimler)

- **MAT.8.2.1** Gerçek yaşam durumları üzerinden dik koordinat sistemini çözümleyebilme
- **MAT.8.2.2** Gerçek yaşam durumlarındaki doğrusal ilişkileri doğrusal fonksiyonlarla temsil edebilme
- **MAT.8.2.3** Dik koordinat sisteminde iki doğrusal fonksiyonun birbirine göre durumuna ilişkin çıkarım yapabilme
- **MAT.8.2.4** Doğrusal fonksiyonlara ilişkin problemlerin çözümlerini algoritma ifade yöntemlerini kullanarak yapılandırabilme

| Dosya | Kim için | Ne yapar |
|---|---|---|
| `ogr-kesif-mat8-unite2.html` | Öğrenci | Konu anlatımı (örnek, çözümlü örnek, yanılgı kutusu, ipuçlu "kendini yokla") + "Dokun ve dene" etkileşimleri |
| `ogr-teshis-mat8-unite2.html` | Öğrenci / öğretmen | LGS tarzı 24 soru, uyarlamalı Kırık Halka teşhisi, 10 soruluk serbest deneme, öğretmen kodu |

İki sayfa da **tek dosya HTML**, internetsiz çalışır (dış CDN, yazı tipi, görsel yok), öğrenci adı istemez, sonuç yalnız cihazda (`localStorage`, önek `dd-mat8u2-`) kalır.

## Konu zinciri (iki sayfanın ortak sözleşmesi)

Halka kimlikleri iki sayfada **aynen** kullanılır. Teşhis sonucu "Önce H3'ü çalış" derken 3B derslerdeki aynı halkaya (`../mat8/index.html#t2h3`) bağlantı verir; yazılı anlatımda karşılığı `#h3` bölümüdür. Zincirde her halkanın önkoşulu bir önceki halkadır (sınıf sütunu, halkanın ilk öğrenildiği sınıf düzeyini gösterir).

| Kimlik | Halka | Önkoşul (sınıf) | Sık yanılgı |
|---|---|---|---|
| `h1` | Cebirsel ifadeler ve değer bulma | 6–7 | 2x + 3 = 5x sanmak; 3x ifadesini "otuz üç" gibi yan yana iki sayı sanmak |
| `h2` | Sıralı ikili ve dik koordinat sistemi | 6 | (3, 5) ile (5, 3) aynı nokta sanmak; eksendeki noktayı bir bölgeye koymak |
| `h3` | Doğrusal ilişki ve sabit değişim hızı | 7 | Değerler artıyorsa ilişki doğrusaldır sanmak (artış sabit olmalı) |
| `h4` | Doğrusal fonksiyon: f(x) = mx + n | 8 | f(4) = f ile 4'ün çarpımı sanmak; 2x yerine 24 yazmak |
| `h5` | Doğrusal fonksiyonun grafiği: eğim ve başlangıç değeri | 8 | y = 3x + 2 eğimini 2 sanmak; eğimde pay ile paydayı ters yazmak |
| `h6` | Temsiller arası geçiş ve gerçek yaşam problemleri | 8 | Her durumda tabloyu seçmek; grafikten kesin değer okunur sanmak |
| `h7` | İki doğrunun birbirine göre durumu | 8 | Paralel doğruların n'leri aynı sanmak; dik için m₂ = −m₁ sanmak |
| `h8` | Doğrusal fonksiyon problemleri ve algoritma | 8 | Algoritmada adım sırasının önemsiz olduğunu sanmak |

## Teşhis testinin tasarımı

- **24 soru**, her halkada 3 soru; her sorunun 4 şıkkı, **tek doğru** cevabı var; her yanlış şıkkın yanılgı notu, her sorunun ipucu ve kısa çözümü var.
- **Uyarlamalı akış:** H4 halkasından başlar. Bir halka 2 soruyla yoklanır (ikisi doğru → geçti, ikisi yanlış → kaldı, biri doğru biri yanlış → 3. soru karar verir). Geçerse bir üst halkaya çıkar; kalırsa bir **önkoşul** halkasına iner. Kalan halkanın altındaki halka geçmişse kırık halka orasıdır. Yukarı çıkıp hepsini geçen öğrenci için, başlangıç halkasının altındaki halkalar H1'den başlayarak sırayla doğrulanır.
- **Serbest deneme:** her halkadan en az bir soru olmak üzere 10 soru; halkada doğru oranı %50'nin altındaysa "kırık" işaretlenir.
- **Öğretmen kodu (`XXXX-XXXX`, 8 karakter, ad içermez):** 35 bit durum → 7 karakter + 1 kontrol karakteri. Alfabe: `0123456789ABCDEFGHJKMNPQRSTVWXYZ` (I, L, O, U yok). Bit düzeni: ünite(2) · halka durumları 8×2 (0 sorulmadı, 1 tamam, 2 kırık) · doğru(6) · soru(6) · mod(1) · ipucu(4). Kontrol karakteri: ilk 7 değerin (2i+1) ağırlıklı toplamı mod 32. `kodla(durum)` ve `coz(kod)` sayfa betiğinde ayrı, belgeli iki fonksiyondur. Kodu çözme: sayfadaki "Öğretmen: kod çöz" bölümü.

## Öğretmenin kontrol etmesi gerekenler (`<!-- KONTROL -->` işaretleri)

- h5: Eğimin "x bir arttığında değişim" ve "iki noktadan hesap" yöntemleri; MEB metni eğim kavramını hangi aşamada tanıtıyor (MAT.8.2.2 açıklamaları "eğim"i anıyor) öğretmenle eşleştirilmeli.
- h6: "Hangi temsil daha ekonomik/kullanışlı" (MAT.8.2.2 d–e) bir yargı sorusudur; öğretmen kontrolünde farklı doğru yanıtlar olabilir. Teşhisteki ilgili soruyu nesnel bir ölçüte (tam değer bulma) bağladım.
- h7: Dik doğruların eğimlerinin çarpımının −1 olması (MAT.8.2.3 açıklamasında geçtiği rapor edildi); paralel/çakışık/kesişen adlandırmaları kitaptaki terimlerle eşleştirilmeli.
- h8: Programdaki "algoritma ifade yöntemleri" (akış şeması, sözde kod Türkçe) bu taslakta yalnızca sözel adım ve karar ifadesiyle anlatıldı; akış şeması çizimi eklenmedi.
- teşhis: Soruların tek doğru cevabı iki kez elle kontrol edildi; yine de öğretmen kontrolü gerekir.
- teşhis: Teşhis, halka başına 3 soruyla çalışır; tek soruluk dikkat hataları üçüncü soruyla dengelenir ama %100 güvenilir değildir.
- teşhis: "Yanılgı notları" öğrencinin seçtiği yanlış şıkka göre otomatik gösterilir; dil ve içerik öğretmenle gözden geçirilmeli.
