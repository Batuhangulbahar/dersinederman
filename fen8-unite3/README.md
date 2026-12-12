# 8. sınıf Fen Bilimleri · 3. ünite: Yaşamın Gizemi (DNA, kalıtım, mutasyon, adaptasyon)

> Taslak. Bilimsel içerik öğretmen kontrolünden geçmeden yayına alınmaz.

**Program:** Türkiye Yüzyılı Maarif Modeli (TYMM) Fen Bilimleri 8. sınıf, 3. ünite, 26 ders saati. Kaynak: <https://tymm.meb.gov.tr/fen-bilimleri-dersi/unite/437> (sayfadaki güncelleme tarihi 24.08.2026). Ünite listesi: <https://tymm.meb.gov.tr/ogretim-programlari/fen-bilimleri-dersi/9>.

| Dosya | Kim için | Ne yapar |
|---|---|---|
| `ogr-kesif-fen8-unite3.html` | Öğrenci | Konu anlatımı + "Dokun ve dene" (DNA baz eşleştirme, çaprazlama karesi) |
| `ogr-teshis-fen8-unite3.html` | Öğrenci | LGS tarzı test + Kırık Halka teşhisi (hangi halkadan başlamalı) |

İki sayfa da **tek dosya HTML**, internetsiz, öğrenci adı yok, sonuç yalnız cihazda (`localStorage`, önek `dd-fen8u3-`). Teşhis sayfası Ünite 1 ile aynı mimariyi ve kod biçimini kullanır; öğretmen kodu `F83-XXXX-C`.

## TYMM kazanımları (ünite sayfasından)

| Kod | Kazanım |
|---|---|
| FB.8.3.1 | Nükleotid, gen, DNA ve kromozom kavramları arasındaki ilişkiyi yapılandırabilme |
| FB.8.3.2 | DNA'nın yapısını model üzerinde bilimsel olarak gözlemleyebilme |
| FB.8.3.3 | Mitoz ve mayoz kavramları arasındaki ilişkiyi karşılaştırabilme |
| FB.8.3.4 | Kalıtımla ilgili kavramları yapılandırabilme |
| FB.8.3.5 | Tek karakter çaprazlamaları ile ilgili problemler çözerek sonuçlarına ilişkin bilimsel çıkarım yapabilme |
| FB.8.3.6 | Akraba evliliklerinin genetik sonuçlarını tartışabilme |
| FB.8.3.7 | Mutasyonla ilgili bilgi toplayabilme |
| FB.8.3.8 | Canlıların yaşadıkları çevreye uyumlarına ilişkin bilimsel çıkarım yapabilme |

İçerik çerçevesi: *DNA ve Genetik Kod; Mitoz ve Mayoz; Kalıtım; Mutasyon ve Adaptasyon*. Anahtar kavramlar: DNA'nın yapısı, nükleotid, gen, kromozom, mitoz bölünme, mayoz bölünme, alel, genotip, fenotip, saf döl, melez döl, baskın, çekinik, çaprazlama, cinsiyet, akraba evlilikleri, mutasyon, adaptasyon, doğal seçilim, varyasyon.
Temel kabuller (önkoşul): hücrenin yönetim merkezi çekirdek ve kalıtım maddesi çekirdekte; üreme, büyüme-gelişme ile hücre bölünmeleri; eşeyli ve eşeysiz üreme.

**Sınırlamalar (programdan):** nükleotid hesaplamalarına girilmez; DNA bağlarının adlarına ve pürin–pirimidin ayrımına girilmez (azotlu organik bazların isimleri ve eşleşmeleri verilir); büyüklük sıralamasına girilmez; mitoz ve mayozun evreleri anlatılmaz (yalnız mayozun iki aşamadan oluştuğuna değinilir); tek karakter çaprazlamada yalnız bezelye ve baskın/çekinik alel kullanılır; insanda cinsiyetin babadan gelen eşey kromozomuyla belirlendiği açıklanır.

## Konu zinciri (iki sayfanın ortak sözleşmesi)

Halka kimlikleri iki sayfada **aynen** kullanılır. Önkoşul bir **ağaçtır**: yanılan halkanın önkoşuluna inilir.

| Kimlik | Halka | Önkoşul | TYMM bağı | Sık yanılgı |
|---|---|---|---|---|
| `h1` | Çekirdek, kalıtım maddesi, hücre bölünmesi ve üreme | — | temel kabuller | Eşeyli/eşeysiz üremeyi, bölünme ve büyüme ilişkisini karıştırmak |
| `h2` | Nükleotid, gen, DNA ve kromozom ilişkisi | h1 | FB.8.3.1 | Kavramların birbirini oluşturma yönünü ters kurmak |
| `h3` | DNA'nın yapısı (çift zincir, azotlu bazlar, A–T / G–C) | h2 | FB.8.3.2 | Bazların eşleşmesini karıştırmak; DNA'yı tek zincirli sanmak |
| `h4` | Mitoz ve mayoz bölünme | h1 | FB.8.3.3 | Görevlerini ve kromozom sayısı farkını karıştırmak |
| `h5` | Kalıtım kavramları (alel, baskın–çekinik, saf–melez, genotip–fenotip) | h2 | FB.8.3.4 | Genotip ile fenotipi, saf ile melezi karıştırmak |
| `h6` | Tek karakter çaprazlama (bezelye); cinsiyetin belirlenmesi | h5 | FB.8.3.5 | 3:1 ile 1:2:1 oranlarını karıştırmak; kareyi yanlış doldurmak |
| `h7` | Akraba evliliklerinin genetik sonuçları | h6 | FB.8.3.6 | Her çocuğun hasta olacağını ya da riskin hiç olmadığını sanmak |
| `h8` | Mutasyon, varyasyon ve adaptasyon | h3 | FB.8.3.7, FB.8.3.8 | Canlının çevreye uyum için isteğiyle değiştiğini sanmak |

Zincir: `h1 → h2 → h3 → h8`, `h2 → h5 → h6 → h7`, `h1 → h4`.

## Teşhis sayfası

32 soru (her halkadan 4), uyarlamalı (en çok 15 soru), serbest test (10 soru), kod `F83-XXXX-C`. Kavram halkaları (h3–h8) en az 2 soruyla sınanır; "bilmiyorum" ve ipucu vardır (ipucuyla bulunan cevap pekişmemiş sayılır).

## KONTROL (öğretmen/ekip doğrulasın)

- Bütün sınırlamalara uyuldu mu? ("Kromozomlar DNA içerir" sadeleştirmesi, "mitozda tek aşama", "mitozda 2, mayozda 4 hücre" kitapla aynı mı?)
- Akraba evliliği metinleri hassas bir konudur; ifade "risk artar, kesin değil" düzeyinde tutuldu. Öğretmen gözden geçirsin.
- FB.8.3.7 (bilgi toplama) ve FB.8.3.8'in etkinlik kısımları (poster, rol yapma) sayfada yok; test yalnız kavram bilgisini sınar.
- Çaprazlama karesi oyuncağı yalnız bezelye ve baskın/çekinik alelle çalışır.
