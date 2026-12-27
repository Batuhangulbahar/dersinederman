# Sosyal Bilgiler 5 sayfa üreticisi

5. sınıf Sosyal Bilgiler öğrenme alanları (1, 2, 3) için **teşhis (test)** ve **konu anlatımı (keşif)** sayfalarını tek şablondan üretir. Motor (uyarlamalı soru seçimi, ağaç önkoşul, öğretmen kodu, arayüz) `sablon-teshis.html` içindedir; her alanın yalnız **verisi** `veri/` klasöründedir. `uretici-fen8` ile aynı mimaridir; Fen 5 gibi yeni bir ders için `veri/` değiştirilip kod ön eki (`S5N`) ve başlıklar uyarlanarak kullanılabilir.

## Çalıştırma

Gereken: Python 3 ve Node.js.

```
python araclar/uretici-sos5/uret.py            # veri dosyası olan tüm alanları üretir
python araclar/uretici-sos5/uret.py 2          # yalnız Öğrenme Alanı 2
python araclar/uretici-sos5/uret.py --kontrol  # yazmaz; depodaki HTML ile aynı mı diye bakar (fark: çıkış kodu 1)
python araclar/uretici-sos5/uret.py --help     # kullanım; bilinmeyen argümanda yazmadan çıkış kodu 2
```

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `sablon-teshis.html` | Teşhis sayfası şablonu: motor + arayüz + öğretmen kodu |
| `veri/veriN.js` | Alan N: `UNITE`, `HALKALAR` (ağaç önkoşul), `MIN_SORU`, `GIRIS_SIRASI`, `SORULAR` (`Q(...)` yardımcısıyla) |
| `veri/baslikN.txt`, `veri/kontrolN.txt`, `veri/sekilN.js` | Başlık, HTML başındaki KONTROL listesi, şekiller (Sosyal 5'te boş) |
| `veri/kesifN_cfg.txt` | Konu anlatımı: başlık, giriş, 8 menü etiketi |
| `veri/kesifN_main.html`, `_js.js`, `_etk.js` | 8 halka metni, "kendini yokla" soruları, etkinlikler |
| `kesif-ortak.js`, `kesif-yokla.js`, `kesif-yardimci.js` | Konu kartlarının ilerleme/yoklama betiği (şıklar her açılışta karışır) ve `siniflandir`/`isaretle` etkinlik yardımcıları |
| `balance.js` | Doğru şıkları A/B/C/D arasında dengeler |
| `sinama.js` | Üretilen teşhis sayfasını Node'da sınar |
| `test/tarayici.mjs` | Teşhis sayfasının headless Chrome denetimi |
| `test/kartlar.mjs` | Konu kartlarının headless Chrome denetimi: `node araclar/uretici-sos5/test/kartlar.mjs <çıktı klasörü> [N ...]` |

Konu anlatımı (keşif) sayfaları **Kartlar** tasarımındadır: her konu bir kart, içinde Oku / Dene / Yokla. Görünüm ve davranış `sos5-ortak/` klasöründedir: `ortak.css` (renk aileleri `data-alan` ile), `ortak.js`, `kart.css`, `kart.js`, `cizim.js` ve alan başına `cizimN.js`.

## Sınama

```
node araclar/uretici-sos5/sinama.js sos5-unite2/ogr-teshis-sos5-unite2.html
node araclar/uretici-sos5/test/tarayici.mjs 2 <çıktı klasörü>
```

`sinama.js`: dört şık dolu mu, her yanlış şık için yanılgı notu var mı, her halkada en az 3 soru ve 3 zorluk var mı; 6561 öğretmen kodunun gidiş-dönüşü; yapay öğrenciler (her halkada hep yanlış yapan, hepsini bilen, hepsi yanlış, her yanılgı etiketi) 200 rastgele tohumla.

`test/tarayici.mjs`: Chrome yolu `CHROME` ortam değişkeniyle verilebilir. Teşhis akışı (15 soru + öğretmen kodu), konsol, yatay taşma, 44 px dokunma hedefi, 16 px yazı, kontrast ve azaltılmış hareket denetimi yapar, ekran görüntüsü alır.
