# 8. sınıf Fen Bilimleri · 1. ünite: Mevsimler ve İklim (LGS)

> Taslak. Bilimsel içerik öğretmen kontrolünden geçmeden yayına alınmaz.

| Dosya | Kim için | Ne yapar |
|---|---|---|
| `ogr-kesif-fen8-unite1.html` | Öğrenci | Konu anlatımı + "Dokun ve dene" etkileşimleri |
| `ogr-teshis-fen8-unite1.html` | Öğrenci | LGS tarzı test + Kırık Halka teşhisi (hangi halkadan başlamalı) |

Her iki sayfa da **tek dosya HTML**, internetsiz çalışır (dış CDN, yazı tipi, görsel bağlantısı yok), öğrenci adı istemez, sonuç yalnız cihazda (`localStorage`) kalır.

## Konu zinciri (iki sayfanın ortak sözleşmesi)

Halka kimlikleri iki sayfada **aynen** kullanılır. Keşif sayfasındaki bölüm başlıkları ve teşhis sayfasındaki soru etiketleri bu kimliklere bağlanır; teşhis sonucu "Önce H3'ü çalış" derken keşif sayfasındaki `#h3` bölümüne bağlantı verir.

| Kimlik | Halka | Önkoşul (sınıf) | Sık yanılgı |
|---|---|---|---|
| `h1` | Dünya'nın dönmesi (gece-gündüz) ve Güneş etrafında dolanması (yıl) | 5. sınıf | Dönme ile dolanmayı karıştırmak |
| `h2` | Dönme ekseninin eğik olması (yaklaşık 23,5°) ve eğikliğin yıl boyu aynı yöne bakması | 8 | Eksenin dik olduğunu ya da yıl içinde eğimin değiştiğini sanmak |
| `h3` | Güneş ışınlarının geliş açısı: dik gelen ışın birim yüzeye daha çok enerji bırakır | 8 | "Yazın Dünya Güneş'e yaklaşır" (yanlış; mesafe mevsimin sebebi değildir) |
| `h4` | 21 Haziran / 21 Aralık gün dönümleri, 21 Mart / 23 Eylül ekinokslar; gece-gündüz süreleri | 8 | Ekinoksta her yerde gün 12 saat olunca "ışınlar her yere dik gelir" sanmak |
| `h5` | Kuzey ve Güney yarım kürede aynı anda zıt mevsim yaşanması | 8 | Mevsimin bütün Dünya'da aynı anda yaşandığını sanmak |
| `h6` | Hava olayları (kısa süreli, dar alan) ile iklim (uzun yıllar, geniş alan) farkı | 8 | Bir günlük havayı iklim saymak |
| `h7` | Sıcaklık farkı → basınç farkı → rüzgâr (yüksek basınçtan alçak basınca) | 7–8 | Rüzgârın alçaktan yükseğe estiğini sanmak |
| `h8` | İklim bilimi (klimatoloji, iklim bilimci) ve meteoroloji (meteorolog) | 8 | İki bilim dalının işini karıştırmak |

Kazanım ifadeleri ve tarih/derece değerleri MEB öğretim programı ve ders kitabıyla kontrol edilecek; emin olunmayan yerler sayfada `<!-- KONTROL: ... -->` yorumuyla işaretlenir.

## Ortak görünüm

Aynı ailedenmiş gibi görünsünler diye iki sayfa da şu değişkenleri kullanır:

```css
:root{
  --zemin:#f7f5ef; --yuzey:#ffffff; --metin:#1f2430; --soluk:#5b6270;
  --ana:#2457c5; --ana-acik:#e6edfb; --dogru:#1f7a4d; --yanlis:#b3261e; --uyari:#a15c00;
  --yaricap:14px; --golge:0 1px 3px rgba(0,0,0,.08);
  font-family: system-ui, "Segoe UI", Roboto, sans-serif;
}
```

Koyu mod `prefers-color-scheme: dark` ile, en az 16 px metin, 44 px dokunma hedefi, `prefers-reduced-motion` desteği. Dil sade: 8. sınıf öğrencisi bir kez okuyunca anlamalı.
