# 5. sınıf Sosyal Bilgiler · 1. Öğrenme Alanı: Birlikte Yaşamak (TYMM)

> Taslak. İçerik öğretmen kontrolünden geçmeden yayına alınmaz.

| Dosya | Kim için | Ne yapar |
|---|---|---|
| `ogr-kesif-sos5-unite1.html` | Öğrenci | Konu anlatımı + "Dokun ve dene" etkinlikleri + kendini yokla |
| `ogr-teshis-sos5-unite1.html` | Öğrenci | Test + Kırık Halka teşhisi (hangi halkadan başlamalı) |

Teşhis sayfası tek dosya HTML, konu kartları `sos5-ortak/` dosyalarını kullanır; ikisi de internetsiz çalışır (dış CDN, yazı tipi, görsel bağlantısı yok), öğrenci adı istemez, sonuç yalnız cihazda (`localStorage`) kalır. Sayfalar `araclar/uretici-sos5` ile üretilir; elle değiştirmeyin, `veri/` dosyalarını düzenleyip yeniden üretin.

## Konu zinciri (iki sayfanın ortak sözleşmesi)

Halka kimlikleri iki sayfada **aynen** kullanılır. Teşhis sonucu "Önce H3'ü çalış" derken keşif sayfasındaki `#h3` bölümüne bağlantı verir.

| Kimlik | Halka | Önkoşul | Programdaki süreç bileşeni | Sık yanılgı |
|---|---|---|---|---|
| `h1` | Dâhil olduğum gruplar | 4. sınıf | SB.5.1.1 a | Grubu yalnız aile sanmak |
| `h2` | Gruplardaki roller | h1 | SB.5.1.1 a | Bir kişinin tek rolü olduğunu sanmak |
| `h3` | Grup, rol, hak ve sorumluluk ilişkisi | h2 | SB.5.1.1 b | Hak ile sorumluluğu karıştırmak |
| `h4` | Kültür ve kültürel özellikler (KKTC ve diğer ülkelerden örnekler) | 4. sınıf | SB.5.1.2 a | Kültürü yalnız yemek/müzik sanmak |
| `h5` | Kültürel özelliklere saygı ve birlikte yaşama | h4 | SB.5.1.2 a, b, c | Farklı olanı yanlış saymak |
| `h6` | Yardımlaşma, dayanışma, STK ve toplumsal birlik | 4. sınıf | SB.5.1.3 a | Yardımı yalnız para sanmak |
| `h7` | Sosyal sorumluluk projesi için fikir üretme ve müzakere | h6 | SB.5.1.3 ç, d | En yüksek sesi doğru fikir saymak |
| `h8` | Projeyi eyleme dönüştürme, görev paylaşımı, paylaşma | h7 | SB.5.1.3 b, c, e | Görev paylaşımını gereksiz saymak |

Zincirler: A `h1 → h2 → h3`, B `h4 → h5`, C `h6 → h7 → h8`.

## TYMM programına göre kapsam

Kaynak: MEB TYMM Sosyal Bilgiler Dersi Öğretim Programı, 5. sınıf, 1. Öğrenme Alanı (16 ders saati, s.39–41): <https://tymm.meb.gov.tr/assets/pdf/sosyal-bilgiler-dersi_20260902_111029_619.pdf>

| Kod | Kazanım | Halkalar |
|---|---|---|
| SB.5.1.1 | Dâhil olduğu gruplar ve bu gruplardaki rolleri arasındaki ilişkileri çözümleyebilme | h1, h2, h3 |
| SB.5.1.2 | Kültürel özelliklere saygı duymanın birlikte yaşamaya etkisini yorumlayabilme | h4, h5 |
| SB.5.1.3 | Toplumsal birliği sürdürmeye yönelik yardımlaşma ve dayanışma faaliyetlerine katkı sağlayabilme | h6, h7, h8 |

Anahtar kavramlar: birlik ve beraberlik, dayanışma, grup, hak, kültür, rol, saygı, sorumluluk, STK, yardımlaşma. Programdaki performans görevi (sosyal sorumluluk projesi, broşür ve video) bu sayfalarda yürütülmez; sayfalar yalnız bilgi ve kavram katmanını sınar.

Teşhis sayfası kodu: `S51-XXXX-C` (halka sırası h1…h8, her halka 0 bakılmadı / 1 zayıf / 2 sağlam). Her halkada 4 soru, toplam 32; en çok 15 soruluk uyarlamalı teşhis.

## Açık öğretmen soruları (her HTML'in başındaki KONTROL listesiyle aynı)

- Hak ve sorumluluk örnekleri (sevgi görmek/güvende olmak hak; oda toplamak sorumluluk) ders kitabıyla uyumlu mu?
- KKTC–Türkiye benzerlikleri (dil, bayramlar, tarihî bağlar) ders kitabındaki ifadelerle aynı düzeyde mi?
- STK tanımı ("gönüllü, devlet kurumu olmayan kuruluş") ders kitabıyla uyumlu mu?
- Görev adları (yönetici, ihtiyaç saptama, kaynak belirleyici, kampanya sorumlusu, faaliyet yürütücüleri) program örneğiyle aynıdır; kitap farklı adlandırıyor mu?
