# -*- coding: utf-8 -*-
U = dict(no=2, tema='Cebirsel Düşünme ve Değişimler', kod='MAT.8.2.1–MAT.8.2.4', basla=3)
H = []

# ---------------------------------------------------------------- h1
H.append(dict(id='h1', kisa='Cebirsel ifade', ad='Cebirsel ifadeler ve değer bulma', sinif='6–7',
 anlatim='''<p>Bilmediğimiz ya da değişebilen bir sayıyı <strong>harfle</strong> gösteririz: x, a, n… Harf ve sayılarla yazılan ifadelere <strong>cebirsel ifade</strong> denir. 3x + 2 bir cebirsel ifadedir.</p>
<p>3x demek 3 × x demektir (çarpma işareti yazılmaz). Harfin yerine bir sayı koyunca ifadenin <strong>değeri</strong> bulunur. x = 4 için 3x + 2 = 3 · 4 + 2 = 14.</p>
<p>Aynı harfli terimler toplanır: 2x + 3x = 5x. Ama 2x + 3 daha fazla sadeleşmez, çünkü 3 sayısı x ile aynı türden değildir.</p>''',
 ornek='Bir kalem x TL ise 3 kalem 3x TL eder. Üstüne 2 TL poşet ücreti eklersek ödenecek tutar 3x + 2 olur. Kalem 4 TL ise 3 · 4 + 2 = 14 TL.',
 cozum='<p><strong>Soru:</strong> a = −3 iken 2a − 5 ifadesinin değeri kaçtır?</p><p>a yerine −3 yazalım: 2 · (−3) − 5 = −6 − 5 = −11. <strong>Cevap: −11.</strong></p>',
 yanilgi='"2x + 3 = 5x" (toplayıp birleştirmek). Hayır; 2x ile 3 aynı türden terim değildir, toplanıp tek terim olmaz. Bir de "3x, otuz üç gibi yan yana iki sayıdır" değildir; 3x, 3 ile x\'in çarpımıdır.',
 yokla=[
  dict(q='x = 5 için 4x − 3 ifadesinin değeri kaçtır?', s=['17', '23', '2'], d=0, i='x yerine 5 yaz: 4 · 5 − 3.', a='4 · 5 − 3 = 20 − 3 = 17.'),
  dict(q='Hangisi 2x + 5x ifadesinin sadeleşmiş hâlidir?', s=['7x', '10x', '7x²'], d=0, i='Aynı harfli terimlerin katsayıları toplanır.', a='2x + 5x = 7x.')],
 sorular=[
  dict(q='x = −2 iken 3x + 5 ifadesinin değeri kaçtır?', s=['−1', '11', '1', '−11'], d=0,
       n=['', '−2 yerine 2 yazmış (negatif işareti atlamış): 3 · 2 + 5.', 'İşlemi doğru yapıp sonucun işaretini ters yazmış.', 'Toplamayı çıkarma yapmış: 3 · (−2) − 5.'],
       i='x yerine (−2) koy; 3 · (−2) önce hesaplanır.', a='3 · (−2) + 5 = −6 + 5 = −1.'),
  dict(q='2x + 3x ifadesinin sadeleşmiş hâli hangisidir?', s=['5x', '5x²', '6x', '5'], d=0,
       n=['', 'Toplamayı çarpma sanmış (x · x = x²).', 'Katsayıları çarpmış (2 · 3 = 6).', 'x harfini yazmayı unutmuş.'],
       i='2 tane x ile 3 tane x toplam kaç tane x eder?', a='2x + 3x = (2 + 3)x = 5x.'),
  dict(q='Bir kalem a TL\'dir. Bir defter, kalemin fiyatının 3 katından 2 TL fazladır. Bir defterin fiyatı a cinsinden hangisidir?', s=['3a + 2', '3(a + 2)', 'a + 3 + 2', '5a'], d=0,
       n=['', '"3 katından 2 fazla" ifadesini "(a + 2)\'nin 3 katı" diye okumuş.', 'Çarpma yerine toplama yapmış.', '3 ile 2\'yi toplayıp a ile çarpmış.'],
       i='Önce kalemin 3 katını yaz, sonra 2 ekle.', a='Kalemin 3 katı 3a; 2 TL fazlası 3a + 2.')]))

# ---------------------------------------------------------------- h2
H.append(dict(id='h2', kisa='Koordinat sistemi', ad='Sıralı ikili ve dik koordinat sistemi', sinif='6',
 anlatim='''<p>Birbirini dik kesen iki sayı doğrusu bir <strong>dik koordinat sistemi</strong> oluşturur. Yatay olana <strong>x ekseni</strong>, dikey olana <strong>y ekseni</strong> denir. Kesiştikleri nokta <strong>orijin</strong> O(0, 0)\'dır.</p>
<p>Bir noktanın yerini <strong>sıralı ikiliyle</strong> (x, y) yazarız. <strong>Önce yatay</strong> (x), <strong>sonra dikey</strong> (y) gidilir. A(3, −2) noktası orijinden 3 birim sağa, 2 birim aşağıdadır. Sıra önemlidir: (3, 5) ile (5, 3) farklı noktalardır.</p>
<p>Eksenler düzlemi 4 bölgeye ayırır: I. bölge (+, +), II. bölge (−, +), III. bölge (−, −), IV. bölge (+, −). Eksenler üzerindeki noktalar hiçbir bölgede sayılmaz.</p>''',
 dene='''  <div class="dene" id="deneNokta">
    <h3>Dokun ve dene: Noktayı yerleştir</h3>
    <svg class="cizim" id="noktaSvg" viewBox="0 0 400 400" role="img" aria-label="Dik koordinat sistemi. Seçtiğin sıralı ikiliye karşılık gelen nokta işaretlenir. Sonuç aşağıda yazıyla da verilir."></svg>
    <div class="kayd"><label for="npX">x: <b id="npXv">3</b></label><input type="range" id="npX" min="-6" max="6" step="1" value="3"></div>
    <div class="kayd"><label for="npY">y: <b id="npYv">-2</b></label><input type="range" id="npY" min="-6" max="6" step="1" value="-2"></div>
    <p id="npOz" aria-live="polite"></p>
  </div>''',
 ornek='B(−4, 5) noktası orijinden 4 birim sola, 5 birim yukarıdadır. x negatif, y pozitif olduğundan II. bölgededir.',
 cozum='<p><strong>Soru:</strong> C(0, −3) noktası nerededir?</p><p>x = 0 olduğundan sağa-sola gidilmez; 3 birim aşağı inilir. Nokta y ekseni üzerindedir, hiçbir bölgede değildir. <strong>Cevap: y ekseni üzerinde.</strong></p>',
 yanilgi='"(3, 5) ile (5, 3) aynı noktadır." Hayır; önce x (yatay), sonra y (dikey) yazılır. (3, 5) noktası 3 sağda 5 yukarıda; (5, 3) 5 sağda 3 yukarıdadır. Bir de "x ekseni üzerindeki bir nokta I. bölgededir" yanlıştır; eksenler üzerindeki noktalar bölgelerin dışındadır.',
 yokla=[
  dict(q='D(−2, −5) noktası hangi bölgededir?', s=['II. bölge', 'III. bölge', 'IV. bölge'], d=1, i='İki koordinat da negatif.', a='x < 0 ve y < 0 olduğundan III. bölge.'),
  dict(q='A(4, 0) noktası nerededir?', s=['x ekseni üzerinde', 'y ekseni üzerinde', 'I. bölgede'], d=0, i='y = 0 ise dikey olarak hiç gidilmez.', a='y = 0 olduğundan nokta x ekseni üzerindedir.')],
 sorular=[
  dict(q='A(−3, 4) noktası hangi bölgededir?', s=['II. bölge', 'I. bölge', 'III. bölge', 'IV. bölge'], d=0,
       n=['', 'x\'in negatif olduğunu görmemiş.', 'y\'yi de negatif sanmış.', 'Koordinatların sırasını karıştırıp (4, −3) gibi düşünmüş.'],
       i='x negatif ise sola, y pozitif ise yukarı gidilir.', a='x < 0 ve y > 0 → II. bölge.'),
  dict(q='(5, 0) noktası için hangisi doğrudur?', s=['x ekseni üzerindedir.', 'y ekseni üzerindedir.', 'I. bölgededir.', 'Orijindir.'], d=0,
       n=['', 'x ve y\'nin sırasını ters okumuş: (0, 5) gibi.', 'Eksen üzerindeki noktaların bölgelere ait olmadığını bilmiyor.', 'Orijin yalnız (0, 0) noktasıdır.'],
       i='y koordinatı 0 ise noktanın dikey olarak yeri değişmez.', a='y = 0 olduğundan nokta x ekseni üzerindedir.'),
  dict(q='Orijinden başlayarak önce 4 birim sola, sonra 3 birim yukarı giden noktanın koordinatları hangisidir?', s=['(−4, 3)', '(3, −4)', '(4, 3)', '(−3, 4)'], d=0,
       n=['', 'Sıralı ikilide yatay ve dikeyin yerini değiştirmiş.', 'Sola gitmeyi pozitif saymış.', 'Hem sırayı hem de sayıları karıştırmış.'],
       i='Sıra: önce yatay (x), sonra dikey (y). Sola gitmek negatiftir.', a='Sola 4 → x = −4, yukarı 3 → y = 3. Nokta (−4, 3).')]))

# ---------------------------------------------------------------- h3
H.append(dict(id='h3', kisa='Doğrusal ilişki', ad='Doğrusal ilişki ve sabit değişim hızı', sinif='7',
 anlatim='''<p>Bir niceliğin her seferinde <strong>aynı miktar</strong> artması ya da azalması sonucu diğer nicelik de her seferinde aynı miktar değişiyorsa aralarındaki ilişki <strong>doğrusaldır</strong>. Bu sabit miktara <strong>değişim hızı</strong> denir.</p>
<p>Tabloda bakılır: x 1\'er artarken y hep aynı sayıda artıyorsa (ya da hep aynı sayıda azalıyorsa) ilişki doğrusaldır.</p>
<table style="border-collapse:collapse;margin:.5rem 0"><tr><th style="border:1px solid var(--cizgi);padding:.3rem .8rem">x</th><td style="border:1px solid var(--cizgi);padding:.3rem .8rem">1</td><td style="border:1px solid var(--cizgi);padding:.3rem .8rem">2</td><td style="border:1px solid var(--cizgi);padding:.3rem .8rem">3</td><td style="border:1px solid var(--cizgi);padding:.3rem .8rem">4</td></tr><tr><th style="border:1px solid var(--cizgi);padding:.3rem .8rem">y</th><td style="border:1px solid var(--cizgi);padding:.3rem .8rem">5</td><td style="border:1px solid var(--cizgi);padding:.3rem .8rem">8</td><td style="border:1px solid var(--cizgi);padding:.3rem .8rem">11</td><td style="border:1px solid var(--cizgi);padding:.3rem .8rem">14</td></tr></table>
<p>Her adımda y, 3 artıyor: değişim hızı 3\'tür.</p>''',
 ornek='Taksi açılışta 5 TL yazar, her km için 3 TL ekler. 0, 1, 2, 3 km için ücret 5, 8, 11, 14 TL olur. Hep 3 TL artıyor, ilişki doğrusaldır.',
 cozum='<p><strong>Soru:</strong> x = 0, 1, 2, 3 için y = 4, 7, 10, 13 ise ilişki doğrusal mıdır? x = 5 iken y kaçtır?</p><p>Artışlar 3, 3, 3: doğrusal. x = 3\'te y = 13; her adımda 3 artar. x = 4 → 16, x = 5 → 19. <strong>Cevap: Doğrusal; y = 19.</strong></p>',
 yanilgi='"y değerleri sürekli artıyorsa ilişki doğrusaldır." Hayır; artış <em>sabit</em> olmalı. y = 2, 4, 8, 16 artıyor ama artışlar 2, 4, 8 diye büyüyor; ilişki doğrusal değildir.',
 yokla=[
  dict(q='Tabloda x: 1, 2, 3 için y: 7, 10, 13. Değişim hızı kaçtır?', s=['3', '7', '13'], d=0, i='y bir adımda ne kadar artıyor?', a='10 − 7 = 3 ve 13 − 10 = 3. Değişim hızı 3.'),
  dict(q='Hangisinde y değerleri doğrusal ilişki oluşturur (x = 1, 2, 3, 4)?', s=['2, 4, 8, 16', '3, 6, 9, 12', '1, 4, 9, 16'], d=1, i='Artışlar hep aynı mı?', a='3, 6, 9, 12 → her adımda +3.')],
 sorular=[
  dict(q='x = 1, 2, 3, 4 değerleri için y = 3, 7, 11, 15 ise değişim hızı kaçtır?', s=['4', '3', '7', '11'], d=0,
       n=['', 'İlk y değerini değişim hızı sanmış.', 'İkinci değeri okumuş.', 'Üçüncü değeri okumuş.'],
       i='Ardışık y değerleri arasındaki farka bak.', a='7 − 3 = 4, 11 − 7 = 4, 15 − 11 = 4. Hız 4.'),
  dict(q='x = 1, 2, 3, 4 iken aşağıdaki y değerlerinden hangisi doğrusal ilişkiyi gösterir?', s=['2, 4, 8, 16', '1, 4, 9, 16', '5, 9, 13, 17', '3, 5, 8, 12'], d=2,
       n=['Değerler katlanıyor; artışlar (2, 4, 8) sabit değil.', 'Karelerin artışları 3, 5, 7 diye büyür; sabit değil.', '', 'Artışlar 2, 3, 4; sabit değil.'],
       i='Ardışık değerlerin farkı hep aynı olmalı.', a='5, 9, 13, 17 → artışlar 4, 4, 4. Doğrusal.'),
  dict(q='Doğrusal bir ilişkide x = 0 iken y = 4 ve x her 1 arttığında y, 3 artıyor. x = 6 iken y kaçtır?', s=['22', '18', '21', '25'], d=0,
       n=['', 'Başlangıç değeri olan 4\'ü eklemeyi unutmuş (3 · 6).', '3 · 7 hesaplamış.', '4 + 3 · 7 hesaplamış.'],
       i='Başlangıç değerinden 6 adım ilerle.', a='y = 4 + 6 · 3 = 22.')]))

# ---------------------------------------------------------------- h4
H.append(dict(id='h4', kisa='Doğrusal fonksiyon', ad='Doğrusal fonksiyon: f(x) = mx + n', sinif='8',
 anlatim='''<p>Doğrusal ilişkiyi bir <strong>kuralla</strong> yazabiliriz: <strong>f(x) = mx + n</strong>. Burada x girdidir (bağımsız değişken), f(x) çıktıdır (bağımlı değişken; y de diyebiliriz).</p>
<ul>
<li><strong>m</strong>: x bir arttığında f(x)\'in değişimi (değişim hızı).</li>
<li><strong>n</strong>: x = 0 iken f(x)\'in değeri (başlangıç değeri).</li>
</ul>
<p>f(x) = 2x + 3 ise f(4) = 2 · 4 + 3 = 11. "f(4)", "x yerine 4 koy" demektir; f ile 4\'ün çarpımı değildir.</p>''',
 ornek='Taksi: açılış 5 TL, km başına 3 TL. x km için ücret f(x) = 3x + 5. f(4) = 3 · 4 + 5 = 17 TL.',
 cozum='<p><strong>Soru:</strong> f(x) = −2x + 1 için f(3) kaçtır ve f(x) = 7 ise x kaçtır?</p><p>f(3) = −2 · 3 + 1 = −5. −2x + 1 = 7 ise −2x = 6, x = −3. <strong>Cevap: f(3) = −5 ve x = −3.</strong></p>',
 yanilgi='"f(4), f ile 4\'ün çarpımıdır." Hayır; f(4), kuralda x yerine 4 yazılarak bulunur. Bir de "f(x) = 2x + 3 ise f(4) = 24 + 3" yanlıştır; 2x, 2 çarpı x demektir: 2 · 4 = 8, f(4) = 8 + 3 = 11.',
 yokla=[
  dict(q='f(x) = 2x + 3 ise f(4) kaçtır?', s=['11', '24', '9'], d=0, i='x yerine 4 yaz: 2 · 4 + 3.', a='2 · 4 + 3 = 11.'),
  dict(q='f(x) = x − 6 için f(x) = 0 ise x kaçtır?', s=['−6', '6', '0'], d=1, i='x − 6 = 0 denklemini çöz.', a='x = 6.')],
 sorular=[
  dict(q='f(x) = 3x − 4 ise f(−2) kaçtır?', s=['−10', '2', '10', '−2'], d=0,
       n=['', '3 · (−2) = −6 yerine 6 almış: 6 − 4.', '3 · 2 = 6 almış ve 4\'ü toplamış: 6 + 4.', 'x değerini sonuç sanmış.'],
       i='x yerine (−2) koy ve işaretlere dikkat et.', a='3 · (−2) − 4 = −6 − 4 = −10.'),
  dict(q='Bir depoda başlangıçta 20 L su vardır. Her dakika depoya 5 L su ekleniyor. t dakika sonra depodaki su miktarını veren f(t) kuralı hangisidir?', s=['f(t) = 5t + 20', 'f(t) = 20t + 5', 'f(t) = 25t', 'f(t) = 20t'], d=0,
       n=['', 'Değişim hızı ile başlangıç değerini karıştırmış.', 'Başlangıç ile hızı toplayıp t ile çarpmış.', 'Hızı kullanıp başlangıç değerini yazmış.'],
       i='Hız t ile çarpılır; başlangıç değeri tek başına eklenir.', a='Her dakika 5 L: 5t. Başlangıç 20 L: + 20. f(t) = 5t + 20.'),
  dict(q='Doğrusal bir f fonksiyonu için f(0) = 3 ve f(1) = 5 ise f(x) kuralı hangisidir?', s=['f(x) = 2x + 3', 'f(x) = 3x + 2', 'f(x) = 5x + 3', 'f(x) = x + 5'], d=0,
       n=['', 'n ile m\'yi birbirine karıştırmış.', 'f(1) değerini m sanmış.', 'f(1) = 5 değerinden "x + 5" yazmış, f(0) = 3\'ü kullanmamış.'],
       i='f(0), n\'yi verir. f(1) − f(0), m\'yi verir.', a='n = f(0) = 3. m = f(1) − f(0) = 5 − 3 = 2. f(x) = 2x + 3.')]))

# ---------------------------------------------------------------- h5
H.append(dict(id='h5', kisa='Grafik ve eğim', ad='Doğrusal fonksiyonun grafiği: eğim ve başlangıç değeri', sinif='8',
 anlatim='''<p>f(x) = mx + n kuralındaki (x, f(x)) noktaları koordinat sisteminde işaretlenirse bir <strong>doğru</strong> çıkar. Bu doğru <strong>doğrusal fonksiyonun grafiğidir</strong>.</p>
<ul>
<li><strong>n</strong>: Doğrunun y eksenini kestiği nokta (0, n).</li>
<li><strong>m (eğim)</strong>: x bir birim sağa gidince doğrunun ne kadar yukarı (m &gt; 0) ya da aşağı (m &lt; 0) gittiği. m = 0 ise doğru yataydır.</li>
</ul>
<p>İki noktası (x₁, y₁) ve (x₂, y₂) bilinen doğrunun eğimi: <strong>m = {y₂ − y₁|x₂ − x₁}</strong>.</p>''',
 dene='''  <div class="dene" id="deneGrafik">
    <h3>Dokun ve dene: m ve n grafiği nasıl değiştirir?</h3>
    <svg class="cizim" id="grSvg" viewBox="0 0 400 400" role="img" aria-label="Dik koordinat sisteminde y = mx + n doğrusu. m ve n kaydırıcılarıyla doğru değişir. Sonuç aşağıda yazıyla da verilir."></svg>
    <div class="kayd"><label for="grM">m (eğim): <b id="grMv">1</b></label><input type="range" id="grM" min="-4" max="4" step="0.5" value="1"></div>
    <div class="kayd"><label for="grN">n (başlangıç): <b id="grNv">2</b></label><input type="range" id="grN" min="-5" max="5" step="1" value="2"></div>
    <p id="grOz" aria-live="polite"></p>
  </div>''',
 ornek='f(x) = 2x − 1 grafiği y eksenini (0, −1) noktasında keser. x = 1 için f(1) = 1, nokta (1, 1). Doğru sağa 1 gidince 2 yukarı çıkar; eğim 2\'dir.',
 cozum='<p><strong>Soru:</strong> (1, 2) ve (3, 8) noktalarından geçen doğrunun kuralını bulun.</p><p>Eğim m = {8 − 2|3 − 1} = {6|2} = 3. Kural f(x) = 3x + n. (1, 2) noktasını yazalım: 2 = 3 · 1 + n, n = −1. <strong>Cevap: f(x) = 3x − 1.</strong></p>',
 yanilgi='"y = 3x + 2 doğrusunun eğimi 2\'dir." Hayır; eğim x\'in katsayısıdır, yani 3. 2 ise y eksenini kestiği yerdir. Bir de eğimi hesaplarken pay ile paydayı ters yazmak yanlıştır: yükseliş (y farkı) üstte, yatay fark (x farkı) altta olmalı.',
 kontrol=['Eğimin "x bir arttığında değişim" ve "iki noktadan hesap" yöntemleri; MEB metni eğim kavramını hangi aşamada tanıtıyor (MAT.8.2.2 açıklamaları "eğim"i anıyor) öğretmenle eşleştirilmeli.'],
 yokla=[
  dict(q='f(x) = 4x − 3 grafiği y eksenini hangi noktada keser?', s=['(0, −3)', '(0, 4)', '(−3, 0)'], d=0, i='x = 0 koy.', a='f(0) = −3, nokta (0, −3).'),
  dict(q='f(x) = −x + 2 grafiği soldan sağa doğru nasıl gider?', s=['Yukarı', 'Aşağı', 'Yatay'], d=1, i='Eğim pozitif mi negatif mi?', a='m = −1 < 0 olduğundan doğru aşağı iner.')],
 sorular=[
  dict(q='f(x) = −2x + 5 fonksiyonunun grafiği y eksenini hangi noktada keser?', s=['(0, 5)', '(5, 0)', '(0, −2)', '(−2, 0)'], d=0,
       n=['', 'Koordinatların sırasını karıştırmış.', 'Eğimi (katsayıyı) kesim noktası sanmış.', 'Eğimi x koordinatı olarak yazmış.'],
       i='y ekseni üzerinde x = 0 olur. f(0) kaç?', a='f(0) = −2 · 0 + 5 = 5. Nokta (0, 5).'),
  dict(q='A(−1, 3) ve B(2, −3) noktalarından geçen doğrunun eğimi kaçtır?', s=['−2', '2', '−{1|2}', '{1|2}'], d=0,
       n=['', 'Yükselişin işaretini kaçırmış (−3 − 3 yerine 3 + 3).', 'Pay ile paydayı ters yazmış ({3|−6}).', 'Hem ters yazmış hem işareti atlamış.'],
       i='m = (y farkı) ÷ (x farkı).', a='m = {−3 − 3|2 − (−1)} = {−6|3} = −2.'),
  dict(q='Aşağıdaki fonksiyonlardan hangisinin grafiği soldan sağa doğru aşağı iner?', s=['f(x) = −3x + 1', 'f(x) = 3x − 1', 'f(x) = x + 5', 'f(x) = 5'], d=0,
       n=['', 'Pozitif eğimli doğru yukarı çıkar.', 'Eğim 1 olan doğru yukarı çıkar.', 'Eğim 0 olan doğru yataydır, aşağı inmez.'],
       i='Eğimin işaretine bak.', a='Eğimi negatif olan doğru aşağı iner: m = −3.')]))

# ---------------------------------------------------------------- h6
H.append(dict(id='h6', kisa='Temsiller', ad='Temsiller arası geçiş ve gerçek yaşam problemleri', sinif='8',
 anlatim='''<p>Aynı doğrusal durumu üç şekilde gösterebiliriz:</p>
<ul>
<li><strong>Cebirsel</strong> (kural): f(x) = 10x + 30</li>
<li><strong>Tablo</strong>: bazı x değerleri için f(x) değerleri</li>
<li><strong>Grafik</strong>: koordinat sisteminde doğru</li>
</ul>
<p>Problemde önce <em>başlangıç değerini</em> ve <em>değişim hızını</em> bul; sonra kuralı yaz. Tablodan kural bulmak için x = 0 değerine (n) ve ardışık farka (m) bak.</p>
<p>Hangi temsilin seçileceği duruma bağlıdır: <strong>kural</strong> her x için kesin sonuç verir, <strong>tablo</strong> birkaç değeri hemen gösterir, <strong>grafik</strong> genel gidişi bir bakışta görmeyi sağlar.</p>''',
 ornek='Bisiklet kiralama: sabit 20 TL, saati 15 TL. Kural f(x) = 15x + 20. Tablo: 0 saat 20 TL, 1 saat 35 TL, 2 saat 50 TL. Grafik (0, 20) noktasından başlayan yükselen bir doğrudur.',
 cozum='<p><strong>Soru:</strong> Bisiklet kiralamada 3 saatin ücreti kaç TL\'dir? Ücret 110 TL ise kaç saat kiralanmıştır?</p><p>f(3) = 15 · 3 + 20 = 65 TL. 15x + 20 = 110 ise 15x = 90, x = 6. <strong>Cevap: 65 TL; 6 saat.</strong></p>',
 yanilgi='"Tablo her zaman en iyi temsildir, hepsinde onu kullanmalıyım." Hayır; çok sayıda x için ya da büyük bir x için kural, genel gidişi görmek için grafik daha kullanışlıdır. Bir de "grafikten okunan değer her zaman tam kesindir" yanlıştır; grafikten çoğu zaman yaklaşık okunur.',
 kontrol=['"Hangi temsil daha ekonomik/kullanışlı" (MAT.8.2.2 d–e) bir yargı sorusudur; öğretmen kontrolünde farklı doğru yanıtlar olabilir. Teşhisteki ilgili soruyu nesnel bir ölçüte (tam değer bulma) bağladım.'],
 yokla=[
  dict(q='x: 0, 1, 2 için f(x): 2, 5, 8 ise kural hangisidir?', s=['f(x) = 3x + 2', 'f(x) = 2x + 3', 'f(x) = x + 2'], d=0, i='n = f(0), m = artış.', a='n = 2 ve artış 3: f(x) = 3x + 2.'),
  dict(q='Sabit 10 TL + saati 4 TL olan bir ücret için 5 saatin ücreti kaç TL\'dir?', s=['30', '20', '50'], d=0, i='f(x) = 4x + 10.', a='4 · 5 + 10 = 30.')],
 sorular=[
  dict(q='Tabloda x = 0, 1, 2, 3 için f(x) = 2, 5, 8, 11 ise kural hangisidir?', s=['f(x) = 3x + 2', 'f(x) = 2x + 3', 'f(x) = x + 3', 'f(x) = 5x − 3'], d=0,
       n=['', 'Başlangıç ile hızı birbirine karıştırmış.', 'x = 0 için f(0) = 3 çıkar; tabloyla uyuşmaz.', 'x = 0 için f(0) = −3 çıkar; tabloyla uyuşmaz.'],
       i='x = 0 iken değer n\'dir; her adımdaki artış m\'dir.', a='n = 2, artış 3: f(x) = 3x + 2. Kontrol: f(3) = 11 ✓.'),
  dict(q='Bir plajda şezlong kirası sabit 30 TL ve saati 10 TL\'dir. 5 saat için ücret kaç TL olur?', s=['80', '150', '35', '50'], d=0,
       n=['', '30 ile 5\'i çarpmış (sabit ücreti saat sayısıyla çarpmış).', '30 ile 5\'i toplamış.', 'Sabit 30 TL\'yi unutmuş.'],
       i='Kural: 10 · (saat) + 30.', a='f(5) = 10 · 5 + 30 = 80 TL.'),
  dict(q='f(x) = 10x + 30 kuralıyla verilen kira ücretinde x = 50 saat için ücreti kesin olarak bulmak istiyorsun. Aşağıdakilerden hangisi en doğrudan yoldur?', s=['Kuralda x yerine 50 yazmak', 'Tablonun 50. satırına kadar yazmak', 'Grafiğe bakıp tahmin etmek', 'Ücret hesaplanamaz'], d=0,
       n=['', 'Bu yol da sonuca götürür ama çok uzundur; kural çok daha doğrudan.', 'Grafikten okuma yaklaşık sonuç verir, "kesin" değildir.', 'Kural verildiği için hesaplanabilir.'],
       i='Kural her x için sonucu hemen verir.', a='f(50) = 10 · 50 + 30 = 530 TL. Kuralda x yerine yazmak en doğrudan yoldur.')]))

# ---------------------------------------------------------------- h7
H.append(dict(id='h7', kisa='İki doğru', ad='İki doğrunun birbirine göre durumu', sinif='8',
 anlatim='''<p>f(x) = m₁x + n₁ ve g(x) = m₂x + n₂ doğrularının durumu eğimlerine ve başlangıç değerlerine bakılarak anlaşılır:</p>
<ul>
<li><strong>Paralel:</strong> m₁ = m₂ ve n₁ ≠ n₂. Hiç kesişmezler.</li>
<li><strong>Çakışık:</strong> m₁ = m₂ ve n₁ = n₂. Aynı doğrudur.</li>
<li><strong>Kesişen:</strong> m₁ ≠ m₂. Tek noktada kesişirler.</li>
<li><strong>Dik:</strong> m₁ · m₂ = −1. Kesişirler ve aralarındaki açı 90°\'dir.</li>
</ul>''',
 dene='''  <div class="dene" id="deneIki">
    <h3>Dokun ve dene: İki doğru nasıl durur?</h3>
    <svg class="cizim" id="ikSvg" viewBox="0 0 400 400" role="img" aria-label="Aynı koordinat sisteminde iki doğru. Kaydırıcılarla eğim ve başlangıç değerleri değişir. Sonuç aşağıda yazıyla da verilir."></svg>
    <div class="kayd"><label for="ikM1">Mavi doğru m: <b id="ikM1v">2</b></label><input type="range" id="ikM1" min="-4" max="4" step="0.5" value="2"></div>
    <div class="kayd"><label for="ikN1">Mavi doğru n: <b id="ikN1v">1</b></label><input type="range" id="ikN1" min="-5" max="5" step="1" value="1"></div>
    <div class="kayd"><label for="ikM2">Kırmızı doğru m: <b id="ikM2v">-0,5</b></label><input type="range" id="ikM2" min="-4" max="4" step="0.5" value="-0.5"></div>
    <div class="kayd"><label for="ikN2">Kırmızı doğru n: <b id="ikN2v">-2</b></label><input type="range" id="ikN2" min="-5" max="5" step="1" value="-2"></div>
    <div class="satir" role="group" aria-label="Hazır durumlar">
      <button type="button" class="btn" id="ikPar">Paralel yap</button>
      <button type="button" class="btn" id="ikDik">Dik yap</button>
      <button type="button" class="btn" id="ikCak">Çakıştır</button>
    </div>
    <p id="ikOz" aria-live="polite"></p>
  </div>''',
 ornek='y = 2x + 1 ile y = 2x − 3 paraleldir (eğimler eşit, n\'ler farklı). y = 2x + 1 ile y = −{1|2}x + 4 diktir, çünkü 2 · (−{1|2}) = −1.',
 cozum='<p><strong>Soru:</strong> y = 3x + 1 doğrusuna dik olan y = mx + 5 doğrusunda m kaçtır?</p><p>Dik olması için 3 · m = −1, m = −{1|3}. <strong>Cevap: m = −{1|3}.</strong></p>',
 yanilgi='"Paralel doğruların n\'leri de aynıdır" yanlıştır; n\'ler aynıysa doğrular çakışır. Bir de "dik doğruların eğimleri zıt işaretlidir (m₂ = −m₁)" yanlıştır: 2 ile −2 dik değildir; çarpımları −4. Dik için çarpım −1 olmalı: 2 ile −{1|2}.',
 kontrol=['Dik doğruların eğimlerinin çarpımının −1 olması (MAT.8.2.3 açıklamasında geçtiği rapor edildi); paralel/çakışık/kesişen adlandırmaları kitaptaki terimlerle eşleştirilmeli.'],
 yokla=[
  dict(q='y = 4x − 1 doğrusuna paralel olan hangisidir?', s=['y = 4x + 7', 'y = −4x − 1', 'y = {1|4}x − 1'], d=0, i='Paralel doğruların eğimi eşittir.', a='Eğimi 4 olan ve n\'si farklı olan: y = 4x + 7.'),
  dict(q='Eğimi 5 olan doğruya dik olan doğrunun eğimi kaçtır?', s=['−5', '−{1|5}', '{1|5}'], d=1, i='Çarpım −1 olmalı.', a='5 · m = −1 → m = −{1|5}.')],
 sorular=[
  dict(q='y = 2x + 1 doğrusuna paralel olan doğru hangisidir?', s=['y = 2x − 5', 'y = −2x + 1', 'y = x + 1', 'y = {1|2}x + 1'], d=0,
       n=['', 'n\'leri aynı alıp eğimi ters yapmış; bu doğru kesişir, paralel değildir.', 'n\'yi aynı almış; eğimler farklı olduğu için kesişirler.', 'Eğimi ters çevirmiş; ne paralel ne dik olur.'],
       i='Paralel doğruların eğimi eşittir.', a='Eğimi 2 olan, n\'si farklı doğru: y = 2x − 5.'),
  dict(q='y = 3x − 2 doğrusuna dik olan bir doğrunun eğimi kaçtır?', s=['−{1|3}', '−3', '{1|3}', '3'], d=0,
       n=['', 'Yalnızca işareti değiştirmiş (3 · (−3) = −9 ≠ −1).', 'Yalnızca tersini almış, işareti unutmuş ({1|3} · 3 = 1 ≠ −1).', 'Aynı eğimi vermiş; bu doğru paraleldir.'],
       i='m₁ · m₂ = −1.', a='3 · m = −1 → m = −{1|3}.'),
  dict(q='y = −x + 4 ve y = x + 2 doğruları için hangisi doğrudur?', s=['Dik kesişirler.', 'Paraleldirler.', 'Çakışıktırlar.', 'Kesişirler ama dik değillerdir.'], d=0,
       n=['', 'Eğimlerin mutlak değeri aynı olunca paralel sanmış; oysa eğimler −1 ve 1\'dir, eşit değil.', 'Aynı doğru olmadığı hemen görülür.', 'Eğimlerin çarpımına bakmamış: (−1) · 1 = −1, yani dikler.'],
       i='Eğimlerin çarpımını hesapla.', a='m₁ = −1, m₂ = 1. Çarpım −1 olduğundan doğrular diktir.')]))

# ---------------------------------------------------------------- h8
H.append(dict(id='h8', kisa='Algoritma', ad='Doğrusal fonksiyon problemleri ve algoritma', sinif='8',
 anlatim='''<p><strong>Algoritma</strong>, bir problemi çözmek için izlenen <strong>sıralı ve açık adımlardır</strong>. Doğrusal fonksiyon problemlerinde çözüm adımlarını (girdi → işlem → çıktı) düzenli yazmak hataları azaltır.</p>
<p>Algoritma sözel adımlarla ya da <strong>akış şemasıyla</strong> gösterilebilir. Akış şemasında "Başla/Bitir", "Girdi/Çıktı", "İşlem" ve "Karar" kutuları kullanılır.</p>
<p>Örnek algoritma: <br>1) x\'i oku. <br>2) y = 2x + 3 hesapla. <br>3) y\'yi yaz.</p>''',
 ornek='Taksi ücreti algoritması: 1) Kilometreyi (x) oku. 2) Ücreti f = 3x + 5 olarak hesapla. 3) Ücreti yaz. x = 4 için çıktı 17 TL.',
 cozum='<p><strong>Soru:</strong> 1) x\'i oku. 2) Eğer x ≥ 0 ise y = 3x, değilse y = −x. 3) y\'yi yaz. Algoritmada x = −4 girilirse çıktı kaçtır?</p><p>x = −4 için "x ≥ 0" koşulu sağlanmaz; "değilse" kolu çalışır: y = −(−4) = 4. <strong>Cevap: 4.</strong></p>',
 yanilgi='"Algoritmada adımların sırası önemli değildir." Hayır; sıra değişirse sonuç değişebilir (önce hesaplayıp sonra x\'i okuyamazsın). Bir de "algoritma yalnızca bilgisayarda yazılır" yanlıştır; günlük işlerin adımları da algoritmadır.',
 kontrol=['Programdaki "algoritma ifade yöntemleri" (akış şeması, sözde kod Türkçe) bu taslakta yalnızca sözel adım ve karar ifadesiyle anlatıldı; akış şeması çizimi eklenmedi.'],
 yokla=[
  dict(q='Algoritma: 1) x\'i oku 2) y = 4x − 1 hesapla 3) y\'yi yaz. x = 2 için çıktı kaçtır?', s=['7', '8', '−1'], d=0, i='x yerine 2 koy.', a='4 · 2 − 1 = 7.'),
  dict(q='Hangisi algoritmanın özelliğidir?', s=['Adımlar sıralı ve açıktır', 'Adım sırası fark etmez', 'Yalnız bilgisayarda yazılır'], d=0, i='Her adım ne yapılacağını açıkça söylemeli.', a='Algoritma, sıralı ve açık adımlardan oluşur.')],
 sorular=[
  dict(q='1) x\'i oku. 2) y = 2x + 3 hesapla. 3) y\'yi yaz. Bu algoritmada x = 5 girilirse çıktı kaçtır?', s=['13', '10', '16', '8'], d=0,
       n=['', '3\'ü eklemeyi unutmuş (2 · 5).', '2(x + 3) gibi hesaplamış: 2 · 8.', 'x ile 3\'ü toplamış (5 + 3).'],
       i='Adımları sırayla uygula: önce 2 · 5, sonra +3.', a='2 · 5 + 3 = 13.'),
  dict(q='Aşağıdakilerden hangisi bir algoritma için doğrudur?', s=['Adımlar sıralı ve açık olmalıdır.', 'Adımların sırası sonucu değiştirmez.', 'Algoritma yalnızca bilgisayarda yazılır.', 'Her algoritmada mutlaka bir karar adımı bulunur.'], d=0,
       n=['', 'Sıra değişince sonuç değişebilir.', 'Günlük işlerin adımları da algoritmadır.', 'Karar adımı gerekli değildir; yalnız sıralı adımlarla da algoritma olur.'],
       i='Algoritmanın tanımını hatırla: sıralı ve ...?', a='Algoritma, sıralı ve açık adımlardan oluşur.'),
  dict(q='1) x\'i oku. 2) Eğer x ≥ 0 ise y = 3x, değilse y = −x. 3) y\'yi yaz. x = −4 girilirse çıktı kaçtır?', s=['4', '−12', '−4', '12'], d=0,
       n=['', '"Değilse" kolunu uygulamayıp y = 3x yazmış.', 'y = −x yerine y = x almış.', 'Önce 3x yapıp işareti pozitif almış.'],
       i='Koşulu sına: −4 ≥ 0 doğru mu?', a='−4 ≥ 0 değildir; y = −x = −(−4) = 4.')]))

U['halkalar'] = H
U['kaynak'] = 'https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/473'
U['kazanim'] = [
 ('MAT.8.2.1', 'Gerçek yaşam durumları üzerinden dik koordinat sistemini çözümleyebilme'),
 ('MAT.8.2.2', 'Gerçek yaşam durumlarındaki doğrusal ilişkileri doğrusal fonksiyonlarla temsil edebilme'),
 ('MAT.8.2.3', 'Dik koordinat sisteminde iki doğrusal fonksiyonun birbirine göre durumuna ilişkin çıkarım yapabilme'),
 ('MAT.8.2.4', 'Doğrusal fonksiyonlara ilişkin problemlerin çözümlerini algoritma ifade yöntemlerini kullanarak yapılandırabilme')]
for h, y in zip(H, [
 '2x + 3 = 5x sanmak; 3x ifadesini "otuz üç" gibi yan yana iki sayı sanmak',
 '(3, 5) ile (5, 3) aynı nokta sanmak; eksendeki noktayı bir bölgeye koymak',
 'Değerler artıyorsa ilişki doğrusaldır sanmak (artış sabit olmalı)',
 'f(4) = f ile 4\'ün çarpımı sanmak; 2x yerine 24 yazmak',
 'y = 3x + 2 eğimini 2 sanmak; eğimde pay ile paydayı ters yazmak',
 'Her durumda tabloyu seçmek; grafikten kesin değer okunur sanmak',
 'Paralel doğruların n\'leri aynı sanmak; dik için m₂ = −m₁ sanmak',
 'Algoritmada adım sırasının önemsiz olduğunu sanmak']):
    h['yan_kisa'] = y
U['kontrol_teshis'] = ['Soruların tek doğru cevabı iki kez elle kontrol edildi; yine de öğretmen kontrolü gerekir.',
 'Teşhis, halka başına 3 soruyla çalışır; tek soruluk dikkat hataları üçüncü soruyla dengelenir ama %100 güvenilir değildir.',
 '"Yanılgı notları" öğrencinin seçtiği yanlış şıkka göre otomatik gösterilir; dil ve içerik öğretmenle gözden geçirilmeli.']

U['ekjs'] = r"""
/* ---- koordinat sistemi yardımcıları ---- */
var KS=28,KO=200;
function kx(x){return KO+x*KS}
function ky(y){return KO-y*KS}
function eksi(s){return String(s).replace(/-(?=\d)/g,'−')}
function ond(v){return eksi(String(v).replace('.',','))}
function izgara(svg){
  svg.innerHTML='';
  for(var i=-7;i<=7;i++){
    el('line',{x1:kx(i),y1:0,x2:kx(i),y2:400,stroke:'var(--cizgi)','stroke-width':1},svg);
    el('line',{x1:0,y1:ky(i),x2:400,y2:ky(i),stroke:'var(--cizgi)','stroke-width':1},svg);
  }
  el('line',{x1:0,y1:KO,x2:400,y2:KO,stroke:'var(--metin)','stroke-width':2},svg);
  el('line',{x1:KO,y1:0,x2:KO,y2:400,stroke:'var(--metin)','stroke-width':2},svg);
  for(var j=-6;j<=6;j+=2){
    if(j===0)continue;
    var t=el('text',{x:kx(j),y:KO+18,'text-anchor':'middle','font-size':13},svg);t.textContent=eksi(j);
    var u=el('text',{x:KO-6,y:ky(j)+4,'text-anchor':'end','font-size':13},svg);u.textContent=eksi(j);
  }
  var a=el('text',{x:390,y:KO-8,'text-anchor':'end','font-size':15,'font-weight':700},svg);a.textContent='x';
  var b=el('text',{x:KO+8,y:14,'font-size':15,'font-weight':700},svg);b.textContent='y';
  var o=el('text',{x:KO-6,y:KO+16,'text-anchor':'end','font-size':13},svg);o.textContent='O';
}
function dogruCiz(svg,m,n,renk){
  el('line',{x1:kx(-8),y1:ky(-8*m+n),x2:kx(8),y2:ky(8*m+n),stroke:renk,'stroke-width':4,'stroke-linecap':'round'},svg);
}
function denklem(m,n){
  var s='y = ';
  if(m===0)return s+ond(n);
  s+=(m===1?'x':m===-1?'−x':ond(m)+'x');
  if(n>0)s+=' + '+ond(n);else if(n<0)s+=' − '+ond(-n);
  return s;
}
/* ---- h2: nokta ---- */
(function(){
  var X=$('#npX'),Y=$('#npY'),svg=$('#noktaSvg');if(!X)return;
  function ciz(){
    var x=+X.value,y=+Y.value;
    $('#npXv').textContent=eksi(x);$('#npYv').textContent=eksi(y);
    izgara(svg);
    el('line',{x1:kx(0),y1:ky(0),x2:kx(x),y2:ky(0),stroke:'var(--ana)','stroke-width':3,'stroke-dasharray':'6 4'},svg);
    el('line',{x1:kx(x),y1:ky(0),x2:kx(x),y2:ky(y),stroke:'var(--yanlis)','stroke-width':3,'stroke-dasharray':'6 4'},svg);
    el('circle',{cx:kx(x),cy:ky(y),r:7,fill:'var(--yanlis)',stroke:'var(--metin)','stroke-width':1.5},svg);
    var t=el('text',{x:kx(x)+10,y:ky(y)-10,'font-size':15,'font-weight':700},svg);t.textContent='A('+eksi(x)+', '+eksi(y)+')';
    var yer;
    if(x===0&&y===0)yer='orijindir';
    else if(y===0)yer='x ekseni üzerindedir (hiçbir bölgede değil)';
    else if(x===0)yer='y ekseni üzerindedir (hiçbir bölgede değil)';
    else yer=(x>0&&y>0?'I':x<0&&y>0?'II':x<0&&y<0?'III':'IV')+'. bölgededir';
    var yol=(x===0?'':'önce '+Math.abs(x)+' birim '+(x>0?'sağa':'sola'))+(x!==0&&y!==0?', sonra ':'')+(y===0?'':Math.abs(y)+' birim '+(y>0?'yukarı':'aşağı'));
    $('#npOz').innerHTML='A('+eksi(x)+', '+eksi(y)+'): orijinden '+(yol||'hiç gidilmez')+'. Nokta <b>'+yer+'</b>.';
  }
  X.addEventListener('input',ciz);Y.addEventListener('input',ciz);ciz();
})();
/* ---- h5: grafik ---- */
(function(){
  var M=$('#grM'),N=$('#grN'),svg=$('#grSvg');if(!M)return;
  function ciz(){
    var m=+M.value,n=+N.value;
    $('#grMv').textContent=ond(m);$('#grNv').textContent=eksi(n);
    izgara(svg);dogruCiz(svg,m,n,'var(--ana)');
    el('circle',{cx:kx(0),cy:ky(n),r:7,fill:'var(--yanlis)',stroke:'var(--metin)','stroke-width':1.5},svg);
    var t=el('text',{x:kx(0)+10,y:ky(n)-8,'font-size':14,'font-weight':700},svg);t.textContent='(0, '+eksi(n)+')';
    var yon=m>0?'Eğim pozitif: doğru soldan sağa yukarı çıkar.':m<0?'Eğim negatif: doğru soldan sağa aşağı iner.':'Eğim 0: doğru yataydır.';
    $('#grOz').innerHTML='<b>f(x) = '+denklem(m,n).replace('y = ','')+'</b>. Doğru y eksenini ('+0+', '+eksi(n)+') noktasında keser. x bir artınca y '+(m===0?'değişmez':ond(Math.abs(m))+' '+(m>0?'artar':'azalır'))+'. '+yon;
  }
  M.addEventListener('input',ciz);N.addEventListener('input',ciz);ciz();
})();
/* ---- h7: iki doğru ---- */
(function(){
  var M1=$('#ikM1'),N1=$('#ikN1'),M2=$('#ikM2'),N2=$('#ikN2'),svg=$('#ikSvg');if(!M1)return;
  function ciz(){
    var m1=+M1.value,n1=+N1.value,m2=+M2.value,n2=+N2.value;
    $('#ikM1v').textContent=ond(m1);$('#ikN1v').textContent=eksi(n1);$('#ikM2v').textContent=ond(m2);$('#ikN2v').textContent=eksi(n2);
    izgara(svg);dogruCiz(svg,m1,n1,'var(--ana)');dogruCiz(svg,m2,n2,'var(--yanlis)');
    var d;
    if(m1===m2)d=(n1===n2)?'<b>çakışıktır</b> (aynı doğru)':'<b>paraleldir</b> (eğimler eşit, n\'ler farklı); hiç kesişmezler';
    else if(Math.abs(m1*m2+1)<1e-9)d='<b>diktir</b>: '+ond(m1)+' · ('+ond(m2)+')'+' = −1';
    else d='<b>kesişir</b> (eğimler farklı), ama dik değildir: '+ond(m1)+' · ('+ond(m2)+')'+' = '+ond(Math.round(m1*m2*100)/100)+' ≠ −1';
    $('#ikOz').innerHTML='Mavi: '+denklem(m1,n1)+' · Kırmızı: '+denklem(m2,n2)+'<br>İki doğru '+d+'.';
  }
  function set(a,b,c,d){M1.value=a;N1.value=b;M2.value=c;N2.value=d;ciz()}
  [M1,N1,M2,N2].forEach(function(e){e.addEventListener('input',ciz)});
  $('#ikPar').addEventListener('click',function(){var n2=+N1.value+2;if(n2>5)n2=+N1.value-2;set(M1.value,N1.value,M1.value,n2)});
  $('#ikDik').addEventListener('click',function(){set(2,1,-0.5,-2)});
  $('#ikCak').addEventListener('click',function(){set(M1.value,N1.value,M1.value,N1.value)});
  ciz();
})();
"""
