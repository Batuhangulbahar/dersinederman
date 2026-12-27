# 5. sınıf Sosyal Bilgiler · 2. Öğrenme Alanı: Evimiz Dünya (TYMM)

> Taslak. İçerik öğretmen kontrolünden geçmeden yayına alınmaz.

| Dosya | Kim için | Ne yapar |
|---|---|---|
| `ogr-kesif-sos5-unite2.html` | Öğrenci | Konu anlatımı + "Dokun ve dene" etkinlikleri + kendini yokla |
| `ogr-teshis-sos5-unite2.html` | Öğrenci | Test + Kırık Halka teşhisi (hangi halkadan başlamalı) |

Teşhis sayfası tek dosya HTML, konu kartları `sos5-ortak/` dosyalarını kullanır; ikisi de internetsiz çalışır, öğrenci adı istemez, sonuç yalnız cihazda (`localStorage`) kalır. Sayfalar `araclar/uretici-sos5` ile üretilir; elle değiştirmeyin, `veri/` dosyalarını düzenleyip yeniden üretin.

Program "yaşadığı il" der. Sayfalar **il-bağımsızdır**: bir ili merkeze almaz; örnekler birkaç farklı ilden kısadır, öğrenci kendi iline etkinlikte uygular (h3'teki "Konum cümlem" kutusu).

## Konu zinciri (iki sayfanın ortak sözleşmesi)

| Kimlik | Halka | Önkoşul | Programdaki süreç bileşeni | Sık yanılgı |
|---|---|---|---|---|
| `h1` | Yön bulma ve harita okuma (hazırlık) | 4. sınıf | SB.5.2.1 (temel kabul: konum ve yön bulma) | Ana/ara yönleri karıştırmak; lejantı bilmemek |
| `h2` | İlimin göreceli konumu | h1 | SB.5.2.1 a | Göreceli konumu tam adres sanmak |
| `h3` | Göreceli konumu tablo, harita ve sözle anlatma | h2 | SB.5.2.1 b, c | Konumu yalnız yazıyla anlatılır sanmak |
| `h4` | Doğal ve beşerî çevre; değişimin nedenleri | 4. sınıf | SB.5.2.2 a | Doğal ile beşerî çevreyi karıştırmak |
| `h5` | Değişimin etkilediği unsurlar, sonuçları, çevreyi koruma (yeşil vatan) | h4 | SB.5.2.2 b, c, ç | Neden ile sonucu karıştırmak |
| `h6` | Afetler, AFAD, etkilerini azaltma, farkındalık etkinliği (plan–uygulama–değerlendirme) | 4. sınıf | SB.5.2.3 a, b, c | Afeti önlenemez kader sanmak |
| `h7` | Kara sınırı olan komşu devletler (8 devlet, başkent, yön) | 4. sınıf | SB.5.2.4 (içerik) | Başkentleri/yönleri karıştırmak |
| `h8` | Güvenilir kaynaktan bilgi bulma, doğrulama, kaydetme | h7 | SB.5.2.4 a, b, c, ç | Tek kaynağa hemen inanmak |

Zincirler: A `h1 → h2 → h3`, B `h4 → h5`, C `h6`, D `h7 → h8`.

## TYMM programına göre kapsam

Kaynak: MEB TYMM Sosyal Bilgiler Dersi Öğretim Programı, 5. sınıf, 2. Öğrenme Alanı (22 ders saati, s.43–47): <https://tymm.meb.gov.tr/assets/pdf/sosyal-bilgiler-dersi_20260902_111029_619.pdf>

| Kod | Kazanım | Halkalar |
|---|---|---|
| SB.5.2.1 | Yaşadığı ilin göreceli konum özelliklerini algılayabilme | h1, h2, h3 |
| SB.5.2.2 | Yaşadığı ilde doğal ve beşerî çevredeki değişimi neden ve sonuçlarıyla yorumlayabilme | h4, h5 |
| SB.5.2.3 | Yaşadığı ilde meydana gelebilecek afetlerin etkilerini azaltmaya yönelik farkındalık etkinliği fikrini eyleme dönüştürebilme | h6 |
| SB.5.2.4 | Ülkemize kara sınırı olan komşu devletler hakkında bilgi toplayabilme | h7, h8 |

Anahtar kavramlar: AFAD, afet, beşerî çevre, coğrafya, doğal çevre, göreceli konum, komşu devlet, sınır. Programdaki performans görevi (komşu devletleri tanıtan afiş) ve afet farkındalık etkinliğinin uygulanması bu sayfalarda yürütülmez; sayfalar bilgi ve kavram katmanını sınar.

Teşhis sayfası kodu: `S52-XXXX-C` (h1…h8, her halka 0 bakılmadı / 1 zayıf / 2 sağlam). Her halkada 4 soru, toplam 32; en çok 15 soruluk uyarlamalı teşhis.

## Açık öğretmen soruları (her HTML'in başındaki KONTROL listesiyle aynı)

- Örnek il yönleri (Eskişehir, Konya, Van Ankara'ya göre; Edirne batıda) atlasla doğru mu?
- 8 kara komşu, başkentler ve yön grupları ders kitabıyla uyumlu mu? Azerbaycan'ın sınırı Nahçıvan üzerinden olduğu kitapta nasıl anlatılıyor?
- Afet hazırlığı örnekleri (acil durum çantası, toplanma alanı, eşya sabitleme, çök-kapan-tutun) AFAD önerileriyle uyumlu mu? AFAD tanımı kitapla aynı mı?
- "Yeşil vatan" ve "beşerî çevre" tanımları ders kitabıyla uyumlu mu?
- Komşuların bayrak ve millî marş (bağımsızlık sembolleri) bilgisi programda var; sayfalara ayrıntı yazılmadı, öğretmen ekleyecek mi?
