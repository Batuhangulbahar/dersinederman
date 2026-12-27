# Mat 8 sayfa üreticisi

`mat8-unite1…3/` altındaki üç dosyayı (README, konu anlatımı, teşhis) tema verilerinden üretir. Öğretmen düzeltmesi gelince **HTML'leri elle değiştirme; buradaki verileri düzelt, yeniden üret.** Aksi hâlde bir sonraki üretimde elle yapılan değişiklik silinir.

Gerekenler: Python 3 (yalnız standart kütüphane, `pip` yok). Test için ayrıca Node ≥ 22 ve Chrome (isteğe bağlı).

## Çalıştırma

Depo kökünden:

```
py -3 araclar/uretici-mat8/build.py            # 1., 2., 3. tema (hepsi)
py -3 araclar/uretici-mat8/build.py 2          # yalnız 2. tema
py -3 araclar/uretici-mat8/build.py 1 3 --out C:/gecici/cikti   # başka klasöre yaz (karşılaştırma için)
```

3B derslerin metin ve soruları da aynı verilerden gelir. `uN.py` değişince ayrıca şunu çalıştırın (`mat8/veri.js` yazılır):

```
py -3 araclar/uretici-mat8/veri3d.py
```

Her tema için `mat8-uniteN/README.md`, `mat8-uniteN/ogr-kesif-mat8-uniteN.html` ve `mat8-uniteN/ogr-teshis-mat8-uniteN.html` yazılır (UTF-8, LF). Teşhis sayfasındaki konu bağlantıları 3B derslere (`mat8/index.html#tNhM`) gider; yazılı anlatım sayfaları yerinde durur.

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `build.py` | Giriş noktası; temaları alıp dosyaları yazar |
| `common.py` | Ortak şablonlar: `kesif_page`, `teshis_page`, `readme`; matematik işaretleme `m()` ve teşhis betiği (uyarlamalı akış, öğretmen kodu `kodla` / `coz`) |
| `base.css` | Fen sayfalarındaki ortak CSS (README'deki değişkenler, koyu mod, 44 px hedef, reduced-motion) |
| `u1.py`, `u2.py`, `u3.py` | Tema verileri: halkalar, metinler, sorular, yanılgı notları, KONTROL işaretleri, etkileşim betiği (`ekjs`) |
| `veri3d.py` | `mat8/veri.js` dosyasını yazar (3B derslerin anlatım metni ve soruları) |
| `test/` | İsteğe bağlı tarayıcı testi (aşağıda) |

## Veri biçimi (`uN.py`)

`U` sözlüğü: `no`, `tema`, `kod`, `basla` (teşhisin başladığı halka, 0 tabanlı), `halkalar` (liste), `kaynak`, `kazanim`, `kontrol_teshis`, `ekjs`. Her halka: `id` (`h1`…), `kisa`, `ad`, `sinif`, `anlatim`, `ornek`, `cozum`, `yanilgi`, `yan_kisa` (README tablosu), `yokla` (keşifteki 2 soru), `sorular` (teşhisteki 3 soru), isteğe bağlı `dene` (etkileşim HTML'i) ve `kontrol` (`<!-- KONTROL -->` metinleri). Teşhis sorusu: `q`, `s` (4 şık), `d` (doğru şıkkın sırası), `n` (her şık için yanılgı notu; doğru şık için boş), `i` (ipucu), `a` (çözüm).

Metinlerde `m()` işaretlemesi çalışır: `^(−2)` üst simge, `_(1)` alt simge, `{a|b}` kesir, `√(…)` ya da `√12` kök. Kesir içinde `|` başka amaçla kullanılamaz (ör. `|AB|`); kesirde mutlak değer yazmak gerekiyorsa cümleyi başka kurun. Halka kimlikleri (`h1`…`h8`) keşif ve teşhis arasındaki sözleşmedir; değiştirmeyin.

## Öğretmen kodu

Üretilen teşhis sayfasında `kodla(durum)` ve `coz(kod)` iki ayrı fonksiyondur; bit düzeni ve kontrol hanesi `common.py` içindeki `TESHIS_JS` başlığında ve tema README'lerinde belgelidir. Kodu değiştirirseniz eski kodlar çözülemez.

## Test (isteğe bağlı)

```
node araclar/uretici-mat8/test/test_unit.mjs 1 C:/gecici/test-cikti
```

`1`, `2` ya da `3` tema numarasıdır; ikinci bağımsız değişken ekran görüntülerinin ve Chrome profilinin yazılacağı **boş bir klasördür**. Ortam değişkenleri: `CHROME` (Chrome yolu), `REPO_ROOT` (depo kökü), `SHOTS` (virgülle ayrılmış CSS seçicileri, ekran görüntüsü alınır). Test: konsol hatası, taşma, dokunma hedefi ve yazı boyutu denetimleri; "hepsini bilen" ve her halkada tek yanılgılı yapay öğrenci (kırık halkanın doğru bulunması); kodun çözülünce aynı durumu vermesi; serbest mod; `test/extraN.js` ile temaya özgü etkileşim çıktıları.
