# Fen 8 sayfa üreticisi

Fen 8 üniteleri için **teşhis (test) sayfalarını** (Ü1, Ü2, Ü3) ve **konu anlatımı sayfalarını** (Ü2, Ü3) tek şablondan üretir. Teşhis motoru (uyarlamalı soru seçimi, ağaç önkoşul, öğretmen kodu, arayüz) `sablon-teshis.html` içindedir; her ünitenin yalnız **verisi** (halkalar, sorular, şekiller, KONTROL listesi) `veri/` klasöründedir. Böylece motoru düzeltmek tek yerde yapılır.

Ü1'in konu anlatımı (`fen8-unite1/ogr-kesif-fen8-unite1.html`) elle yazılmıştır, üretilmez; üreticinin keşif şablonu onun CSS'sini ve ortak betiğini (ilerleme, "kendini yokla") kullanır, bu yüzden o dosyadaki bu bölümleri değiştirirsen Ü2/Ü3 keşif çıktıları da değişir.

## Çalıştırma

Gereken: Python 3 ve Node.js.

```
python araclar/uretici-fen8/uret.py            # hepsini üretir ve fen8-uniteN/ klasörlerine yazar
python araclar/uretici-fen8/uret.py 2          # yalnız Ü2
python araclar/uretici-fen8/uret.py --kontrol  # yazmaz; depodaki HTML ile aynı mı diye bakar (çıkış kodu 1 = fark var)
```

Çıktı, depodaki commitli HTML ile **bire bir aynıdır** (`--kontrol` hepsi için "AYNI" verir; satır sonu farkı önemsenmez).

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `sablon-teshis.html` | Teşhis sayfası şablonu: motor + arayüz + öğretmen kodu (`kodUret` / `kodCoz`) |
| `veri/veriN.js` | Ünite N: `UNITE`, halkalar (`HALKALAR`, ağaç önkoşul), `MIN_SORU`, `GIRIS_SIRASI`, `SORULAR` |
| `veri/sekilN.js` | Ünite N için inline SVG şekilleri (`SEKIL`) |
| `veri/baslikN.txt`, `veri/kontrolN.txt` | Sayfa başlığı ve HTML başındaki KONTROL listesi |
| `veri/kesifN_*` (N = 2, 3) | Konu anlatımı: `_cfg.txt` (başlık, giriş, menü), `_main.html` (8 halka), `_js.js` (yoklama soruları), `_etk.js` (etkileşimler) |
| `balance.js` | Doğru şıkları A/B/C/D arasında dengeler ("I, II, III" sorularına dokunmaz) |
| `sinama.js` | Üretilen teşhis sayfasını Node'da sınar |

## Sınama

```
node araclar/uretici-fen8/sinama.js fen8-unite2/ogr-teshis-fen8-unite2.html
```

Sorular için şunu denetler: dört şık da dolu mu, her yanlış şık için yanılgı notu var mı, şekil anahtarları var mı, her halkada en az 3 soru ve 3 zorluk düzeyi var mı. Sonra 6561 öğretmen kodunun hepsini üretip çözer; yapay öğrencileri çalıştırır (her halkada hep yanlış yapan, hepsini bilen, hepsi yanlış, her yanılgı etiketini seçen) ve hangi halkanın "kırık halka" çıktığını 200 farklı rastgele tohumla sayar.

Tarayıcı denetimi (konsol hatası, kaydırıcılar, koyu mod) için aracın içinde ayrı bir betik yok; sayfaları headless Chrome'da açıp konsol çıktısına bakmak yeterlidir.

## Yeni ünite eklemek

1. `veri/veriN.js`, `sekilN.js`, `baslikN.txt`, `kontrolN.txt` dosyalarını mevcut birinden kopyalayıp değiştir (halka kimlikleri `h1…h8`, kod öneki `F8N`, anahtar öneki `dd-fen8uN-`).
2. İstersen `veri/kesifN_*` dosyalarını da ekle ve `uret.py` içindeki `("2", "3")` listesine N'yi ekle.
3. `python uret.py N`, ardından `node sinama.js fen8-uniteN/ogr-teshis-fen8-uniteN.html`.
