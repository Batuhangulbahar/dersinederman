# Sayı Adaları · 8. sınıf Matematik, 3B dersler

> Taslak. Matematik içeriği öğretmen kontrolünden geçmeden yayına alınmaz.

`index.html` dosyasını aç. İnternet gerekmez; dış kaynak, yazı tipi ya da izleme yoktur. Öğrenci adı istenmez, yıldızlar yalnız cihazda durur (`localStorage`, `dd-mat8-3d`).

- Harita → ada (`#t1`, `#t2`, `#t3`) → ders (`#t1h1` … `#t3h8`). Esc bir üst ekrana döner.
- Her ders 6–8 küçük adımdan oluşan tek karttır: önce örnek, sonra denenen tek ayar ve kural, satır satır çözülen bir soru, iki soru ve üç maddelik özet. İki soru da doğru olunca ders yıldız alır. Uzun yazılı anlatım `mat8-unite1..3` sayfalarındadır, son adımda bağlantısı vardır.
- Ders sahneleri giriş ekranının renklerindedir (`T.sade`): ağaç ve bulut yoktur. Uzun sahnelerde (`yan=true`) kart geniş ekranda sağda, diğerlerinde altta durur. Cihazda hareketler kapalıysa kartta "Hareketi aç" düğmesi çıkar.
- WebGL yoksa yazılı anlatım sayfalarının (`mat8-unite1..3`) bağlantıları gösterilir.

| Dosya | Ne yapar |
|---|---|
| `motor.js` | Kamera, etiketler, ekranlar, panel, sorular, kayıt |
| `gorunum.js` | Adalar, ağaçlar, tren, ders zemini |
| `parcalar.js` | Derslerin ortak parçaları: sayı cetveli, koordinat tahtası, üçgen, rakam küpleri |
| `ada1.js`, `ada2.js`, `ada3.js` | 8'er dersin 3B sahnesi: `kur` kurar, `ciz` durumu gösterir, `tik` hareket ettirir |
| `adimlar1.js`, `adimlar2.js`, `adimlar3.js` | 8'er dersin adımları ve ekrandaki yazıları (elle yazılır) |
| `veri.js` | Ders adları ve sorular. **Elle değiştirme:** `araclar/uretici-mat8/u1..u3.py` düzeltilir, `veri3d.py` yeniden çalıştırılır |
| `stil.css` | Panel ve etiketlerin görünümü |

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
