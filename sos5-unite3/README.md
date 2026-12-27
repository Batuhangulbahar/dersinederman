# 5. sınıf Sosyal Bilgiler · 3. Öğrenme Alanı: Ortak Mirasımız (TYMM)

> Taslak. İçerik öğretmen kontrolünden geçmeden yayına alınmaz.

| Dosya | Kim için | Ne yapar |
|---|---|---|
| `ogr-kesif-sos5-unite3.html` | Öğrenci | Konu anlatımı + "Dokun ve dene" etkinlikleri + kendini yokla |
| `ogr-teshis-sos5-unite3.html` | Öğrenci | Test + Kırık Halka teşhisi (hangi halkadan başlamalı) |

Teşhis sayfası tek dosya HTML, konu kartları `sos5-ortak/` dosyalarını kullanır; ikisi de internetsiz çalışır, öğrenci adı istemez, sonuç yalnız cihazda (`localStorage`) kalır. Sayfalar `araclar/uretici-sos5` ile üretilir; elle değiştirmeyin, `veri/` dosyalarını düzenleyip yeniden üretin.

Program "yaşadığı ildeki ortak miras ögeleri" der. Sayfalar il-bağımsızdır: örnekler Türkiye'den ve dünyadan kısa tutuldu, öğrenci kendi ilinden bir öge bulur ve ürününü (afiş/broşür) hazırlar; bu performans görevi sayfalarda yürütülmez.

## Konu zinciri (iki sayfanın ortak sözleşmesi)

| Kimlik | Halka | Önkoşul | Programdaki süreç bileşeni | Sık yanılgı |
|---|---|---|---|---|
| `h1` | Zaman kavramları: MÖ, MS, Milat, yüzyıl, tarih şeridi | 4. sınıf | SB.5.3.2 (hazırlık) | MÖ'de sayı büyüdükçe olayın daha yeni olduğunu sanmak |
| `h2` | Arkeoloji, höyük ve Göbeklitepe | h1 | SB.5.3.2 a | Arkeolojiyi hazine avı sanmak |
| `h3` | Anadolu'nun ilk yerleşimlerinde sosyal hayat (Çayönü, Çatalhöyük, Hacılar; beslenme, barınma, geçim) | h2 | SB.5.3.2 a, b, c | Avcı-toplayıcı ile yerleşik hayatı karıştırmak |
| `h4` | Medeniyet; Mezopotamya ve Anadolu medeniyetleri | 4. sınıf | SB.5.3.3 a | Sümer/Babil/Asur ile Hitit/Lidya/İyonları aynı bölgeye koymak |
| `h5` | Medeniyetlerin ortak mirasa katkıları | h4 | SB.5.3.3 a | Hangi medeniyetin hangi katkıyı yaptığını karıştırmak |
| `h6` | Benzerlik, farklılık ve birbirinden etkilenme (bilim, kültür, ekonomi, hukuk) | h5 | SB.5.3.3 b, c | Medeniyetlerin birbirinden bağımsız geliştiğini sanmak |
| `h7` | Ortak miras ögeleri: somut ve somut olmayan miras, UNESCO | 4. sınıf | SB.5.3.1 a | Somut ile somut olmayanı karıştırmak |
| `h8` | Ortak mirasın önemi, korunması, ürün oluşturma ve paylaşma | h7 | SB.5.3.1 a, b, c | Korumanın yalnız devletin işi olduğunu sanmak |

Zincirler: A `h1 → h2 → h3`, B `h4 → h5 → h6`, C `h7 → h8`.

## TYMM programına göre kapsam

Kaynak: MEB TYMM Sosyal Bilgiler Dersi Öğretim Programı, 5. sınıf, 3. Öğrenme Alanı (18 ders saati, s.49–52): <https://tymm.meb.gov.tr/assets/pdf/sosyal-bilgiler-dersi_20260902_111029_619.pdf>

| Kod | Kazanım | Halkalar |
|---|---|---|
| SB.5.3.1 | Yaşadığı ildeki ortak miras ögelerine ilişkin oluşturduğu ürünü paylaşabilme | h7, h8 |
| SB.5.3.2 | Anadolu'da ilk yerleşimleri kuran toplumların sosyal hayatlarına yönelik bakış açısı geliştirebilme | h1, h2, h3 |
| SB.5.3.3 | Mezopotamya ve Anadolu medeniyetlerinin ortak mirasa katkılarını karşılaştırabilme | h4, h5, h6 |

Anahtar kavramlar: avcı-toplayıcı toplum, medeniyet, milat, ortak miras, UNESCO, yerleşik hayat. Programdaki medeniyetler: Sümer, Babil, Asur, Hitit, Lidya, İyonlar (Frigler ve Urartular zenginleştirme önerisidir, alınmadı).

Tarih aralıkları kasten yaklaşık verildi ("yaklaşık 12 bin yıl önce" gibi). Teşhis sayfası kodu: `S53-XXXX-C` (h1…h8, her halka 0 bakılmadı / 1 zayıf / 2 sağlam). Her halkada 4 soru, toplam 32; en çok 15 soruluk uyarlamalı teşhis.

## Açık öğretmen soruları (her HTML'in başındaki KONTROL listesiyle aynı)

- Göbeklitepe için "yaklaşık 12 bin yıl önce" ifadesi ders kitabındaki yıllarla uyumlu mu? (Çatalhöyük, Çayönü ve Hacılar için yıl yazılmadı.)
- Çayönü (Diyarbakır), Çatalhöyük (Konya), Hacılar (Burdur), Göbeklitepe (Şanlıurfa) il bilgileri ve "Çatalhöyük evleri kerpiçtendir" anlatımı kitapla uyumlu mu?
- Katkı eşleştirmeleri (Sümer–çivi yazısı, Babil–Hammurabi Kanunları, Hitit–çivi yazısını kullanma ve kanunlar, Lidya–para, İyonlar–bilim ve felsefe) kitaba uygun mu? Asur'un kitaptaki öne çıkan katkısı nedir; eklenebilir mi?
- Somut olmayan miras örneği (Karagöz) ve UNESCO örnekleri (Göbeklitepe, Çatalhöyük) kitapla uyumlu mu?
- MÖ/MS kuralı ("MÖ'de sayı büyüdükçe eski") kitabın anlatımıyla aynı mı?
