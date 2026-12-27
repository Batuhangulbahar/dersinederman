# Dersime Derman

Bir zincir düşün. Her halkası bir konu: rakam, sayı, toplama, çarpma, çarpım tablosu, bölme. Bir halka kırıksa zincir tam oradan kopar. Bölmede zorlanan bir çocuğun asıl sorunu bazen bölme değildir; 6 kere 7'nin kaç ettiğini bilmiyordur.

Dersime Derman bir **dedektif** gibi çalışır: önce kolay, sonra biraz daha zor sorular sorar, zincirin nerede kırıldığını bulur ve "Önce bunu çalış" der. Sonra bir **öğretmen** gibi yardım eder: cevabı söylemez, ipucu verir; karıştırılan iki şeyi yan yana gösterir; dokunup oynanabilen küçük oyuncaklar açar. Öğretmen de bütün sınıfın haritasını görür.

## Şu anki hedefimiz

Uygulama kimsenin kafasını karıştırmasın. Bir çocuk yanlış yapacaksa, yalnızca **bilmediği bir şey** yüzünden yapsın; karışık bir yazı, yanlış bir çizim ya da şaşırtan bir düğme yüzünden değil.

Bunu bulmak için ekip rol yapar: "Ben Ay'ın dönmesini dolanmasıyla karıştıran bir çocuğum" diyerek uygulamayı o çocuk gibi kullanırız ve uygulamanın doğru yeri bulup bulmadığına bakarız. Ayrıntı: [`testler/`](testler/) ve [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Üç sayfa

| Sayfa | Kim için | Ne yapar |
|---|---|---|
| Keşif tahtaları ("Dokun ve dene") | Öğrenci | Animasyonu izle, sonra kendin dokun. Animasyon yazıyla aynı şeyi mi gösteriyor? |
| Teşhis ("Kırık Halka") | Öğrenci | Kısa sorularla hangi konudan başlanacağını bulur. Sonuç cihazda kalır, öğretmene kısa bir kod verilir. |
| Öğretmen paneli | Öğretmen | Öğrenci kodlarından sınıfın konu haritasını, "kim kime anlatsın" önerisini ve veli kartlarını çıkarır. |

Şu an yayında olan 5. sınıf Fen, 1. ünite ("Gökyüzündeki Komşularımız ve Biz") sayfaları:

- Keşif: https://ozgur79.github.io/dersime-derman-pages/fen5-unite1/ogr-kesif-fen5-unite1.html
- Teşhis: https://ozgur79.github.io/dersime-derman-pages/fen5-unite1/ogr-teshis-fen5-unite1.html
- Öğretmen paneli: https://ozgur79.github.io/dersime-derman-pages/fen5-unite1/ogrt-panel-fen5-unite1.html

## Yol haritası

1. **5. sınıf** ile denemek (şu an)
2. **8. sınıf, LGS hazırlık** ile denemek
3. **Telefon uygulaması** yapıp **TEKNOFEST**'te yarışmak

Aşamalar ve geçiş ölçütleri: [`docs/YOL-HARITASI.md`](docs/YOL-HARITASI.md). Şu anki test avı: [`testler/FEN5-UNITE1-AV-PLANI.md`](testler/FEN5-UNITE1-AV-PLANI.md).

## Depo yapısı

```
dersinederman/
├── README.md
├── CONTRIBUTING.md          # Ekip çalışma kuralları
├── index.html               # Giriş sayfası: sınıf ve ders seçimi (GitHub Pages ana sayfası)
├── giris/                   # Giriş sayfasının teması ve ders listesi (ders sayfaları kendi temasını taşır)
├── fen5/                    # 5. sınıf Fen Bilimleri: 7 üniteli tek sayfa (seçilen tema, olduğu gibi)
├── fen5-unite1/             # Ünite klasörü (yeni üniteler aynı düzende eklenir)
├── fen8/                    # 8. sınıf Fen Bilimleri 3B dersler (Fen Adaları): 3 ada, 3 ünite
├── fen8-unite1..3/          # 8. sınıf Fen yazılı anlatım + teşhis: Mevsimler ve İklim · Yaşamı Kolaylaştıran Kuvvet · Yaşamın Gizemi
├── mat8/                    # 8. sınıf Matematik 3B dersler (Sayı Adaları): 3 ada, 24 ders
├── mat8-unite1..3/          # 8. sınıf Matematik yazılı anlatım + teşhis: Sayılar ve Nicelikler · Cebirsel Düşünme ve Değişimler · Geometrik Şekiller
├── sos5-ortak/              # Sosyal 5 konu kartlarının ortak görünümü, davranışı ve çizimleri
├── sos5-unite1..3/          # 5. sınıf Sosyal Bilgiler (konu kartları + teşhis): Birlikte Yaşamak · Evimiz Dünya · Ortak Mirasımız
├── araclar/                 # Sayfa üreticileri (uretici-fen8, uretici-mat8, uretici-sos5: sayfaları verilerden yeniden üretir)
├── testler/                 # Rol yapma test senaryoları ve sonuçları
├── docs/                    # Kararlar, notlar
└── .github/                 # Pull request ve sorun şablonları
```

## Gizlilik ilkesi

Öğrenci adı toplanmaz. Sonuçlar öğrencinin cihazında kalır; öğretmene yalnızca kısa bir kod ve okul numarası gider. Bu ilkeyi bozan bir değişiklik kabul edilmez.

## Ekip

5 kişilik ekip: Batu (kaptan, proje yöneticisi), Ali, Furkan, Serdar, Yusuf. Her cumartesi 14.00'te buluşuyoruz. Kim ne yapıyor: [`docs/EKIP.md`](docs/EKIP.md). Katkı vermek için [`CONTRIBUTING.md`](CONTRIBUTING.md) dosyasını okuyun.
