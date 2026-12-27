# Fen Adaları · 8. sınıf Fen Bilimleri, 3B dersler

> Taslak. Bilimsel içerik öğretmen kontrolünden geçmeden yayına alınmaz.

`index.html` dosyasını aç. İnternet gerekmez; dış kaynak, yazı tipi ya da izleme yoktur. Öğrenci adı istenmez, yıldızlar yalnız cihazda durur (`localStorage`, `dd-fen8-3d`).

- Harita → ada (`#t1`, `#t2`, `#t3`) → ders (`#t1h1` … `#t3h8`). Ders numaraları `fen8-unite1..3` README'lerindeki halkalarla aynıdır.
- Ders düzeni `mat8` ile aynıdır: 6–8 küçük adımlı tek kart, giriş ekranının renkleri, hareketli 3B sahne, "Hareketi aç" düğmesi.
- 3B'si henüz yapılmamış ders, listede "yazılı anlatım" yazar ve `fen8-uniteN` sayfasındaki halkaya gider.

| Dosya | Ne yapar |
|---|---|
| `motor.js` | Kamera, etiketler, ekranlar, panel, sorular, kayıt (ortak) |
| `gorunum.js` | Adalar, ağaçlar, ders zemini (ortak) |
| `parcalar.js` | Derslerin ortak 3B parçaları (ortak) |
| `ada1..3.js` | O ünitenin ada süsü (`T.adaSus[i]`) ve ders sahneleri: `kur` kurar, `ciz` durumu gösterir, `tik` hareket ettirir |
| `adimlar1..3.js` | O ünitenin ders adımları ve ekrandaki yazıları |
| `veri.js` | Ders adları ve sorular. **Elle değiştirme:** `araclar/uretici-fen8/secim1..3.json` düzeltilir, `node araclar/uretici-fen8/veri3d.js` çalıştırılır |
| `stil.css` | Panel ve etiketlerin görünümü (ortak) |

3B çizim: `../vendor/three.min.js` (three 0.134.0, MIT).

## Adım alanları (`adimlar1..3.js`)

| Alan | Anlamı |
|---|---|
| `ad`, `metin` | Adımın başlığı ve tek cümlelik anlatımı |
| `ciz(x)` | Sahneyi kurar; döndürdüğü yazı işlem satırı olur |
| `ayar` + `kural` | −/+ ile değişen tek değer: `{ad, ilk, min, max, adim}` ya da `{ad, liste}`; `yaz` yazılışı, `dene` ilk yönergeyi değiştirir. Kural ilk denemeden sonra görünür |
| `dugme` + `kural` | İki durumlu tek düğme: `[önceki yazı, sonraki yazı]` |
| `satirlar` | Satır satır çözüm: `[yazı, sahneyi değiştiren işlev]` |
| `soru`, `yardim(doğru mu)`, `ipucu` | `veri.js` içindeki sorunun sırası, cevaptan sonra açılan sahne, yanlışta eklenen cümle |
| `gizli` | Sahne yerine soru küpü durur |
| `bak` | Bu adıma özel kamera |
| `son` + `ozet` | Son ekran: üç madde `[başlık, kısa, örnek]` |
