# 8. sınıf Matematik · 3. tema: Geometrik Şekiller (MAT.8.3.1–MAT.8.3.6)

> Taslak. Bilimsel/matematiksel içerik öğretmen kontrolünden geçmeden yayına alınmaz.

Program ve kaynak bilgisi için bkz. [`../mat8-unite1/README.md`](../mat8-unite1/README.md). Bu klasör **3. tema**dır: Geometrik Şekiller. Kaynak: <https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/474>. Programın 2026-27'de 8. sınıfa uygulandığı Batu'nun beyanıyla esas alındı; TYMM sayfası uygulama yılını açıkça yazmıyor.

## Öğrenme çıktıları (Geometrik Şekiller)

- **MAT.8.3.1** Matematiksel araç ve teknoloji yardımıyla üçgenin kenarları ve açıları arasındaki ilişkiyi yorumlayabilme
- **MAT.8.3.2** Matematiksel araç ve teknoloji yardımıyla üçgenin kenar uzunlukları arasındaki ilişkiye yönelik çıkarım yapabilme
- **MAT.8.3.3** Bir üçgene eş üçgen oluşturmak için üçgenle ilgili bilinmesi yeterli olan elemanlara dair çıkarım yapabilme
- **MAT.8.3.4** Bir üçgene benzer üçgen oluşturmak için üçgenle ilgili bilinmesi yeterli olan elemanlara dair çıkarım yapabilme
- **MAT.8.3.5** Kenar uzunlukları a²+ b²= c² eşitliğini sağlayan üçgenleri oluşturarak dik üçgen olduklarını; dik üçgenlerde dik kenar uzunluklarının kareleri toplamının hipotenüs uzunluğunun karesine eşit olduğunu yorumlayabilme
- **MAT.8.3.6** Üçgende açı-kenar ilişkisi, üçgen eşitsizliği ve Pisagor bağıntısını içeren problemleri çözebilme

| Dosya | Kim için | Ne yapar |
|---|---|---|
| `ogr-kesif-mat8-unite3.html` | Öğrenci | Konu anlatımı (örnek, çözümlü örnek, yanılgı kutusu, ipuçlu "kendini yokla") + "Dokun ve dene" etkileşimleri |
| `ogr-teshis-mat8-unite3.html` | Öğrenci / öğretmen | LGS tarzı 24 soru, uyarlamalı Kırık Halka teşhisi, 10 soruluk serbest deneme, öğretmen kodu |

İki sayfa da **tek dosya HTML**, internetsiz çalışır (dış CDN, yazı tipi, görsel yok), öğrenci adı istemez, sonuç yalnız cihazda (`localStorage`, önek `dd-mat8u3-`) kalır.

## Konu zinciri (iki sayfanın ortak sözleşmesi)

Halka kimlikleri iki sayfada **aynen** kullanılır. Teşhis sonucu "Önce H3'ü çalış" derken 3B derslerdeki aynı halkaya (`../mat8/index.html#t3h3`) bağlantı verir; yazılı anlatımda karşılığı `#h3` bölümüdür. Zincirde her halkanın önkoşulu bir önceki halkadır (sınıf sütunu, halkanın ilk öğrenildiği sınıf düzeyini gösterir).

| Kimlik | Halka | Önkoşul (sınıf) | Sık yanılgı |
|---|---|---|---|
| `h1` | Üçgenin elemanları ve iç açıları toplamı | 5–7 | Üçgenin iç açıları toplamının 360° olduğunu sanmak |
| `h2` | Üçgende açı-kenar ilişkisi | 8 | Açının yanındaki kenara bakmak; açı büyüdükçe karşısındaki kenarın kısaldığını sanmak |
| `h3` | Üçgen eşitsizliği | 8 | Kenarların toplamı en uzun kenara eşitse de üçgen kurulur sanmak |
| `h4` | Üçgenlerde eşlik | 8 | Üç açı eşitse üçgenlerin eş olduğunu sanmak; KAK'ta açının kenarların arasında olması gerektiğini unutmak |
| `h5` | Üçgenlerde benzerlik | 8 | Benzer üçgenlerde kenar farkının sabit olduğunu sanmak (sabit olan oran) |
| `h6` | Pisagor bağıntısı | 8 | Hipotenüs = dik kenarların toplamı sanmak; Pisagor'u her üçgende kullanmak |
| `h7` | Pisagor bağıntısı ile üçgenin türü | 8 | En uzun kenar çok uzunsa üçgenin geniş açılı olduğunu sanmak |
| `h8` | Açı-kenar, üçgen eşitsizliği ve Pisagor problemleri | 8 | Hipotenüsü en uzun kenar olarak seçmemek; dar açılı koşulunu atlayıp yalnız üçgen eşitsizliğine bakmak |

## Teşhis testinin tasarımı

- **24 soru**, her halkada 3 soru; her sorunun 4 şıkkı, **tek doğru** cevabı var; her yanlış şıkkın yanılgı notu, her sorunun ipucu ve kısa çözümü var.
- **Uyarlamalı akış:** H4 halkasından başlar. Bir halka 2 soruyla yoklanır (ikisi doğru → geçti, ikisi yanlış → kaldı, biri doğru biri yanlış → 3. soru karar verir). Geçerse bir üst halkaya çıkar; kalırsa bir **önkoşul** halkasına iner. Kalan halkanın altındaki halka geçmişse kırık halka orasıdır. Yukarı çıkıp hepsini geçen öğrenci için, başlangıç halkasının altındaki halkalar H1'den başlayarak sırayla doğrulanır.
- **Serbest deneme:** her halkadan en az bir soru olmak üzere 10 soru; halkada doğru oranı %50'nin altındaysa "kırık" işaretlenir.
- **Öğretmen kodu (`XXXX-XXXX`, 8 karakter, ad içermez):** 35 bit durum → 7 karakter + 1 kontrol karakteri. Alfabe: `0123456789ABCDEFGHJKMNPQRSTVWXYZ` (I, L, O, U yok). Bit düzeni: ünite(2) · halka durumları 8×2 (0 sorulmadı, 1 tamam, 2 kırık) · doğru(6) · soru(6) · mod(1) · ipucu(4). Kontrol karakteri: ilk 7 değerin (2i+1) ağırlıklı toplamı mod 32. `kodla(durum)` ve `coz(kod)` sayfa betiğinde ayrı, belgeli iki fonksiyondur. Kodu çözme: sayfadaki "Öğretmen: kod çöz" bölümü.

## Öğretmenin kontrol etmesi gerekenler (`<!-- KONTROL -->` işaretleri)

- h4: Eşlik koşullarının adları (KKK, KAK, AKA) ve "KKA/AAK" durumunun ele alınma biçimi; TYMM metni yalnız "bilinmesi yeterli elemanlar" diyor, ders kitabındaki koşul listesiyle eşleştirilmeli (AAK koşulu bu taslakta yer almadı).
- h5: "Çevrelerin oranı benzerlik oranına eşittir" bilgisi programın bu ünitesinde var mı kontrol et (alan oranı bu taslakta yok). Benzerlik koşulları AA, KKK, KAK olarak yazıldı.
- h7: Dar/geniş açılı üçgen için a² + b² &gt; c² / &lt; c² kuralı TYMM açıklamalarında (MAT.8.3.5) geçtiği rapor edildi; kitabın ifade biçimiyle eşleştirilmeli.
- teşhis: Soruların tek doğru cevabı iki kez elle kontrol edildi; yine de öğretmen kontrolü gerekir.
- teşhis: h8 üçüncü soru çok adımlı (üçgen eşitsizliği + dar açılı koşulu); LGS düzeyine uygunluğu öğretmenle gözden geçirilmeli.
- teşhis: Teşhis, halka başına 3 soruyla çalışır; tek soruluk dikkat hataları üçüncü soruyla dengelenir ama %100 güvenilir değildir.
- teşhis: "Yanılgı notları" öğrencinin seçtiği yanlış şıkka göre otomatik gösterilir; dil ve içerik öğretmenle gözden geçirilmeli.
