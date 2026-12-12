# -*- coding: utf-8 -*-
U = dict(no=1, tema='Sayılar ve Nicelikler', kod='MAT.8.1.1–MAT.8.1.4', basla=3)

H = []

# ---------------------------------------------------------------- h1
H.append(dict(id='h1', kisa='Rasyonel sayılar', ad='Rasyonel sayılar ve ondalık gösterimleri', sinif='6–7',
 anlatim='''<p>Pay ve paydası tam sayı olan, paydası <strong>0 olmayan</strong> kesirlere <strong>rasyonel sayı</strong> denir. Örnekler: {3|4}, −{1|2}, 5 (çünkü 5 = {5|1}).</p>
<p>Her rasyonel sayıyı pay ÷ payda işlemiyle <strong>ondalık gösterime</strong> çevirebiliriz. {3|4} = 0,75 olur. Sayı doğrusunda sıfırın sağındakiler pozitif, solundakiler negatiftir; <strong>sağdaki sayı her zaman daha büyüktür</strong>.</p>
<p>Negatif sayıları karşılaştırırken dikkat: sıfıra daha yakın olan daha büyüktür. Örneğin −0,5 > −0,75.</p>''',
 ornek='{7|20} = 7 ÷ 20 = 0,35. Bu sayı sayı doğrusunda 0 ile 1 arasındadır.',
 cozum='<p><strong>Soru:</strong> −{3|4} ile −{2|3} sayılarından hangisi büyüktür?</p><p>Paydaları 12 yapalım: −{3|4} = −{9|12}, −{2|3} = −{8|12}. Negatiflerde sıfıra yakın olan büyüktür; −{8|12}, −{9|12}\'den sıfıra daha yakındır. <strong>Cevap: −{2|3} büyüktür.</strong></p>',
 yanilgi='"−{3|4}, −{2|3}\'ten büyüktür çünkü 3 ve 4 daha büyük sayılar." Hayır. Önce işarete, sonra sıfıra uzaklığa bak. Negatif sayılarda sıfırdan uzaklaştıkça sayı küçülür.',
 yokla=[
  dict(q='{1|4} sayısının ondalık gösterimi hangisidir?', s=['0,14', '0,25', '2,5'], d=1, i='1 ÷ 4 işlemini yap.', a='1 ÷ 4 = 0,25.'),
  dict(q='−{1|2}, −{3|4} ve 0 sayılarından en küçüğü hangisidir?', s=['0', '−{1|2}', '−{3|4}'], d=2, i='Negatif sayılarda sıfırdan en uzak olan en küçüktür.', a='−{3|4} = −0,75, −{1|2} = −0,5. En küçük −0,75\'tir.')],
 sorular=[
  dict(q='{7|20} sayısının ondalık gösterimi hangisidir?', s=['0,7', '0,35', '0,07', '3,5'], d=1,
       n=['Payı yazıp paydayı yok saymış (7 → 0,7).', '', 'Virgülü iki basamak fazla kaydırmış.', 'Pay ile paydayı ters bölmüş gibi düşünmüş.'],
       i='Kesir çizgisi bölme demektir: 7 ÷ 20.', a='{7|20} = {35|100} = 0,35.'),
  dict(q='−{1|2}, 0,2, −0,75 ve {1|3} sayıları küçükten büyüğe doğru sıralanırsa hangisi doğru olur?',
       s=['−0,75 < −{1|2} < 0,2 < {1|3}', '−{1|2} < −0,75 < 0,2 < {1|3}', '0,2 < {1|3} < −{1|2} < −0,75', '−0,75 < 0,2 < −{1|2} < {1|3}'], d=0,
       n=['', 'Negatif sayılarda sayının kendisini (0,75) büyük diye daha sağa koymuş; oysa −0,75 sıfırdan daha uzaktır.', 'Negatif sayıları pozitiflerden büyük sanmış.', 'Negatif iki sayıyı birbirinden ayırmış; −{1|2} sayısını 0,2\'den sonra koymuş.'],
       i='Önce hepsini ondalık yaz: −0,5 ; 0,2 ; −0,75 ; yaklaşık 0,33.', a='Değerler: −0,75 < −0,5 < 0,2 < 0,33… Sıralama −0,75 < −{1|2} < 0,2 < {1|3}.'),
  dict(q='x = −{5|8} ve y = −0,6 olduğuna göre aşağıdakilerden hangisi doğrudur?', s=['x < y', 'x > y', 'x = y', 'Ondalığa çevirmeden karşılaştırılamaz.'], d=0,
       n=['', '|x| daha büyük olduğu için x\'i büyük sanmış. Negatiflerde durum tersidir.', 'Yaklaşık değerleri aynı sanmış (0,6 ≈ 0,625).', 'Kesir ondalığa çevrilebilir: {5|8} = 0,625.'],
       i='{5|8} ÷ yani 5 ÷ 8 işlemini yap, sonra −0,625 ile −0,6\'yı sayı doğrusunda düşün.', a='x = −0,625, y = −0,6. −0,625, −0,6\'nın solundadır; yani x < y.')]))

# ---------------------------------------------------------------- h2
H.append(dict(id='h2', kisa='Üslü ifade', ad='Üslü ifade: tam sayı üs', sinif='7–8',
 anlatim='''<p>Aynı sayıyı kendisiyle çarpmanın kısa yazılışı üslü ifadedir: a^n = a × a × … × a (n tane a). Burada a <strong>taban</strong>, n <strong>üs</strong> olur. Bu yıl taban rasyonel sayı, üs tam sayı olabilir.</p>
<ul><li>2^3 = 2 × 2 × 2 = 8</li><li>Sıfırdan farklı her a için a^0 = 1.</li><li>Negatif üs: a^(−n) = {1|a^n}. Örneğin 2^(−3) = {1|8}. Taban kesirse ters çevrilir: ({2|3})^(−1) = {3|2}.</li></ul>
<p>Negatif taban: (−2)^3 = −8 ama (−2)^2 = 4. Çift üste negatif sayı pozitif olur, tek üste negatif kalır. Dikkat: −2^2 ifadesinde üs yalnızca 2\'ye aittir, yani −2^2 = −4.</p>''',
 dene='''  <div class="dene" id="deneUs">
    <h3>Dokun ve dene: Üs ne yapar?</h3>
    <p>Tabanı ve üssü değiştir. Çarpmanın nasıl açıldığını izle.</p>
    <div class="kayd"><label for="usT">Taban: <b id="usTv">2</b></label><input type="range" id="usT" min="-5" max="5" step="1" value="2"></div>
    <div class="kayd"><label for="usN">Üs: <b id="usNv">3</b></label><input type="range" id="usN" min="-3" max="6" step="1" value="3"></div>
    <div class="kart"><div id="usAcil" class="buyuk" aria-live="polite"></div><div id="usDeger"></div></div>
  </div>''',
 kontrol=['MAT.8.1.1 açıklamaları gerçek yaşam bağlamları (bakteri, hücre bölünmesi, deprem büyüklüğü) ile genelleme kurmayı öneriyor; bu taslakta yalnız sayısal sınama ve ders kitabı tarzı örnek var, bağlamlı etkinlik eklenebilir.'],
 ornek='3^2 = 3 × 3 = 9 ve 10^3 = 1000. 10^(−2) = {1|100} = 0,01.',
 cozum='<p><strong>Soru:</strong> (−2)^3 ile −2^4 değerlerini bulun.</p><p>(−2)^3 = (−2)(−2)(−2) = −8. −2^4 ifadesinde üs yalnız 2\'ye aittir: −(2^4) = −16. <strong>Cevap: −8 ve −16.</strong></p>',
 yanilgi='"2^3 = 2 × 3 = 6." Hayır. Üs, tabanın kaç kez çarpılacağını söyler: 2 × 2 × 2 = 8. Bir de: "(−2)^2 = −4" değildir; (−2)^2 = (−2)(−2) = 4.',
 yokla=[
  dict(q='2^5 kaçtır?', s=['10', '25', '32'], d=2, i='2\'yi 5 kez çarp: 2·2·2·2·2.', a='2^5 = 32.'),
  dict(q='5^0 + 2^(−1) hangisine eşittir?', s=['{3|2}', '{1|2}', '1'], d=0, i='5^0 = 1 ve 2^(−1) = {1|2}.', a='1 + {1|2} = {3|2}.')],
 sorular=[
  dict(q='3^0 + 2^3 işleminin sonucu kaçtır?', s=['9', '8', '6', '11'], d=0,
       n=['', 'Sıfırıncı üssü 0 sanmış (3^0 = 0 demiş).', '3^0\'ı 0 sanmış ve 2^3\'ü 2 × 3 = 6 hesaplamış.', '3^0 = 3 almış.'],
       i='Sıfırdan farklı bir sayının sıfırıncı kuvveti kaçtı? 2^3 = 2·2·2.', a='3^0 = 1 ve 2^3 = 8. Toplam 9.'),
  dict(q='(−2)^4 + (−3)^3 işleminin sonucu kaçtır?', s=['−11', '43', '−43', '11'], d=0,
       n=['', 'Tek üstteki negatif işareti unutmuş: 16 + 27.', 'Çift üstte de sonucu negatif yapmış: −16 − 27.', 'İşareti ters almış: 27 − 16.'],
       i='Çift üs negatif tabanı pozitif yapar, tek üs negatif bırakır.', a='(−2)^4 = 16 ve (−3)^3 = −27. Toplam 16 − 27 = −11.'),
  dict(q='({2|3})^(−2) ifadesinin değeri kaçtır?', s=['{4|9}', '−{4|9}', '{9|4}', '−{9|4}'], d=2,
       n=['Negatif üsse bakmadan yalnız kare almış.', 'Negatif üssün sonucu negatif yapar sanmış.', '', 'Hem ters çevirmiş hem de işareti negatif yapmış.'],
       i='Negatif üs, kesri ters çevirir.', a='({2|3})^(−2) = ({3|2})^2 = {9|4}.')]))

# ---------------------------------------------------------------- h3
H.append(dict(id='h3', kisa='Üs kuralları', ad='Üslü ifadelerde işlemler ve özellikler', sinif='8',
 anlatim='''<p>Örnekleri açıp inceleyerek şu <strong>genellemelere</strong> ulaşırız (a ≠ 0 için):</p>
<ul>
<li>Aynı tabanlı çarpma: a^m · a^n = a^(m+n)</li>
<li>Aynı tabanlı bölme: a^m ÷ a^n = a^(m−n)</li>
<li>Üssün üssü: (a^m)^n = a^(m·n)</li>
<li>Üsler aynıysa: a^n · b^n = (a·b)^n ve a^n ÷ b^n = ({a|b})^n</li>
</ul>
<p>Önce örnekle <em>sına</em>: 2^3 · 2^4 = (2·2·2)(2·2·2·2) = 2^7. Üsler toplandı. Kural bir örnekte tutmakla ispatlanmış olmaz; birkaç örnekle sınarız.</p>
<p>Çok büyük ya da küçük sayıları 10\'un kuvvetleriyle yazarız: 45000 = 4,5 · 10^4 ve 0,00045 = 4,5 · 10^(−4).</p>''',
 dene='''  <div class="dene" id="deneKural">
    <h3>Dokun ve dene: Üs kuralını sına</h3>
    <div class="kayd"><label for="kT">Taban: <b id="kTv">2</b></label><input type="range" id="kT" min="2" max="5" step="1" value="2"></div>
    <div class="kayd"><label for="kM">m: <b id="kMv">3</b></label><input type="range" id="kM" min="1" max="5" step="1" value="3"></div>
    <div class="kayd"><label for="kN">n: <b id="kNv">4</b></label><input type="range" id="kN" min="1" max="5" step="1" value="4"></div>
    <div class="satir" role="group" aria-label="İşlem">
      <button type="button" class="btn" data-kop="c" aria-pressed="true">Çarpma</button>
      <button type="button" class="btn" data-kop="b" aria-pressed="false">Bölme</button>
      <button type="button" class="btn" data-kop="u" aria-pressed="false">Üssün üssü</button>
    </div>
    <div class="kart" aria-live="polite"><div id="kSol"></div><div id="kSag"></div><div id="kSon" class="buyuk"></div></div>
  </div>''',
 kontrol=['10 un kuvvetleriyle gösterim (bilimsel gösterim) MEB TYMM 8. sınıf programında bu temada açıkça geçiyor mu kontrol et; geçmiyorsa bu paragraf ve ilgili soru çıkarılabilir.'],
 ornek='3^2 · 3^4 = 3^(2+4) = 3^6 = 729 ve (5^2)^3 = 5^6 = 15625.',
 cozum='<p><strong>Soru:</strong> {2^3 · 2^4|2^5} işleminin sonucu kaçtır?</p><p>Paydaki çarpmada üsler toplanır: 2^3 · 2^4 = 2^7. Bölmede üsler çıkarılır: 2^7 ÷ 2^5 = 2^2 = 4. <strong>Cevap: 4.</strong></p>',
 yanilgi='"2^3 · 2^4 = 2^12" (üsleri çarpmak) ya da "2^3 · 2^4 = 4^7" (tabanları çarpmak). İkisi de yanlış: taban aynıysa taban kalır, <em>üsler toplanır</em>: 2^7. Üslerin çarpıldığı yer yalnız "üssün üssü"dür.',
 yokla=[
  dict(q='5^2 · 5^3 ifadesi hangisine eşittir?', s=['5^6', '5^5', '25^5'], d=1, i='Aynı taban çarpılırken üsler ne olur?', a='Üsler toplanır: 5^(2+3) = 5^5.'),
  dict(q='(3^2)^2 kaçtır?', s=['81', '36', '3^4 = 12'], d=0, i='Üssün üssünde üsler çarpılır.', a='(3^2)^2 = 3^4 = 81.')],
 sorular=[
  dict(q='3^4 · 3^2 işleminin sonucu hangisine eşittir?', s=['3^6', '3^8', '9^6', '9^8'], d=0,
       n=['', 'Üsleri çarpmış (4 · 2 = 8).', 'Tabanları çarpmış (3·3 = 9), üsleri toplamış.', 'Hem tabanları hem üsleri çarpmış.'],
       i='Taban aynı: tabanı koru, üslere ne yaparsın?', a='3^4 · 3^2 = 3^(4+2) = 3^6.'),
  dict(q='(2^3)^2 ÷ 2^4 işleminin sonucu kaçtır?', s=['4', '2', '16', '32'], d=0,
       n=['', 'Üssün üssünde üsleri toplamış: 2^5 ÷ 2^4 = 2.', 'Önce 2^6 bulmuş ama 2^4\'ü 4 gibi alıp 64 ÷ 4 = 16 yapmış.', '3^2 = 9 alıp 2^9 ÷ 2^4 = 2^5 yapmış.'],
       i='Önce (2^3)^2 ifadesini tek bir 2\'nin kuvveti yap.', a='(2^3)^2 = 2^6. 2^6 ÷ 2^4 = 2^2 = 4.'),
  dict(q='4,5 · 10^(−4) sayısı aşağıdakilerden hangisine eşittir?', s=['0,00045', '0,000045', '45000', '−45000'], d=0,
       n=['', 'Virgülü 5 basamak kaydırmış.', 'Negatif üssü pozitif gibi okumuş.', 'Negatif üsse bakıp sayıyı negatif yapmış.'],
       i='10^(−4) = {1|10000} = 0,0001. Bunu 4,5 ile çarp.', a='4,5 · 0,0001 = 0,00045.')]))

# ---------------------------------------------------------------- h4
H.append(dict(id='h4', kisa='Kare ve karekök', ad='Karenin alanı, kenarı ve karekök', sinif='6–7',
 anlatim='''<p>Kenar uzunluğu a olan karenin alanı a × a = a² olur. Tersini düşün: <strong>alanı</strong> verilen karenin <strong>kenarı</strong> kaçtır? Alan 49 cm² ise kenar 7 cm\'dir, çünkü 7 × 7 = 49.</p>
<p>İşte bu işleme <strong>karekök</strong> alma denir. √49 = 7 yazılır ve "karekök 49 eşittir 7" diye okunur. Pozitif bir sayının karekökü de pozitiftir.</p>
<p>Bir doğal sayının karesi olan sayılara <strong>tam kare</strong> denir: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144… Tam karelerin karekökü doğal sayıdır.</p>''',
 ornek='Alanı 25 cm² olan karenin kenarı √25 = 5 cm\'dir. √100 = 10 ve √1 = 1.',
 cozum='<p><strong>Soru:</strong> Alanı 144 cm² olan karenin çevresi kaç cm\'dir?</p><p>Kenar = √144 = 12 cm. Çevre = 4 × 12 = 48 cm. <strong>Cevap: 48 cm.</strong></p>',
 yanilgi='"√16 = 8" (ikiye bölmek). Karekök, ikiye bölme değildir; hangi sayıyı kendisiyle çarparsan 16 eder diye sorar: 4 × 4 = 16, yani √16 = 4. Bir de "√(9 + 16) = 3 + 4" yanlıştır; kök içindeki toplama, kökler ayrı ayrı alınarak yapılmaz.',
 yokla=[
  dict(q='Alanı 36 cm² olan karenin bir kenarı kaç cm\'dir?', s=['6', '18', '9'], d=0, i='Hangi sayıyı kendisiyle çarparsan 36 olur?', a='6 × 6 = 36, kenar 6 cm.'),
  dict(q='Hangisi tam kare sayı değildir?', s=['49', '64', '50'], d=2, i='Hangi sayının karekökü doğal sayı olmuyor?', a='50, hiçbir doğal sayının karesi değildir (49 ile 64 arasındadır).')],
 sorular=[
  dict(q='√81 işleminin sonucu kaçtır?', s=['9', '40,5', '6561', '27'], d=0,
       n=['', 'Karekökü ikiye bölme sanmış (81 ÷ 2).', 'Karekök yerine kare almış (81 × 81).', '81\'i üçe bölmüş.'],
       i='Hangi sayıyı kendisiyle çarparsan 81 olur?', a='9 × 9 = 81, dolayısıyla √81 = 9.'),
  dict(q='Alanı 64 cm² olan karenin çevresi kaç cm\'dir?', s=['32', '16', '256', '8'], d=0,
       n=['', 'Kenar 8 cm ama 2 kenarı toplamış.', 'Çevreyi 4 × alan sanmış.', 'Yalnızca kenarı bulmuş, çevreyi hesaplamamış.'],
       i='Önce kenarı bul, sonra 4 ile çarp.', a='Kenar √64 = 8 cm. Çevre 4 × 8 = 32 cm.'),
  dict(q='√49 + √36 işleminin sonucu kaçtır?', s=['13', '√85', '85', '42'], d=0,
       n=['', 'Kök içindeki sayıları toplamış (√(49+36)).', 'Kök almayı unutup sayıları toplamış.', 'Kökleri çarpmış (7 · 6).'],
       i='Her kökü ayrı ayrı bul, sonra topla.', a='√49 = 7 ve √36 = 6. Toplam 13.')]))

# ---------------------------------------------------------------- h5
H.append(dict(id='h5', kisa='Karekök yaklaşık', ad='Karekökün yaklaşık değeri ve sayı doğrusu', sinif='8',
 anlatim='''<p>Tam kare olmayan bir sayının karekökü doğal sayı <strong>değildir</strong>, iki ardışık doğal sayı arasındadır. Örneğin √12: 3² = 9 ve 4² = 16 olduğundan 9 < 12 < 16, yani <strong>3 < √12 < 4</strong>.</p>
<p>Daha iyi tahmin için ondalıklara bak: 3,4² = 11,56 ve 3,5² = 12,25. 12, 12,25\'e daha yakın; demek ki √12 yaklaşık 3,5\'e yakındır (3,46…).</p>
<p>Karekökleri sayı doğrusunda yerleştirmek için tam kareleri <em>çapa</em> olarak kullanırız.</p>''',
 dene='''  <div class="dene" id="deneKok">
    <h3>Dokun ve dene: Karekök sayı doğrusunda</h3>
    <svg class="cizim" id="kokSvg" viewBox="0 0 560 150" role="img" aria-label="0 ile 9 arasında sayı doğrusu. Seçtiğin sayının karekökü işaretlenir. Sonuç aşağıda yazıyla da verilir."></svg>
    <div class="kayd"><label for="kokN">Sayı: <b id="kokNv">12</b></label><input type="range" id="kokN" min="1" max="80" step="1" value="12" aria-describedby="kokOz"></div>
    <p id="kokOz" aria-live="polite"></p>
  </div>''',
 ornek='√20 için 16 < 20 < 25 olduğundan 4 < √20 < 5 olur. Yaklaşık değeri 4,5\'e çok yakındır (4,47…).',
 cozum='<p><strong>Soru:</strong> √30 hangi iki ardışık doğal sayı arasındadır? Hangisine daha yakındır?</p><p>5² = 25 ve 6² = 36. 25 < 30 < 36, yani 5 < √30 < 6. 30, 25\'ten 5; 36\'dan 6 uzaktır. 30, 25\'e biraz daha yakın olsa da kök için 5,5² = 30,25 olduğundan √30 yaklaşık 5,5\'tir (5,47…). <strong>Cevap: 5 ile 6 arasında.</strong></p>',
 yanilgi='"√40 yaklaşık 20\'dir" (ikiye bölmek). Kontrol et: 20 × 20 = 400, 40 değil. √40, 6 ile 7 arasındadır çünkü 36 < 40 < 49.',
 kontrol=['Yaklaşık değer için "5,5² = 30,25" gibi ondalık denemeler kullanıldı; MEB programı hesap makinesi/tablo kullanımını da öneriyor, yöntem sırası öğretmenle eşleştirilmeli.'],
 yokla=[
  dict(q='√10 hangi iki doğal sayı arasındadır?', s=['2 ile 3', '3 ile 4', '5 ile 6'], d=1, i='9 ve 16\'ya bak: 10 hangi iki tam kare arasında?', a='9 < 10 < 16 olduğundan 3 < √10 < 4.'),
  dict(q='√50 yaklaşık kaça yakındır?', s=['7', '25', '5'], d=0, i='49 bir tam kare mi?', a='49 < 50 < 64, √50 ≈ 7,07. Yani 7\'ye çok yakındır.')],
 sorular=[
  dict(q='√40 sayısı hangi iki ardışık doğal sayı arasındadır?', s=['6 ile 7', '5 ile 6', '7 ile 8', '19 ile 20'], d=0,
       n=['', '25 < 40 < 36 gibi yanlış bir sıralamayla düşünmüş; 5² = 25, 6² = 36 ama 40, 36\'dan büyüktür.', '49 ve 64 tam karelerine bakmış, 40\'ın 49\'dan küçük olduğunu görmemiş.', '40\'ı ikiye bölüp 20 bulmuş.'],
       i='40\'ı iki tam kare arasına sıkıştır: 36 ve 49.', a='6² = 36 < 40 < 49 = 7². Yani 6 < √40 < 7.'),
  dict(q='√55 sayısına en yakın doğal sayı hangisidir?', s=['7', '8', '27,5', '6'], d=0,
       n=['', '55\'i 64\'e (8²) yakın sanmış. 55 − 49 = 6 iken 64 − 55 = 9\'dur.', '55\'i ikiye bölmüş.', '36 ve 49 arasında sanmış; 55, 49\'dan büyüktür.'],
       i='55 hangi iki tam karenin arasında? Hangisine daha yakın?', a='49 < 55 < 64. 55, 49\'a (6 fark) 64\'ten (9 fark) daha yakındır; √55 ≈ 7,4. En yakın doğal sayı 7.'),
  dict(q='√10 < x < √20 koşulunu sağlayan x tam sayıları kaç tanedir?', s=['1', '2', '9', '10'], d=0,
       n=['', '3\'ü de saymış; oysa √10 > 3 olduğu için 3 aralığın dışındadır.', '10 ile 20 arasındaki tam sayıları saymış (√ işaretini yok saymış).', 'Kök işaretlerini unutup 10\'dan 19\'a saymış.'],
       i='√10 yaklaşık 3,16 ve √20 yaklaşık 4,47.', a='3 < √10 < 4 ve 4 < √20 < 5. Aralıktaki tek tam sayı 4\'tür.')]))

# ---------------------------------------------------------------- h6
H.append(dict(id='h6', kisa='Rasyonel / irrasyonel', ad='Rasyonel ve irrasyonel sayılar', sinif='8',
 anlatim='''<p>Bir sayının ondalık gösterimine bakarak rasyonel olup olmadığına karar veririz:</p>
<ul>
<li>Ondalık gösterimi <strong>sonlu</strong> ya da <strong>sonsuz ama devirli</strong> (aynı basamaklar tekrar ediyor) ise sayı <strong>rasyoneldir</strong>. Örnek: 0,75 ; 0,333… = {1|3} ; 0,121212… .</li>
<li>Ondalık gösterimi <strong>sonsuz ve devirsiz</strong> ise sayı <strong>irrasyoneldir</strong>. Örnek: √2 = 1,41421356… , π = 3,14159… .</li>
</ul>
<p>Tam kare olmayan pozitif tam sayıların kareköklerinden √2, √3, √5, √7… irrasyoneldir. Ama √9 = 3 ve √{1|4} = {1|2} rasyoneldir.</p>''',
 ornek='√5 = 2,2360679… ondalık gösterimi sonsuz ve devirsizdir, bu yüzden irrasyoneldir. 0,25 = {1|4} rasyoneldir.',
 cozum='<p><strong>Soru:</strong> √16, √18, √{9|4} ve 0,25 sayılarından hangileri irrasyoneldir?</p><p>√16 = 4 (rasyonel). √18 = 4,2426… (sonsuz, devirsiz: irrasyonel). √{9|4} = {3|2} (rasyonel). 0,25 = {1|4} (rasyonel). <strong>Cevap: yalnız √18.</strong></p>',
 yanilgi='"Karekök işareti olan her sayı irrasyoneldir." Yanlış: √9 = 3 ve √{1|4} = {1|2} rasyoneldir. Bir de "virgülden sonra çok basamak varsa irrasyoneldir" yanlıştır: 0,121212… sonsuz ama devirlidir, rasyoneldir.',
 kontrol=['Devirli ondalık gösterimi çubuk (üst çizgi) yerine "…" ile yazdım; kitabın gösterimine göre uyarlanabilir.'],
 yokla=[
  dict(q='Hangisi irrasyoneldir?', s=['√25', '√{4|9}', '√7'], d=2, i='Hangi kök bir rasyonel sayıya eşit olmuyor?', a='√25 = 5, √{4|9} = {2|3}. √7 = 2,6457… sonsuz ve devirsiz.'),
  dict(q='0,333… sayısı için hangisi doğrudur?', s=['İrrasyoneldir çünkü sonsuzdur', 'Rasyoneldir çünkü devirlidir', 'Ne rasyonel ne irrasyoneldir'], d=1, i='3\'ler sürekli tekrar ediyor mu?', a='0,333… = {1|3}. Devirli olduğu için rasyoneldir.')],
 sorular=[
  dict(q='Aşağıdakilerden hangisi irrasyonel sayıdır?', s=['√49', '√{4|25}', '√20', '0,252525…'], d=2,
       n=['√49 = 7 olduğunu görmemiş.', '√{4|25} = {2|5} olduğunu görmemiş.', '', '0,2525… devirlidir; rasyoneldir.'],
       i='Hangi sayının ondalık gösterimi sonsuz ve devirsiz?', a='√20 = 4,4721… sonsuz ve devirsizdir; diğerleri rasyoneldir.'),
  dict(q='Aşağıdaki ifadelerden hangisi doğrudur?', s=['0,121212… sayısı rasyoneldir.', '√3 sayısı rasyoneldir çünkü 3 bir tam sayıdır.', '3,14 sayısı π\'ye benzediği için irrasyoneldir.', 'Virgülden sonrası sonsuz olan her sayı irrasyoneldir.'], d=0,
       n=['', 'Kök içinin tam sayı olması yetmez; 3 tam kare değildir.', '3,14 sonludur, {157|50} olarak yazılır; rasyoneldir.', 'Sonsuz ama devirli sayılar rasyoneldir.'],
       i='Devirli ondalık gösterim rasyonel mi?', a='0,121212… devirlidir ve rasyoneldir ({4|33}).'),
  dict(q='√3, 0,5, √{1|4} ve 0,101001000100001… (her seferinde arka arkaya bir sıfır daha geliyor) sayılarından kaç tanesi irrasyoneldir?', s=['1', '2', '3', '4'], d=1,
       n=['Yalnız √3\'ü irrasyonel görmüş; son sayının devirsiz olduğunu fark etmemiş.', '', '√{1|4} = {1|2} olduğunu görmeyip onu da saymış.', '0,5 sonlu olduğu hâlde rasyonel olduğunu kaçırmış.'],
       i='Her sayıyı tek tek sına: sonlu mu, devirli mi, devirsiz mi?', a='√3 irrasyonel. 0,5 rasyonel. √{1|4} = {1|2} rasyonel. Son sayıda sıfırların sayısı sürekli arttığı için devir yoktur: irrasyonel. Toplam 2.')]))

# ---------------------------------------------------------------- h7
H.append(dict(id='h7', kisa='Gerçek sayılar', ad='Gerçek sayılar ve sayı doğrusu', sinif='8',
 anlatim='''<p>Rasyonel sayılar ile irrasyonel sayıların hepsine birlikte <strong>gerçek sayılar</strong> denir. Doğal sayılar ⊂ tam sayılar ⊂ rasyonel sayılar ⊂ gerçek sayılar biçiminde "iç içe" düşün; irrasyonel sayılar da gerçek sayıların içindedir.</p>
<p>Sayı doğrusundaki <strong>her nokta bir gerçek sayıya</strong> karşılık gelir; irrasyonel sayılar da doğruda yerlerini alır. Karşılaştırmak için karelerle yardım alınır: √10 ile 3,2\'yi kıyaslamak için 3,2² = 10,24 bulunur; 10 < 10,24 olduğundan √10 < 3,2.</p>''',
 ornek='√2 ≈ 1,41 olduğundan sayı doğrusunda 1 ile 2 arasında, 1,4\'ün biraz sağındadır. −√2 ise 0\'ın soluna aynı uzaklıktadır (≈ −1,41).',
 cozum='<p><strong>Soru:</strong> √5 sayısını 2,2 ile 2,3 arasında bir yere yerleştirmek doğru mu?</p><p>2,2² = 4,84 < 5 ve 2,3² = 5,29 > 5. Demek ki 2,2 < √5 < 2,3. <strong>Cevap: Evet.</strong></p>',
 yanilgi='"Sayı doğrusunda yalnız tam sayılar ve kesirler vardır; √2 gibi sayılara yer yoktur." Yanlış. Sayı doğrusunun her noktası bir gerçek sayıdır; √2 de bir noktadır.',
 yokla=[
  dict(q='Her rasyonel sayı hangi küme(ler)in elemanıdır?', s=['Gerçek sayıların', 'Tam sayıların', 'Doğal sayıların'], d=0, i='Rasyonel sayılar gerçek sayıların içinde mi?', a='Her rasyonel sayı gerçek sayıdır. (Her rasyonel sayı tam sayı olmak zorunda değildir.)'),
  dict(q='√6 hangi iki sayı arasındadır?', s=['1 ile 2', '2 ile 3', '3 ile 4'], d=1, i='4 < 6 < 9', a='2² = 4 < 6 < 9 = 3², yani 2 < √6 < 3.')],
 sorular=[
  dict(q='Aşağıdaki ifadelerden hangisi yanlıştır?', s=['Her doğal sayı bir rasyonel sayıdır.', 'Her irrasyonel sayı bir gerçek sayıdır.', 'Her tam sayı bir gerçek sayıdır.', 'Her rasyonel sayı bir tam sayıdır.'], d=3,
       n=['Bu ifade doğrudur (3 = {3|1}); yanlış olanı seçmeliydi.', 'Bu ifade doğrudur; yanlış olanı seçmeliydi.', 'Bu ifade doğrudur; yanlış olanı seçmeliydi.', ''],
       i='Hangi ifade için karşı örnek bulabilirsin? Mesela {1|2}.', a='{1|2} rasyoneldir ama tam sayı değildir. Diğer ifadeler doğrudur.'),
  dict(q='√10 ile 3,2 sayıları için hangisi doğrudur?', s=['√10 < 3,2', '√10 > 3,2', '√10 = 3,2', '√10 büyüktür çünkü 10 > 3,2'], d=0,
       n=['', '3,2² = 10,24 olduğunu hesaplamamış.', 'Yaklaşık değeri eşit sanmış; 3,2² tam 10 etmez (10,24).', 'Kök içindeki 10 ile kök dışındaki 3,2\'yi doğrudan kıyaslamış.'],
       i='3,2\'nin karesini bul ve 10 ile karşılaştır.', a='3,2² = 10,24 > 10. Demek ki 3,2 > √10.'),
  dict(q='−√2, −1,5, 0 ve √3 sayıları küçükten büyüğe nasıl sıralanır?', s=['−1,5 < −√2 < 0 < √3', '−√2 < −1,5 < 0 < √3', '−1,5 < 0 < −√2 < √3', '−√2 < −1,5 < √3 < 0'], d=0,
       n=['', 'Negatiflerde sayının kendisine bakmış: 1,41 < 1,5 diye −√2\'yi daha küçük sanmış; oysa −1,5 daha uzaktır.', '0\'ı negatiflerden önce koymuş.', 'Pozitif √3\'ü 0\'dan küçük sanmış.'],
       i='Yaklaşık değerler: √2 ≈ 1,41 ve √3 ≈ 1,73.', a='−1,5 < −1,41… < 0 < 1,73…')]))

# ---------------------------------------------------------------- h8
H.append(dict(id='h8', kisa='Sayı aralıkları', ad='Gerçek sayı aralıkları', sinif='8',
 anlatim='''<p>İki sayı arasındaki tüm gerçek sayıları <strong>aralık</strong> olarak yazarız:</p>
<ul>
<li><strong>Açık aralık</strong> (a, b): a ve b dahil değil. Eşitsizlik: a &lt; x &lt; b. Sayı doğrusunda uçlar içi <em>boş</em> noktayla gösterilir.</li>
<li><strong>Kapalı aralık</strong> [a, b]: a ve b dahil. a ≤ x ≤ b. Uçlar içi <em>dolu</em> noktadır.</li>
<li><strong>Yarı açık</strong> [a, b) ya da (a, b]: bir ucu dahil, diğeri değil.</li>
</ul>
<p>Sınırsız aralıklar: x &gt; 2 için (2, ∞). Sonsuz bir sayı olmadığından yanında hep açık parantez kullanılır.</p>''',
 dene='''  <div class="dene" id="deneAralik">
    <h3>Dokun ve dene: Aralığı kur</h3>
    <svg class="cizim" id="arSvg" viewBox="0 0 560 120" role="img" aria-label="Sayı doğrusunda seçilen aralık. Sonuç aşağıda yazıyla da verilir."></svg>
    <div class="kayd"><label for="arA">Sol uç a: <b id="arAv">-2</b></label><input type="range" id="arA" min="-6" max="5" step="1" value="-2"></div>
    <div class="kayd"><label for="arB">Sağ uç b: <b id="arBv">3</b></label><input type="range" id="arB" min="-5" max="6" step="1" value="3"></div>
    <div class="satir" role="group" aria-label="Uçlar">
      <button type="button" class="btn" id="arAd" aria-pressed="true">a dahil</button>
      <button type="button" class="btn" id="arBd" aria-pressed="false">b dahil</button>
    </div>
    <p id="arOz" aria-live="polite"></p>
  </div>''',
 ornek='−3 ≤ x &lt; 5 aralığı [−3, 5) biçiminde yazılır. −3 dahildir (köşeli parantez), 5 dahil değildir (yuvarlak parantez).',
 cozum='<p><strong>Soru:</strong> [−2, 3) aralığında kaç tam sayı vardır?</p><p>−2 dahil, 3 dahil değil: −2, −1, 0, 1, 2. <strong>Cevap: 5 tam sayı.</strong></p>',
 yanilgi='"(2, 5) aralığında 2 ve 5 de vardır." Hayır; yuvarlak parantez "bu uç dahil değil" demektir. Köşeli parantez uç noktayı da kapsar. Aralıkta 2,0001 ve 4,9999 var ama 2 ve 5 yok.',
 yokla=[
  dict(q='x > 2 eşitsizliğinin aralık gösterimi hangisidir?', s=['[2, ∞)', '(2, ∞)', '(−∞, 2)'], d=1, i='2 dahil mi? ∞ yanına köşeli mi yuvarlak mı?', a='2 dahil değildir ve ∞ bir sayı değildir: (2, ∞).'),
  dict(q='[1, 4] aralığında kaç doğal sayı vardır?', s=['2', '3', '4'], d=2, i='Köşeli parantez uçları da içerir.', a='1, 2, 3, 4: dört doğal sayı.')],
 sorular=[
  dict(q='−3 ≤ x < 4 eşitsizliğinin aralık gösterimi hangisidir?', s=['[−3, 4)', '(−3, 4]', '(−3, 4)', '[−3, 4]'], d=0,
       n=['', 'Uçların dahil olma durumlarını ters yazmış.', 'Sol ucun dahil olduğunu (≤) görmemiş.', 'Sağ ucun dahil olmadığını (&lt;) görmemiş.'],
       i='≤ ucu dahil eder (köşeli), &lt; ucu dahil etmez (yuvarlak).', a='−3 dahil → [ ; 4 dahil değil → ). Yani [−3, 4).'),
  dict(q='(−2, 3] aralığında kaç tam sayı vardır?', s=['5', '4', '6', '3'], d=0,
       n=['', '3\'ün dahil olduğunu atlamış (−1, 0, 1, 2 saymış).', '−2\'yi de saymış; oysa yuvarlak parantez onu dışarıda bırakır.', 'Yalnız pozitifleri (1, 2, 3) saymış.'],
       i='Önce −2 dahil mi, 3 dahil mi karar ver; sonra tam sayıları tek tek yaz.', a='−2 dahil değil, 3 dahil: −1, 0, 1, 2, 3. Toplam 5.'),
  dict(q='Bir sayı doğrusunda 1 noktası içi boş, 5 noktası içi dolu işaretlenmiş ve ikisi arası boyanmıştır. Bu aralık hangisidir?', s=['[1, 5)', '(1, 5]', '[1, 5]', '(1, 5)'], d=1,
       n=['Boş ve dolu noktaları ters yorumlamış.', '', 'İki ucu da dahil sanmış; 1 içi boş olduğu için dahil değil.', 'İki ucu da dışarıda sanmış; 5 içi dolu olduğu için dahildir.'],
       i='İçi boş nokta o sayıyı dışarıda bırakır, içi dolu nokta dahil eder.', a='1 dahil değil (boş) → ( ; 5 dahil (dolu) → ]. Yani (1, 5].')]))

U['halkalar'] = H

# ------------------------------------------------------------- etkileşim JS (keşif)
U['ekjs'] = r"""
/* ---- h2: üs gösterici ---- */
(function(){
  var t=$('#usT'),n=$('#usN');if(!t)return;
  function ciz(){
    var a=+t.value,k=+n.value;
    $('#usTv').textContent=String(a).replace('-','−');$('#usNv').textContent=String(k).replace('-','−');
    var A=a<0?'(−'+(-a)+')':''+a;
    var acil,deg;
    if(a===0&&k<=0){acil='0<sup>'+k+'</sup> tanımsızdır';deg='Taban 0 iken üs 0 ya da negatif olamaz.';}
    else if(k===0){acil=A+'<sup>0</sup> = 1';deg='Sıfırdan farklı her sayının sıfırıncı kuvveti 1\'dir.';}
    else if(k>0){
      var f=[];for(var i=0;i<k;i++)f.push(A);var v=Math.pow(a,k);
      acil=A+'<sup>'+k+'</sup> = '+f.join(' × ')+' = '+v;
      deg=(a<0?(k%2===0?'Negatif taban, çift üs: sonuç pozitif.':'Negatif taban, tek üs: sonuç negatif.'):'Taban pozitif: sonuç pozitif.');
    }else{
      var p=-k,pv=Math.pow(a,p);
      acil=A+'<sup>'+k+'</sup> = 1 / '+A+'<sup>'+p+'</sup> = 1 / '+pv+(pv<0?' = −1/'+(-pv):'');
      deg='Negatif üs: sonuç, pozitif üslünün <strong>tersidir</strong>.';
    }
    $('#usAcil').innerHTML=acil.replace(/-(\d)/g,'−$1');$('#usDeger').innerHTML=deg;
  }
  t.addEventListener('input',ciz);n.addEventListener('input',ciz);ciz();
})();
/* ---- h3: üs kuralı sınayıcı ---- */
(function(){
  var T=$('#kT'),M=$('#kM'),N=$('#kN');if(!T)return;var op='c';
  function ciz(){
    var b=+T.value,m=+M.value,n=+N.value;
    $('#kTv').textContent=b;$('#kMv').textContent=m;$('#kNv').textContent=n;
    var sol,sag,ok,bm=Math.pow(b,m),bn=Math.pow(b,n);
    function B(e){return b+'<sup>'+e+'</sup>'}
    if(op==='c'){
      sol=B(m)+' · '+B(n)+' = '+bm+' · '+bn+' = '+(bm*bn);
      sag='Kural: '+B(m+'+'+n)+' = '+B(m+n)+' = '+Math.pow(b,m+n);ok=bm*bn===Math.pow(b,m+n);
    }else if(op==='b'){
      sol=B(m)+' ÷ '+B(n)+' = '+bm+' ÷ '+bn+' = '+(bm/bn<1?'1/'+(bn/bm):bm/bn);
      var d=m-n;sag='Kural: '+B(m+'−'+n)+' = '+B(d)+' = '+(d>=0?Math.pow(b,d):'1/'+Math.pow(b,-d));ok=true;
    }else{
      sol='('+B(m)+')<sup>'+n+'</sup> = '+bm+' üssü '+n+' = '+Math.pow(bm,n);
      sag='Kural: '+B(m+'·'+n)+' = '+B(m*n)+' = '+Math.pow(b,m*n);ok=Math.pow(bm,n)===Math.pow(b,m*n);
    }
    $('#kSol').innerHTML='Açarak: '+sol;$('#kSag').innerHTML=sag;
    $('#kSon').textContent=ok?'İki sonuç aynı ✓':'Sonuçlar farklı';
  }
  [T,M,N].forEach(function(e){e.addEventListener('input',ciz)});
  $$('[data-kop]').forEach(function(bt){bt.addEventListener('click',function(){op=bt.getAttribute('data-kop');$$('[data-kop]').forEach(function(x){x.setAttribute('aria-pressed',x===bt?'true':'false')});ciz()})});
  ciz();
})();
/* ---- h5: karekök sayı doğrusu ---- */
(function(){
  var sl=$('#kokN'),svg=$('#kokSvg');if(!sl)return;
  var X0=30,DX=55,Y=80;
  function x(v){return X0+v*DX}
  function ciz(){
    var n=+sl.value;$('#kokNv').textContent=n;
    svg.innerHTML='';
    el('line',{x1:X0-10,y1:Y,x2:x(9)+10,y2:Y,stroke:'var(--metin)','stroke-width':2},svg);
    for(var i=0;i<=9;i++){
      el('line',{x1:x(i),y1:Y-8,x2:x(i),y2:Y+8,stroke:'var(--metin)','stroke-width':2},svg);
      var t=el('text',{x:x(i),y:Y+32,'text-anchor':'middle','font-size':18},svg);t.textContent=i;
    }
    var r=Math.sqrt(n),k=Math.floor(r);
    el('line',{x1:x(k),y1:Y,x2:x(r),y2:Y,stroke:'var(--ana)','stroke-width':6,'stroke-linecap':'round'},svg);
    el('circle',{cx:x(r),cy:Y,r:9,fill:'var(--yanlis)',stroke:'var(--metin)','stroke-width':1.5},svg);
    var u=el('text',{x:x(r),y:Y-22,'text-anchor':'middle','font-size':18,'font-weight':700},svg);u.textContent='√'+n;
    var tam=(k*k===n);
    $('#kokOz').innerHTML=tam?('<b>'+n+' bir tam karedir:</b> √'+n+' = '+k+'.'):
      ('<b>'+k+'</b>² = '+(k*k)+' &lt; '+n+' &lt; '+((k+1)*(k+1))+' = <b>'+(k+1)+'</b>². Bu yüzden <b>'+k+' &lt; √'+n+' &lt; '+(k+1)+'</b>. Yaklaşık değeri '+sayi(r,2)+'.');
  }
  sl.addEventListener('input',ciz);ciz();
})();
/* ---- h8: aralık kurucu ---- */
(function(){
  var A=$('#arA'),B=$('#arB'),svg=$('#arSvg');if(!A)return;
  var da=true,db=false;
  var X0=30,DX=42,Y=60;
  function x(v){return X0+(v+6)*DX}
  function ciz(){
    var a=+A.value,b=+B.value;
    if(b<=a){b=a+1;B.value=b}
    $('#arAv').textContent=String(a).replace('-','−');$('#arBv').textContent=String(b).replace('-','−');
    $('#arAd').setAttribute('aria-pressed',da?'true':'false');$('#arBd').setAttribute('aria-pressed',db?'true':'false');
    $('#arAd').textContent=da?'a dahil':'a dahil değil';$('#arBd').textContent=db?'b dahil':'b dahil değil';
    svg.innerHTML='';
    el('line',{x1:X0-12,y1:Y,x2:x(6)+12,y2:Y,stroke:'var(--metin)','stroke-width':2},svg);
    for(var i=-6;i<=6;i++){
      el('line',{x1:x(i),y1:Y-6,x2:x(i),y2:Y+6,stroke:'var(--metin)','stroke-width':2},svg);
      var t=el('text',{x:x(i),y:Y+30,'text-anchor':'middle','font-size':16},svg);t.textContent=i;
    }
    el('line',{x1:x(a),y1:Y,x2:x(b),y2:Y,stroke:'var(--ana)','stroke-width':8},svg);
    el('circle',{cx:x(a),cy:Y,r:8,fill:da?'var(--ana)':'var(--yuzey)',stroke:'var(--ana)','stroke-width':3},svg);
    el('circle',{cx:x(b),cy:Y,r:8,fill:db?'var(--ana)':'var(--yuzey)',stroke:'var(--ana)','stroke-width':3},svg);
    var not=(da?'[':'(')+a+', '+b+(db?']':')');
    var esit=a+' '+(da?'≤':'&lt;')+' x '+(db?'≤':'&lt;')+' '+b;
    var tam=[];for(var v=a;v<=b;v++){if((v===a&&!da)||(v===b&&!db))continue;tam.push(v)}
    $('#arOz').innerHTML='Aralık gösterimi: <b>'+not.replace('-','−')+'</b> · Eşitsizlik: <b>'+esit.replace(/-/g,'−')+'</b><br>İçindeki tam sayılar: '+(tam.length?tam.join(', ').replace(/-/g,'−')+' ('+tam.length+' tane)':'yok');
  }
  A.addEventListener('input',ciz);B.addEventListener('input',ciz);
  $('#arAd').addEventListener('click',function(){da=!da;ciz()});$('#arBd').addEventListener('click',function(){db=!db;ciz()});
  ciz();
})();
"""

U['kaynak']='https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/472'
U['kazanim']=[('MAT.8.1.1','Farklı bağlamlardaki üslü ifadelere, özelliklerine ve üslü ifadelerle yapılan işlemlere ilişkin çıkarım yapabilme'),
 ('MAT.8.1.2','Karşılaştığı problem durumlarında kareköklü ifadeler ile ilgili muhakeme yapabilme'),
 ('MAT.8.1.3','Sayıların rasyonel ya da irrasyonelliğini değerlendirebilme'),
 ('MAT.8.1.4','Gerçek sayıları ve aralıklarını sayı doğrusunda yorumlayabilme')]
for h,y in zip(U['halkalar'],[
 'Payda büyükse kesir büyüktür; negatif sayılarda "büyük görünen" büyüktür sanmak',
 '2^3 = 2×3 sanmak; (−2)^2 = −4 sanmak; sıfırıncı üssü 0 sanmak',
 'Aynı tabanlı çarpmada üsleri çarpmak (2^3·2^4 = 2^12); tabanları çarpmak',
 'Karekökü ikiye bölmek (√16 = 8); √(a+b) = √a + √b sanmak',
 'Karekökü ikiye bölerek yaklaşık değer bulmak (√40 ≈ 20)',
 'Karekök işaretli her sayıyı irrasyonel; çok basamaklıyı irrasyonel sanmak',
 'Sayı doğrusunda irrasyonel sayılara yer olmadığını sanmak; negatiflerde sıralamayı ters yapmak',
 'Yuvarlak parantezde uç noktanın da aralıkta olduğunu sanmak']):
    h['yan_kisa']=y
U['kontrol_teshis']=['Soruların tek doğru cevabı iki kez elle kontrol edildi; yine de öğretmen kontrolü gerekir.','Teşhis, halka başına 3 soruyla çalışır; tek soruluk şans/dikkat hataları üçüncü soruyla dengelenir ama %100 güvenilir değildir.','"Yanılgı notları" öğrencinin seçtiği yanlış şıkka göre otomatik gösterilir; dil ve içerik öğretmenle gözden geçirilmeli.']
