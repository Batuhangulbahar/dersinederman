# Sayı Adaları · 8. sınıf Matematik, 3B dersler

> Taslak. Matematik içeriği öğretmen kontrolünden geçmeden yayına alınmaz.

`index.html` dosyasını aç. İnternet gerekmez; dış kaynak, yazı tipi ya da izleme yoktur. Öğrenci adı istenmez, yıldızlar yalnız cihazda durur (`localStorage`, `dd-mat8-3d`).

- Harita → ada (`#t1`, `#t2`, `#t3`) → ders (`#t1h1` … `#t3h8`). Esc bir üst ekrana döner.
- Her derste elle değiştirilen bir 3B sahne, "Dikkat" kutusu, konu anlatımı ve iki soru vardır. İki soru da doğru olunca ders yıldız alır.
- WebGL yoksa yazılı anlatım sayfalarının (`mat8-unite1..3`) bağlantıları gösterilir.

| Dosya | Ne yapar |
|---|---|
| `motor.js` | Kamera, etiketler, ekranlar, panel, sorular, kayıt |
| `gorunum.js` | Adalar, ağaçlar, tren, ders zemini |
| `parcalar.js` | Derslerin ortak parçaları: sayı cetveli, koordinat tahtası, üçgen, rakam küpleri |
| `ada1.js`, `ada2.js`, `ada3.js` | 8'er dersin sahnesi, `ozet` ve `dikkat` metni |
| `veri.js` | Anlatım ve sorular. **Elle değiştirme:** `araclar/uretici-mat8/u1..u3.py` düzeltilir, `veri3d.py` yeniden çalıştırılır |
| `stil.css` | Panel ve etiketlerin görünümü |

3B çizim: `../vendor/three.min.js` (three 0.134.0, MIT).
