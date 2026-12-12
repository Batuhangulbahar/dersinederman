# 8. sınıf Fen Bilimleri · 2. ünite: Yaşamı Kolaylaştıran Kuvvet (basit makineler)

> Taslak. Bilimsel içerik öğretmen kontrolünden geçmeden yayına alınmaz.

**Program:** Türkiye Yüzyılı Maarif Modeli (TYMM) Fen Bilimleri 8. sınıf, 2. ünite, 16 ders saati. Kaynak: <https://tymm.meb.gov.tr/fen-bilimleri-dersi/unite/436> (sayfadaki güncelleme tarihi 18.09.2026). Ünite listesi: <https://tymm.meb.gov.tr/ogretim-programlari/fen-bilimleri-dersi/9>.

| Dosya | Kim için | Ne yapar |
|---|---|---|
| `ogr-kesif-fen8-unite2.html` | Öğrenci | Konu anlatımı + "Dokun ve dene" (kaldıraç, makara, eğik düzlem) |
| `ogr-teshis-fen8-unite2.html` | Öğrenci | LGS tarzı test + Kırık Halka teşhisi (hangi halkadan başlamalı) |

İki sayfa da **tek dosya HTML**, internetsiz, öğrenci adı yok, sonuç yalnız cihazda (`localStorage`, önek `dd-fen8u2-`). Teşhis sayfası Ünite 1 ile aynı mimariyi ve kod biçimini kullanır; öğretmen kodu `F82-XXXX-C` (8 halka × {bakılmadı, zayıf, sağlam} + kontrol hanesi).

## TYMM kazanımları (ünite sayfasından)

| Kod | Kazanım | Alt maddeler |
|---|---|---|
| FB.8.2.1 | Basit makineleri sınıflandırabilme | a) niteliklerini belirler, b) niteliklerine göre ayrıştırır, c) gruplandırır, ç) etiketler |
| FB.8.2.2 | Günlük yaşamda iş kolaylığı sağlayacak bilimsel model oluşturabilme | a) basit makine modeli önerir, b) modeli yeni kanıtlara göre yeniler |

İçerik çerçevesi: *Basit Makineler*. Anahtar kavramlar: kaldıraç, sabit ve hareketli makara, makara sistemi, eğik düzlem, çıkrık, vida, çark ve kasnaklar, giriş ve çıkış kuvveti, bileşik makine.
Temel kabuller (önkoşul): kütle, ağırlık, doğrultu, yön ve kuvvetin etkisi; fiziksel anlamda **iş**; enerji dönüşümleri ve **enerjinin korunumu**.
**Sınırlamalar (programdan):** kaldıraç, makaralar, eğik düzlem, çıkrık, vida, çark ve kasnaklar **formüle girilmeden, yalnızca oran-orantı ile** incelenir; bileşik makinede yalnızca günlük yaşamdaki avantaj, nitelik ve kullanım amaçlarına değinilir, matematiksel ifadeye girilmez.

## Konu zinciri (iki sayfanın ortak sözleşmesi)

Halka kimlikleri iki sayfada **aynen** kullanılır. Teşhis sonucu "Önce H3'ü çalış" derken keşif sayfasındaki `#h3` bölümüne bağlantı verir. Önkoşul bir **ağaçtır**: yanılan halkanın önkoşuluna inilir.

| Kimlik | Halka | Önkoşul | TYMM bağı | Sık yanılgı |
|---|---|---|---|---|
| `h1` | İş, enerji ve enerjinin korunumu | — | temel kabul | Makinelerin enerjiden ya da işten tasarruf ettiğini sanmak |
| `h2` | Basit makine; giriş–çıkış kuvveti; kuvvetten ve yoldan kazanç | h1 | FB.8.2.1 a | Hem kuvvetten hem yoldan aynı anda kazanç olabileceğini sanmak |
| `h3` | Kaldıraç (destek, kuvvet kolu, yük kolu) | h2 | FB.8.2.1 a–b | Kolları ters yorumlamak ya da eşit kuvvet gerektiğini sanmak |
| `h4` | Sabit ve hareketli makara, makara sistemi | h2 | FB.8.2.1 a–b | Sabit makarada kuvvetten kazanç olduğunu sanmak |
| `h5` | Eğik düzlem ve vida | h2 | FB.8.2.1 a–b | Eğim azalınca kuvvetin arttığını, yol kısalınca işin azaldığını sanmak |
| `h6` | Çıkrık, çark ve kasnaklar | h2 | FB.8.2.1 a–b | Yarıçap oranını ters kurmak; çarkların aynı yönde döndüğünü sanmak |
| `h7` | Basit makineleri sınıflandırma ve bileşik makine | h2 | FB.8.2.1 b–ç | Elektrikle çalışan her aleti basit makine saymak |
| `h8` | Model tasarlama: uygun makineyi seçme, modeli yenileme | h7 | FB.8.2.2 | Amaca uygun makineyi seçememek; modeli kanıta göre yenilememek |

Zincir: `h1 → h2 → {h3, h4, h5, h6, h7}`, `h7 → h8`.

## Teşhis sayfası

32 soru (her halkadan 4), uyarlamalı (en çok 15 soru), serbest test (10 soru), kod `F82-XXXX-C`. Kavram halkaları (h3–h7) en az 2 soruyla sınanır; "bilmiyorum" ve ipucu seçenekleri vardır (ipucuyla bulunan cevap pekişmemiş sayılır).

## KONTROL (öğretmen/ekip doğrulasın)

Her sayfanın başında/içinde `<!-- KONTROL: ... -->` yorumları vardır. Başlıcaları:

- Sorulardaki "kuvvet × yol" karşılaştırması (h2-3, h5-4, h8-4) TYMM'nin "formüle girmeden, yalnızca oran-orantı" sınırlamasını aşıyor mu?
- Çark/kasnak sorularında dişli sayısı yerine yarıçap oranı kullanıldı; kitaptaki gösterimle uyumu.
- "Makas kaldıraç ilkesiyle çalışır, el arabası kaldıraçtır" ifadeleri kitaptaki sınıflamayla aynı mı?
- Makara sisteminde yalnız bir sabit + bir hareketli makara soruldu.
- Model tasarlama (FB.8.2.2) bir performans görevidir; sayfalar yalnız süreci anlatır ve seçim/yenileme mantığını sınar.
