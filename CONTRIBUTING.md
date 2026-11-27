# Ekip çalışma kuralları

Beş kişi aynı dosyalar üzerinde çalışıyoruz. Birbirimizin işini bozmamak için üç kural:

1. **`main` dalına doğrudan yazılmaz.** Herkes kendi dalında çalışır.
2. **Her değişiklik Pull Request (PR) ile gelir.** Ekipten bir kişi bakıp onaylar, sonra `main`'e katılır.
3. **Bir PR bir iş yapar.** "Hem metni düzelttim hem yeni soru ekledim hem düğmeyi taşıdım" yerine üç ayrı PR.

## Dal adı

`kisi/kisa-aciklama` biçiminde: `ayse/kesif-ok-dugmesi`, `mehmet/teshis-soru-12`.

## Adım adım

1. Depoyu bilgisayarınıza alın (`git clone` ya da GitHub Desktop).
2. Yeni dal açın: `git checkout -b ayse/kesif-ok-dugmesi`
3. Değişikliği yapın, küçük ve açıklayıcı mesajlarla kaydedin (`commit`).
4. Dalı GitHub'a gönderin (`git push`) ve **Pull Request** açın. Şablonu doldurun.
5. Bir ekip arkadaşınız bakar; onaylarsa `main`'e katılır.

## Kafa karıştıran bir şey bulursanız

Düzeltmeden önce **Issues** bölümünde "Kafa karışıklığı" şablonuyla kaydedin. Her kayıt şu üç türden birine girer:

- **Sürtünme:** Çocuk "burada ne yapacağım?" diyor. Yazı iki kez okunuyor, düğme bulunamıyor ya da sıkılıyor.
- **Çelişen bilgi (tutarsızlık):** Uygulama bir yerde bir şey, başka yerde başka bir şey söylüyor. Ya da animasyon gerçek hayata uymuyor.
- **Bozuk şey (hata):** Düğme çalışmıyor, yazı ekrandan taşıyor, ekran donuyor ya da doğru cevap "yanlış" sayılıyor.

## Rol yapma testi

Test için [`testler/SENARYO-SABLONU.md`](testler/SENARYO-SABLONU.md) dosyasını kopyalayın. İlke: bir çocuk yanlış yapıyorsa, sebebi **bilmediği konu** olmalı; arayüz olmamalı. Test bittiğinde "uygulama doğru halkayı buldu mu?" sorusunun cevabı yazılı olsun.

## Gizlilik

Depoya gerçek öğrenci adı, numarası ya da kodu koymayın. Örnek veri uydurma olmalı.

## İçerik kuralları

- Dil sade olsun; 5. sınıf öğrencisi bir kez okuyunca anlasın.
- Aynı bilgi iki yerde farklı yazılmasın. Bir metni değiştirirseniz öbür sayfalardaki karşılığına da bakın.
- Yeni bir ünite aynı klasör düzeniyle eklenir (`fen5-unite1` örnek alınır).
