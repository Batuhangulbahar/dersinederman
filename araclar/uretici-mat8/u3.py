# -*- coding: utf-8 -*-
U = dict(no=3, tema='Geometrik Şekiller', kod='MAT.8.3.1–MAT.8.3.6', basla=3)
H = []

def widget(p, baslik, aciklama, acik):
    return f'''  <div class="dene" id="dene{p.upper()}">
    <h3>{baslik}</h3>
    <p>{aciklama}</p>
    <svg class="cizim" id="{p}Svg" viewBox="0 0 400 290" role="img" aria-label="Kenar uzunlukları kaydırıcılarla seçilen üçgen. Üçgen kurulabiliyorsa çizilir. Sonuç aşağıda yazıyla da verilir."></svg>
    <div class="kayd"><label for="{p}A">a = |BC|: <b id="{p}Av">5</b> cm</label><input type="range" id="{p}A" min="1" max="10" step="1" value="5"></div>
    <div class="kayd"><label for="{p}B">b = |AC|: <b id="{p}Bv">6</b> cm</label><input type="range" id="{p}B" min="1" max="10" step="1" value="6"></div>
    <div class="kayd"><label for="{p}C">c = |AB|: <b id="{p}Cv">7</b> cm</label><input type="range" id="{p}C" min="1" max="10" step="1" value="7"></div>
    <p id="{p}Oz" aria-live="polite"></p>
    <p class="not">{acik}</p>
  </div>'''

# ---------------------------------------------------------------- h1
H.append(dict(id='h1', kisa='Üçgenin elemanları', ad='Üçgenin elemanları ve iç açıları toplamı', sinif='5–7',
 anlatim='''<p>Üçgenin 3 <strong>kenarı</strong>, 3 <strong>köşesi</strong> ve 3 <strong>iç açısı</strong> vardır. Bir üçgenin iç açılarının ölçüleri toplamı her zaman <strong>180°</strong>\'dir.</p>
<p>Açılarına göre: <strong>dar açılı</strong> (üç açı da 90°\'den küçük), <strong>dik açılı</strong> (bir açısı 90°), <strong>geniş açılı</strong> (bir açısı 90°\'den büyük). Kenarlarına göre: <strong>eşkenar</strong> (3 kenar eşit), <strong>ikizkenar</strong> (2 kenar eşit), <strong>çeşitkenar</strong> (hiçbiri eşit değil).</p>
<p>Bir üçgende en fazla bir dik ya da bir geniş açı olabilir (aksi hâlde toplam 180°\'yi aşardı).</p>''',
 ornek='Bir üçgenin iki açısı 60° ve 70° ise üçüncü açısı 180° − (60° + 70°) = 50°\'dir.',
 cozum='<p><strong>Soru:</strong> Bir üçgenin açıları x, 2x ve 3x ise x kaç derecedir?</p><p>x + 2x + 3x = 180° → 6x = 180° → x = 30°. Açılar 30°, 60° ve 90°; üçgen dik üçgendir. <strong>Cevap: 30°.</strong></p>',
 yanilgi='"Üçgenin iç açıları toplamı 360°\'dir." Hayır; 360°, dörtgenin iç açıları toplamıdır. Üçgende 180°\'dir. Bir de "geniş açılı üçgenin iki geniş açısı olabilir" yanlıştır; iki geniş açının toplamı zaten 180°\'den büyük olur.',
 yokla=[
  dict(q='Açıları 90° ve 45° olan bir üçgenin üçüncü açısı kaç derecedir?', s=['45°', '135°', '90°'], d=0, i='Toplam 180°.', a='180° − 90° − 45° = 45°.'),
  dict(q='Açıları 40°, 50° ve 90° olan üçgen nasıl bir üçgendir?', s=['Dar açılı', 'Dik açılı', 'Geniş açılı'], d=1, i='Bir açısı 90°.', a='Bir açısı 90° olduğundan dik açılı üçgendir.')],
 sorular=[
  dict(q='İki iç açısı 50° ve 60° olan üçgenin üçüncü açısı kaç derecedir?', s=['70°', '110°', '130°', '120°'], d=0,
       n=['', 'İki açıyı toplayıp bırakmış (180° ile çıkarmayı unutmuş).', '180° − 50° yapmış, 60°\'yi çıkarmayı unutmuş.', '360° − 240° gibi karıştırmış; üçgende toplam 180°\'dir.'],
       i='180°\'den bildiğin iki açıyı çıkar.', a='180° − (50° + 60°) = 70°.'),
  dict(q='Bir üçgenin iç açıları x, 2x ve 3x ise x kaç derecedir?', s=['30°', '60°', '20°', '36°'], d=0,
       n=['', '3x = 180° alıp x = 60° bulmuş.', '6x = 120° almış.', '5x = 180° hesaplamış (2x ve 3x\'i yanlış toplamış).'],
       i='Açıların toplamı 180°.', a='6x = 180° → x = 30°.'),
  dict(q='İki iç açısı 40° ve 50° olan üçgen için hangisi doğrudur?', s=['Dik üçgendir.', 'Dar açılı üçgendir.', 'Geniş açılı üçgendir.', 'Eşkenar üçgendir.'], d=0,
       n=['', 'Üçüncü açıyı hesaplamamış: 180° − 90° = 90° çıkar, dar değil.', 'Üçüncü açının 90°\'den büyük olduğunu sanmış.', 'Eşkenarda her açı 60° olur.'],
       i='Üçüncü açıyı bul.', a='Üçüncü açı 180° − 90° = 90°; üçgen dik üçgendir.')]))

# ---------------------------------------------------------------- h2
H.append(dict(id='h2', kisa='Açı-kenar ilişkisi', ad='Üçgende açı-kenar ilişkisi', sinif='8',
 anlatim='''<p>Bir üçgende <strong>büyük açının karşısındaki kenar daha uzundur</strong>. Tersi de doğrudur: <strong>uzun kenarın karşısındaki açı daha büyüktür</strong>. En büyük açının karşısında en uzun kenar, en küçük açının karşısında en kısa kenar bulunur.</p>
<p>"Karşısındaki" önemlidir: A açısının karşısındaki kenar |BC|, B açısının karşısındaki kenar |AC|, C açısının karşısındaki kenar |AB|\'dir.</p>
<p>İki kenar eşitse karşılarındaki açılar da eşittir (ikizkenar üçgen).</p>''',
 ornek='m(A) = 80°, m(B) = 60°, m(C) = 40° ise en uzun kenar A\'nın karşısındaki |BC|, en kısa kenar C\'nin karşısındaki |AB|\'dir: |AB| &lt; |AC| &lt; |BC|.',
 cozum='<p><strong>Soru:</strong> ABC üçgeninde |AB| = 5, |BC| = 8, |AC| = 7 ise açıları büyükten küçüğe sıralayın.</p><p>|BC| = 8 en uzun, karşısında A açısı var. |AC| = 7, karşısında B. |AB| = 5, karşısında C. <strong>Cevap: m(A) &gt; m(B) &gt; m(C).</strong></p>',
 yanilgi='"A açısının yanındaki kenarlar uzunsa A açısı büyüktür." Hayır; kenarı değil, açının <em>karşısındaki</em> kenarı karşılaştır. Bir de "açı büyüdükçe karşısındaki kenar kısalır" yanlıştır; açı büyüdükçe karşısındaki kenar uzar.',
 yokla=[
  dict(q='m(A) = 70°, m(B) = 50°, m(C) = 60° ise hangi kenar en kısadır?', s=['|AC| (B\'nin karşısı)', '|AB| (C\'nin karşısı)', '|BC| (A\'nın karşısı)'], d=0, i='En küçük açı hangisi?', a='En küçük açı B (50°); karşısındaki |AC| en kısa kenardır.'),
  dict(q='Bir üçgende en uzun kenarın karşısındaki açı için hangisi doğrudur?', s=['En küçük açıdır', 'En büyük açıdır', 'Daima 90°\'dir'], d=1, i='Büyük açı karşısında uzun kenar.', a='En uzun kenar, en büyük açının karşısındadır.')],
 sorular=[
  dict(q='ABC üçgeninde m(A) = 70°, m(B) = 60°, m(C) = 50° ise en uzun kenar hangisidir?', s=['|BC|', '|AC|', '|AB|', 'Hepsi eşittir'], d=0,
       n=['', '|AC|, B açısının karşısındaki kenardır (60°); en büyük açı A\'dır.', '|AB|, en küçük açının (C) karşısındadır; en kısa kenardır.', 'Açılar eşit olmadığından kenarlar da eşit değildir.'],
       i='En büyük açının karşısındaki kenar.', a='En büyük açı A (70°). Karşısındaki |BC| en uzun kenardır.'),
  dict(q='ABC üçgeninde |AB| = 7, |BC| = 9, |AC| = 5 ise en büyük açı hangisidir?', s=['A açısı', 'B açısı', 'C açısı', 'Hepsi eşit'], d=0,
       n=['', '|AB| ve |BC| B\'nin yanındaki kenarlardır; karşısındaki kenarı (|AC| = 5) en kısadır.', 'C\'nin karşısı |AB| = 7\'dir; en uzun değil.', 'Kenarlar eşit değildir.'],
       i='En uzun kenarın karşısındaki açı en büyüktür. 9 cm olan kenar hangi açının karşısı?', a='En uzun kenar |BC| = 9. Karşısındaki A açısı en büyüktür.'),
  dict(q='Aşağıdaki ifadelerden hangisi doğrudur?', s=['Eşit uzunluktaki kenarların karşısındaki açılar eşittir.', 'En kısa kenarın karşısında en büyük açı bulunur.', 'Açı büyüdükçe karşısındaki kenar kısalır.', 'Dik açının karşısındaki kenar en kısadır.'], d=0,
       n=['', 'En kısa kenarın karşısında en küçük açı bulunur.', 'Açı büyüdükçe karşısındaki kenar uzar.', 'Dik açı en büyük açıdır, karşısındaki kenar en uzundur.'],
       i='Büyük açı ↔ uzun kenar.', a='Eşit kenarların karşısındaki açılar eşittir (ikizkenar üçgen).')]))

# ---------------------------------------------------------------- h3
H.append(dict(id='h3', kisa='Üçgen eşitsizliği', ad='Üçgen eşitsizliği', sinif='8',
 anlatim='''<p>Her üç doğru parçası bir üçgen oluşturmaz. Üçgen kurulabilmesi için <strong>iki kenarın toplamı üçüncü kenardan büyük</strong> olmalıdır. Kenarlar a, b, c ise:</p>
<p><strong>|b − c| &lt; a &lt; b + c</strong></p>
<p>Kısaca: en uzun kenar, diğer ikisinin toplamından küçük olmalıdır. Toplam eşit çıkarsa parçalar bir doğru üzerine yatar, üçgen oluşmaz.</p>''',
 dene=widget('e', 'Dokun ve dene: Üçgen kurulur mu?', 'Üç kenar uzunluğu seç. İki kısa kenar buluşabiliyorsa üçgen çizilir. Kesikli yaylar, A ve B köşelerinden b ve a yarıçaplı çemberlerdir; kesiştikleri yer C köşesidir.', 'Eşitlik durumunda (toplam = en uzun kenar) yaylar birbirine teğet olur ve üçgen yassılaşıp bir doğru parçasına dönüşür.'),
 ornek='3, 4 ve 6 cm ile üçgen kurulur: 3 + 4 = 7 &gt; 6. 3, 4 ve 8 cm ile kurulamaz: 3 + 4 = 7 &lt; 8.',
 cozum='<p><strong>Soru:</strong> Bir üçgenin iki kenarı 7 cm ve 12 cm\'dir. Üçüncü kenar tam sayı ise en çok kaç cm olabilir?</p><p>|12 − 7| &lt; x &lt; 12 + 7 → 5 &lt; x &lt; 19. x tam sayı, en büyüğü 18. <strong>Cevap: 18 cm.</strong></p>',
 yanilgi='"Toplam eşit olsa da üçgen oluşur." Hayır; 3, 4, 7 cm ile üçgen kurulmaz (parçalar tek doğrunun üstüne yatar). Eşitlik değil, <em>kesin büyüklük</em> gerekir. Bir de yalnız iki kenara bakıp üçüncüyü denemeden "olur" demek yanlıştır; en uzun kenar kontrol edilmelidir.',
 yokla=[
  dict(q='Hangi üç uzunluk (cm) bir üçgenin kenarları olabilir?', s=['2, 3, 6', '4, 5, 8', '1, 2, 4'], d=1, i='İki kısa kenarın toplamı en uzundan büyük mü?', a='4 + 5 = 9 > 8 → üçgen kurulur. Diğerlerinde toplam kısa kalır.'),
  dict(q='İki kenarı 3 cm ve 8 cm olan üçgenin üçüncü kenarı hangi aralıktadır?', s=['5 < x < 11', '3 < x < 8', '0 < x < 11'], d=0, i='|8 − 3| < x < 8 + 3.', a='5 < x < 11.')],
 sorular=[
  dict(q='Aşağıdaki uzunluklardan (cm) hangileri bir üçgenin kenar uzunlukları olabilir?', s=['3, 4, 8', '5, 5, 11', '6, 8, 13', '2, 3, 6'], d=2,
       n=['3 + 4 = 7 olup 8\'den küçüktür.', '5 + 5 = 10 olup 11\'den küçüktür.', '', '2 + 3 = 5 olup 6\'dan küçüktür.'],
       i='En uzun kenarı seç ve diğer ikisinin toplamıyla karşılaştır.', a='6 + 8 = 14 > 13 ve 13 − 8 = 5 < 6. Üçgen kurulur.'),
  dict(q='Bir üçgenin iki kenarı 7 cm ve 12 cm\'dir. Üçüncü kenar tam sayı ise en çok kaç cm olabilir?', s=['18', '19', '5', '6'], d=0,
       n=['', 'Toplam 19 olduğunda üçgen yassılaşır; eşitlik dahil değil.', 'En küçük sınır 12 − 7 = 5\'tir ve dahil değil; ayrıca "en çok" soruluyor.', 'Alt sınırdaki en küçük tam sayıyı bulmuş (6); "en çok" soruluyor.'],
       i='|12 − 7| < x < 12 + 7.', a='5 < x < 19. En büyük tam sayı 18.'),
  dict(q='Bir üçgenin kenar uzunlukları 4 cm, 9 cm ve x cm\'dir. x tam sayı ise x kaç farklı değer alabilir?', s=['7', '8', '9', '6'], d=0,
       n=['', 'Sınırlardan yalnız birini dahil etmiş.', 'Sınırları (5 ve 13) de saymış.', 'Aralıktaki tam sayıları eksik saymış.'],
       i='5 < x < 13 aralığındaki tam sayıları say.', a='|9 − 4| = 5 < x < 13 = 9 + 4. x = 6, 7, 8, 9, 10, 11, 12 → 7 değer.')]))

# ---------------------------------------------------------------- h4
H.append(dict(id='h4', kisa='Eşlik', ad='Üçgenlerde eşlik', sinif='8',
 anlatim='''<p>Biri diğerinin üzerine tam olarak oturan iki üçgene <strong>eş üçgenler</strong> denir (sembol: ≅). Eş üçgenlerde karşılık gelen kenarlar ve açılar eşittir.</p>
<p>İki üçgenin eş olduğunu anlamak için bütün elemanları (3 kenar + 3 açı) ölçmek gerekmez. Şu bilgiler <strong>yeterlidir</strong>:</p>
<ul>
<li><strong>KKK:</strong> Üç kenar sırasıyla eşit.</li>
<li><strong>KAK:</strong> İki kenar ve <em>aralarındaki</em> açı sırasıyla eşit.</li>
<li><strong>AKA:</strong> İki açı ve bu açıların <em>arasındaki</em> kenar sırasıyla eşit.</li>
</ul>
<p>Üç açının eşit olması yetmez (AAA): aynı açılara sahip farklı büyüklükte üçgenler çizebilirsin; bunlar <em>benzer</em> olur, eş olmaz.</p>''',
 ornek='ABC ve DEF üçgenlerinde |AB| = |DE| = 5, |BC| = |EF| = 7, |AC| = |DF| = 6 ise üç kenar eşit olduğundan (KKK) üçgenler eştir.',
 cozum='<p><strong>Soru:</strong> ABC ≅ DEF, m(A) = 40°, m(B) = 60° ise m(F) kaçtır?</p><p>Köşeler sırasıyla karşılık gelir: A ↔ D, B ↔ E, C ↔ F. m(C) = 180° − 40° − 60° = 80°. Eş olduğundan m(F) = m(C) = 80°. <strong>Cevap: 80°.</strong></p>',
 yanilgi='"Üç açısı eşit olan iki üçgen eştir." Hayır; küçük ve büyük bir eşkenar üçgenin açıları da eşittir ama üçgenler eş değildir. Bir de "iki kenar ve bir açı eşitse eştir" tam doğru değildir: açı <em>iki kenarın arasındaki</em> açı olmalıdır (KAK).',
 kontrol=['Eşlik koşullarının adları (KKK, KAK, AKA) ve "KKA/AAK" durumunun ele alınma biçimi; TYMM metni yalnız "bilinmesi yeterli elemanlar" diyor, ders kitabındaki koşul listesiyle eşleştirilmeli (AAK koşulu bu taslakta yer almadı).'],
 yokla=[
  dict(q='Hangisi iki üçgenin eş olduğunu garanti eder?', s=['Üç açı sırasıyla eşit', 'Üç kenar sırasıyla eşit', 'Yalnız bir kenar eşit'], d=1, i='KKK.', a='Üç kenar sırasıyla eşitse (KKK) üçgenler eştir.'),
  dict(q='ABC ≅ DEF ise |BC| hangi kenara eşittir?', s=['|EF|', '|DE|', '|DF|'], d=0, i='B ↔ E, C ↔ F.', a='B ve C köşeleri E ve F\'ye karşılık geldiğinden |BC| = |EF|.')],
 sorular=[
  dict(q='Aşağıdaki bilgilerden hangisi iki üçgenin eş olduğunu garanti eder?', s=['Üç açının ölçüleri sırasıyla eşit', 'İki kenar ve aralarındaki açı sırasıyla eşit', 'İki kenar ve birinin karşısındaki açı sırasıyla eşit', 'Yalnızca bir kenar ve bir açı sırasıyla eşit'], d=1,
       n=['AAA, benzerlik verir; eşlik vermez.', '', 'Açı iki kenarın <em>arasında</em> değil; bu bilgi tek başına eşliği garanti etmez.', 'Bir kenar ve bir açı üçgeni belirlemeye yetmez.'],
       i='Açı iki kenarın tam arasında olmalı.', a='KAK: İki kenar ve aralarındaki açı eşit ise üçgenler eştir.'),
  dict(q='ABC ve DEF üçgenlerinde |AB| = |DE| = 5, |BC| = |EF| = 7 ve |AC| = |DF| = 6 ise ne söylenebilir?', s=['Üçgenler eştir (KKK).', 'Açılar bilinmediği için eşlik söylenemez.', 'Üçgenler yalnızca benzerdir.', 'Bilgi yetersizdir.'], d=0,
       n=['', 'Üç kenar eşitse açıları ölçmeye gerek yoktur.', 'Kenarlar eşit olduğundan oran 1\'dir; üçgenler eştir.', 'Üç kenarın eşitliği eşlik için yeterlidir.'],
       i='Üç kenar sırasıyla eşit.', a='KKK koşulu sağlanır; ABC ≅ DEF.'),
  dict(q='ABC ≅ DEF, m(A) = 40° ve m(B) = 60° ise m(F) kaç derecedir?', s=['80°', '60°', '40°', '100°'], d=0,
       n=['', 'F\'yi B\'nin karşılığı sanmış (B ↔ E, C ↔ F).', 'F\'yi A\'nın karşılığı sanmış.', '180° − 80° yaparak yanlış hesaplamış.'],
       i='F, hangi köşeye karşılık gelir? Önce m(C)\'yi bul.', a='m(C) = 180° − 40° − 60° = 80° ve F ↔ C olduğundan m(F) = 80°.')]))

# ---------------------------------------------------------------- h5
H.append(dict(id='h5', kisa='Benzerlik', ad='Üçgenlerde benzerlik', sinif='8',
 anlatim='''<p>Şekilleri aynı ama boyutları farklı olabilen üçgenlere <strong>benzer üçgenler</strong> denir (sembol: ∼). Benzer üçgenlerde karşılık gelen açılar eşittir ve karşılık gelen kenarların oranı sabittir (<strong>benzerlik oranı</strong>).</p>
<p>Benzer olduklarını anlamak için şunlar yeterlidir:</p>
<ul>
<li><strong>AA:</strong> İki açı sırasıyla eşit (üçüncü açı da otomatik eşit olur).</li>
<li><strong>KKK:</strong> Üç kenarın oranları eşit.</li>
<li><strong>KAK:</strong> İki kenarın oranı eşit ve aralarındaki açı eşit.</li>
</ul>
<p>Benzerlik oranı k ise çevreler de k oranında olur.</p>''',
 ornek='ABC ∼ DEF, |AB| = 6, |DE| = 9 ise benzerlik oranı {9|6} = 1,5. |BC| = 8 ise |EF| = 8 · 1,5 = 12.',
 cozum='<p><strong>Soru:</strong> ABC ∼ DEF; |AB| = 6, |DE| = 9, |BC| = 8 ise |EF| kaçtır?</p><p>Benzerlik oranı {9|6} = {3|2}. Karşılık gelen kenarlar da aynı oranda olduğundan |EF| = 8 · {3|2} = 12. <strong>Cevap: 12.</strong></p>',
 yanilgi='"Benzer üçgenlerde kenarlar arasındaki fark sabittir (9 − 6 = 3, o hâlde |EF| = 8 + 3)." Hayır; sabit olan <em>oran</em>dır, fark değil. Bir de "benzer üçgenler eştir" yanlıştır; eş üçgenler benzerdir (oran 1) ama benzer üçgenlerin eş olması gerekmez.',
 kontrol=['"Çevrelerin oranı benzerlik oranına eşittir" bilgisi programın bu ünitesinde var mı kontrol et (alan oranı bu taslakta yok). Benzerlik koşulları AA, KKK, KAK olarak yazıldı.'],
 yokla=[
  dict(q='İki üçgenin ikişer açısı sırasıyla eşit ise üçgenler için ne söylenir?', s=['Benzerdir (AA)', 'Eştir', 'Hiçbir şey söylenemez'], d=0, i='Üçüncü açı da eşit çıkar.', a='AA koşuluyla benzerdir.'),
  dict(q='Benzerlik oranı 2 olan iki üçgenden küçüğünün bir kenarı 5 ise büyüğünün karşılık gelen kenarı kaçtır?', s=['10', '7', '2,5'], d=0, i='Oran 2: büyük = 2 · küçük.', a='5 · 2 = 10.')],
 sorular=[
  dict(q='ABC ∼ DEF; |AB| = 6, |DE| = 9 ve |BC| = 8 ise |EF| kaçtır?', s=['12', '11', '{16|3}', '17'], d=0,
       n=['', 'Kenar farkını (9 − 6 = 3) ekleyerek 8 + 3 yapmış; sabit olan oran, fark değildir.', 'Oranı ters kullanmış (8 · {6|9}).', 'İki kenarı toplamış (8 + 9).'],
       i='Önce DE kenarının AB kenarına oranını bul; sonra BC ile çarp.', a='Oran {9|6} = {3|2}. |EF| = 8 · {3|2} = 12.'),
  dict(q='Benzerlik oranı {2|3} olan iki üçgenden küçüğünün çevresi 24 cm ise büyüğünün çevresi kaç cm\'dir?', s=['36', '16', '26', '54'], d=0,
       n=['', 'Oranı ters kullanıp küçültmüş (24 · {2|3}).', 'Oranı fark gibi kullanarak 24 + 2 yapmış.', 'Çevreyi oranın karesiyle çarpmış ({9|4} · 24); çevre oranı karesi değil, kendisidir.'],
       i='Küçük : büyük = 2 : 3.', a='24 · {3|2} = 36 cm.'),
  dict(q='İki üçgenin ikişer açısı sırasıyla eşit (40° ve 70°) ise bu üçgenler için ne söylenebilir?', s=['Benzerdirler.', 'Eştirler.', 'Ne eş ne benzerdirler.', 'Bilgi yetersizdir.'], d=0,
       n=['', 'AA benzerlik verir; kenarların eşitliği bilinmeden eşlik söylenemez.', 'İki açının eşit olması benzerlik için yeterlidir.', 'Üçüncü açı da 70° çıkar; bilgi yeterlidir.'],
       i='Üçüncü açılar da eşit çıkar. Kenar oranı?', a='AA koşuluyla benzerdirler.')]))

# ---------------------------------------------------------------- h6
H.append(dict(id='h6', kisa='Pisagor', ad='Pisagor bağıntısı', sinif='8',
 anlatim='''<p>Dik üçgende dik açının karşısındaki en uzun kenara <strong>hipotenüs</strong>, diğer ikisine <strong>dik kenar</strong> denir. Dik kenarlar a ve b, hipotenüs c ise:</p>
<p><strong>a² + b² = c²</strong> (Pisagor bağıntısı).</p>
<p>Tersi de doğrudur: kenarları a² + b² = c² eşitliğini sağlayan bir üçgen <strong>dik üçgendir</strong>. Bilinen sayı üçlüleri: (3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 15, 17).</p>''',
 ornek='Dik kenarları 3 ve 4 olan üçgenin hipotenüsü: 3² + 4² = 9 + 16 = 25 → c = 5.',
 cozum='<p><strong>Soru:</strong> Hipotenüsü 13 cm, bir dik kenarı 5 cm olan dik üçgenin diğer dik kenarı kaç cm\'dir?</p><p>5² + b² = 13² → 25 + b² = 169 → b² = 144 → b = 12. <strong>Cevap: 12 cm.</strong></p>',
 yanilgi='"Hipotenüs, dik kenarların toplamıdır (c = a + b)." Hayır; kareler toplanır, sonra karekök alınır. Bir de "Pisagor bağıntısı her üçgende geçerlidir" yanlıştır; yalnızca dik üçgende a² + b² = c² olur.',
 yokla=[
  dict(q='Dik kenarları 6 cm ve 8 cm olan dik üçgenin hipotenüsü kaç cm\'dir?', s=['10', '14', '100'], d=0, i='6² + 8² = c².', a='36 + 64 = 100, c = 10.'),
  dict(q='Kenarları 5, 12, 13 olan üçgen dik üçgen midir?', s=['Evet', 'Hayır', 'Bilinemez'], d=0, i='25 + 144 = ?', a='25 + 144 = 169 = 13². Evet, dik üçgendir.')],
 sorular=[
  dict(q='Dik kenarları 6 cm ve 8 cm olan dik üçgenin hipotenüsü kaç cm\'dir?', s=['10', '14', '100', '2√7'], d=0,
       n=['', 'Dik kenarları toplamış (6 + 8).', 'Kareleri toplayıp karekök almayı unutmuş.', 'Kareleri çıkarmış (8² − 6² = 28, √28 = 2√7).'],
       i='a² + b² = c². Sonunda karekök al.', a='6² + 8² = 36 + 64 = 100. c = 10 cm.'),
  dict(q='Hipotenüsü 13 cm, bir dik kenarı 5 cm olan dik üçgenin diğer dik kenarı kaç cm\'dir?', s=['12', '8', '√194', '18'], d=0,
       n=['', 'Hipotenüsten dik kenarı çıkarmış (13 − 5).', 'Kareleri toplamış (13² + 5²); hipotenüs en uzun kenar, onu çıkarmak gerekir.', 'Kenarları toplamış (13 + 5).'],
       i='Bilinmeyen dik kenarsa: b² = c² − a².', a='b² = 13² − 5² = 169 − 25 = 144, b = 12 cm.'),
  dict(q='Dik kenarları a ve b, hipotenüsü c olan bir dik üçgen için hangisi doğrudur?', s=['c² = a² + b²', 'c = a + b', 'a² = b² + c²', 'c² = a² − b²'], d=0,
       n=['', 'Kenarlar toplanmaz; kareler toplanır.', 'Hipotenüs olan kenarın karesi tek başına yazılmalı.', 'Karelerin farkı Pisagor değil.'],
       i='Hipotenüsün karesi = dik kenarların kareleri toplamı.', a='Pisagor bağıntısı: c² = a² + b².')]))

# ---------------------------------------------------------------- h7
H.append(dict(id='h7', kisa='Pisagor ve üçgen türü', ad='Pisagor bağıntısı ile üçgenin türü', sinif='8',
 anlatim='''<p>Bir üçgenin <strong>en uzun kenarı c</strong>, diğer kenarları a ve b olsun (üçgen eşitsizliği sağlansın). c², a² + b² ile karşılaştırılır:</p>
<ul>
<li>c² = a² + b² → <strong>dik açılı</strong> üçgen</li>
<li>c² &lt; a² + b² → <strong>dar açılı</strong> üçgen</li>
<li>c² &gt; a² + b² → <strong>geniş açılı</strong> üçgen</li>
</ul>
<p>Bu karşılaştırma, en uzun kenarın karşısındaki (en büyük) açının 90°\'den büyük mü küçük mü olduğunu söyler.</p>''',
 dene=widget('t', 'Dokun ve dene: Üçgen dar mı, dik mi, geniş mi?', 'Kenarları seç. En uzun kenarın karesini diğer ikisinin kareleri toplamıyla karşılaştır.', 'Önce üçgen kurulabilmeli. Kurulamıyorsa tür sorusu anlamını yitirir.'),
 ornek='5, 12, 13: 5² + 12² = 169 = 13² → dik. 6, 7, 9: 6² + 7² = 85 &gt; 81 = 9² → dar açılı. 4, 5, 8: 4² + 5² = 41 &lt; 64 = 8² → geniş açılı.',
 cozum='<p><strong>Soru:</strong> Kenarları 6, 8 ve 9 cm olan üçgen nasıl bir üçgendir?</p><p>En uzun kenar 9. 6² + 8² = 36 + 64 = 100; 9² = 81. 81 &lt; 100 olduğundan c² &lt; a² + b²: <strong>dar açılı</strong> üçgen.</p>',
 yanilgi='"En uzun kenarı 9 olduğu için üçgen geniş açılıdır." Hayır; uzunluğun kendisi değil, kareler arasındaki karşılaştırma belirler. Bir de "c² ≠ a² + b² ise üçgen çizilemez" yanlıştır; yalnızca dik üçgen olmaz, dar ya da geniş açılı üçgen çizilebilir.',
 kontrol=['Dar/geniş açılı üçgen için a² + b² &gt; c² / &lt; c² kuralı TYMM açıklamalarında (MAT.8.3.5) geçtiği rapor edildi; kitabın ifade biçimiyle eşleştirilmeli.'],
 yokla=[
  dict(q='Kenarları 5, 12, 13 olan üçgen için hangisi doğrudur?', s=['Dik üçgendir', 'Dar açılıdır', 'Geniş açılıdır'], d=0, i='5² + 12² ile 13²\'yi karşılaştır.', a='25 + 144 = 169 = 13², dik üçgendir.'),
  dict(q='c² < a² + b² ise üçgen nasıldır?', s=['Dar açılı', 'Dik', 'Geniş açılı'], d=0, i='En büyük açı 90°\'den küçük.', a='c² < a² + b² dar açılı üçgendir.')],
 sorular=[
  dict(q='Kenarları 5 cm, 12 cm ve 13 cm olan üçgen için hangisi doğrudur?', s=['Dik üçgendir.', 'Dar açılı üçgendir.', 'Geniş açılı üçgendir.', 'Böyle bir üçgen kurulamaz.'], d=0,
       n=['', '5² + 12² = 13² olduğunu hesaplamamış.', 'Kareleri karşılaştırmamış.', '5 + 12 = 17 > 13; üçgen kurulur.'],
       i='5² + 12² ile 13²\'yi karşılaştır.', a='25 + 144 = 169 = 13². Dik üçgen.'),
  dict(q='Kenarları 6 cm, 7 cm ve 9 cm olan üçgen için hangisi doğrudur?', s=['Dar açılı üçgendir.', 'Dik üçgendir.', 'Geniş açılı üçgendir.', 'Böyle bir üçgen kurulamaz.'], d=0,
       n=['', '85 ile 81 birbirine yakın olsa da eşit değil (6² + 7² = 85, 9² = 81).', 'En uzun kenar çok uzun görünüyor diye "geniş" demiş; 81 < 85 olduğundan dardır.', '6 + 7 = 13 > 9; üçgen kurulur.'],
       i='En uzun kenar 9. 6² + 7² ile 9²\'yi karşılaştır.', a='6² + 7² = 85 > 81 = 9². c² < a² + b², dar açılı.'),
  dict(q='Kenarları 4 cm, 5 cm ve 8 cm olan üçgen için hangisi doğrudur?', s=['Geniş açılı üçgendir.', 'Dar açılı üçgendir.', 'Dik üçgendir.', 'Böyle bir üçgen kurulamaz.'], d=0,
       n=['', '4² + 5² = 41 ve 8² = 64; 64 > 41 olduğundan geniş.', '41 ≠ 64; dik değil.', '4 + 5 = 9 > 8; üçgen kurulur.'],
       i='Önce üçgen eşitsizliği, sonra kareler.', a='4 + 5 = 9 > 8 → üçgen kurulur. 4² + 5² = 41 < 64 = 8². Geniş açılı.')]))

# ---------------------------------------------------------------- h8
H.append(dict(id='h8', kisa='Problem çözme', ad='Açı-kenar, üçgen eşitsizliği ve Pisagor problemleri', sinif='8',
 anlatim='''<p>Problem çözerken şu adımları izle:</p>
<ol>
<li>Şekli çiz, verilenleri yaz.</li>
<li>Hangi bağıntı gerekli: iç açı toplamı, açı-kenar, üçgen eşitsizliği, Pisagor?</li>
<li>Bağıntıyı yaz ve çöz.</li>
<li>Sonucu kontrol et (uzunluk pozitif mi, üçgen eşitsizliğini sağlıyor mu?).</li>
</ol>
<p>Pisagor bağıntısı yalnızca <strong>dik</strong> üçgenlerde "eşitlik" verir. Merdiven, çatı, kare/dikdörtgenin köşegeni gibi gerçek durumlarda dik üçgen aramak çoğu zaman çözümü açar.</p>''',
 ornek='Duvara dayalı 10 m\'lik merdivenin alt ucu duvardan 6 m uzaktadır. Merdiven, duvara dik üçgenin hipotenüsüdür: yükseklik² = 10² − 6² = 64, yükseklik = 8 m.',
 cozum='<p><strong>Soru:</strong> Kenarları 6, 8 ve x cm olan üçgen dar açılı ise x tam sayısı kaç farklı değer alabilir?</p><p>1) Üçgen eşitsizliği: 2 &lt; x &lt; 14.<br>2) Dar açılı olması için en uzun kenarın karesi diğer ikisinin kareleri toplamından küçük olmalı.<br>x en uzunsa (x ≥ 8): x² &lt; 36 + 64 = 100 → x &lt; 10 → x = 8, 9.<br>8 en uzunsa (x &lt; 8): 64 &lt; 36 + x² → x² &gt; 28 → x ≥ 6 → x = 6, 7.<br>Toplam x = 6, 7, 8, 9: <strong>4 değer.</strong></p>',
 yanilgi='"Pisagor her üçgende kullanılır." Hayır; yalnız dik üçgende c² = a² + b². Bir de "hipotenüs herhangi bir kenardır" yanlıştır; hipotenüs daima dik açının karşısındaki, en uzun kenardır.',
 yokla=[
  dict(q='Dik kenarları 9 ve 12 olan dik üçgenin hipotenüsü kaçtır?', s=['15', '21', '225'], d=0, i='9² + 12² = c².', a='81 + 144 = 225, c = 15.'),
  dict(q='Kenarları 3, 4, 8 olan bir üçgen çizilebilir mi?', s=['Hayır, 3 + 4 < 8', 'Evet', 'Yalnız dik açılıysa'], d=0, i='Üçgen eşitsizliği.', a='3 + 4 = 7 < 8, üçgen kurulamaz.')],
 sorular=[
  dict(q='Boyu 10 m olan bir merdiven duvara dayanıyor ve alt ucu duvardan 6 m uzaklıktadır. Merdiven duvara yerden kaç m yükseklikte değer?', s=['8', '4', '16', '√136'], d=0,
       n=['', 'Hipotenüsten dik kenarı çıkarmış (10 − 6).', 'Uzunlukları toplamış (10 + 6).', 'Kareleri toplamış (10² + 6²); merdiven hipotenüstür, çıkarmak gerekir.'],
       i='Merdiven hipotenüs: 10² = 6² + h².', a='h² = 100 − 36 = 64, h = 8 m.'),
  dict(q='Dik bir üçgenin kenarları 8 cm, 15 cm ve x cm\'dir. x hipotenüs ise x kaçtır?', s=['17', '23', '7', '√161'], d=0,
       n=['', 'Kenarları toplamış.', 'Kenarların farkını almış.', 'x\'i dik kenar sanıp 15² − 8² hesaplamış.'],
       i='x en uzun kenar: x² = 8² + 15².', a='64 + 225 = 289, x = 17 cm.'),
  dict(q='Kenarları 6 cm, 8 cm ve x cm olan üçgen dar açılıdır. x tam sayı ise x kaç farklı değer alabilir?', s=['4', '3', '5', '7'], d=0,
       n=['', 'x = 9 değerini saymamış.', 'x = 10\'u da saymış; x = 10 iken üçgen dik açılıdır.', 'Yalnız üçgen eşitsizliğine bakmış (x = 3, …, 9); dar açılı koşulunu uygulamamış (x = 3, 4, 5 geniş açılı üçgen verir).'],
       i='Önce 2 < x < 14. Sonra en uzun kenarı iki durumda incele.', a='x = 6, 7 (8 en uzun: 64 < 36 + x²) ve x = 8, 9 (x en uzun: x² < 100). Toplam 4 değer.')]))

U['halkalar'] = H
U['kaynak'] = 'https://tymm.meb.gov.tr/ortaokul-matematik-dersi/unite/474'
U['kazanim'] = [
 ('MAT.8.3.1', 'Matematiksel araç ve teknoloji yardımıyla üçgenin kenarları ve açıları arasındaki ilişkiyi yorumlayabilme'),
 ('MAT.8.3.2', 'Matematiksel araç ve teknoloji yardımıyla üçgenin kenar uzunlukları arasındaki ilişkiye yönelik çıkarım yapabilme'),
 ('MAT.8.3.3', 'Bir üçgene eş üçgen oluşturmak için üçgenle ilgili bilinmesi yeterli olan elemanlara dair çıkarım yapabilme'),
 ('MAT.8.3.4', 'Bir üçgene benzer üçgen oluşturmak için üçgenle ilgili bilinmesi yeterli olan elemanlara dair çıkarım yapabilme'),
 ('MAT.8.3.5', 'Kenar uzunlukları a²+ b²= c² eşitliğini sağlayan üçgenleri oluşturarak dik üçgen olduklarını; dik üçgenlerde dik kenar uzunluklarının kareleri toplamının hipotenüs uzunluğunun karesine eşit olduğunu yorumlayabilme'),
 ('MAT.8.3.6', 'Üçgende açı-kenar ilişkisi, üçgen eşitsizliği ve Pisagor bağıntısını içeren problemleri çözebilme')]
for h, y in zip(H, [
 'Üçgenin iç açıları toplamının 360° olduğunu sanmak',
 'Açının yanındaki kenara bakmak; açı büyüdükçe karşısındaki kenarın kısaldığını sanmak',
 'Kenarların toplamı en uzun kenara eşitse de üçgen kurulur sanmak',
 'Üç açı eşitse üçgenlerin eş olduğunu sanmak; KAK\'ta açının kenarların arasında olması gerektiğini unutmak',
 'Benzer üçgenlerde kenar farkının sabit olduğunu sanmak (sabit olan oran)',
 'Hipotenüs = dik kenarların toplamı sanmak; Pisagor\'u her üçgende kullanmak',
 'En uzun kenar çok uzunsa üçgenin geniş açılı olduğunu sanmak',
 'Hipotenüsü en uzun kenar olarak seçmemek; dar açılı koşulunu atlayıp yalnız üçgen eşitsizliğine bakmak']):
    h['yan_kisa'] = y
U['kontrol_teshis'] = ['Soruların tek doğru cevabı iki kez elle kontrol edildi; yine de öğretmen kontrolü gerekir.',
 'h8 üçüncü soru çok adımlı (üçgen eşitsizliği + dar açılı koşulu); LGS düzeyine uygunluğu öğretmenle gözden geçirilmeli.',
 'Teşhis, halka başına 3 soruyla çalışır; tek soruluk dikkat hataları üçüncü soruyla dengelenir ama %100 güvenilir değildir.',
 '"Yanılgı notları" öğrencinin seçtiği yanlış şıkka göre otomatik gösterilir; dil ve içerik öğretmenle gözden geçirilmeli.']

U['ekjs'] = r"""
/* ---- üçgen çizici (h3 ve h7) ---- */
function ucgenKur(p,tur){
  var A=$('#'+p+'A'),B=$('#'+p+'B'),C=$('#'+p+'C'),svg=$('#'+p+'Svg'),oz=$('#'+p+'Oz');if(!A)return;
  var S=24,X0=200,Y0=262;
  function ciz(){
    var a=+A.value,b=+B.value,c=+C.value;
    $('#'+p+'Av').textContent=a;$('#'+p+'Bv').textContent=b;$('#'+p+'Cv').textContent=c;
    svg.innerHTML='';
    var ax=X0-c*S/2,bx=X0+c*S/2;
    /* çemberler: A merkezli r=b, B merkezli r=a */
    el('circle',{cx:ax,cy:Y0,r:b*S,fill:'none',stroke:'var(--ana)','stroke-width':1.5,'stroke-dasharray':'5 5',opacity:.6},svg);
    el('circle',{cx:bx,cy:Y0,r:a*S,fill:'none',stroke:'var(--yanlis)','stroke-width':1.5,'stroke-dasharray':'5 5',opacity:.6},svg);
    el('line',{x1:ax,y1:Y0,x2:bx,y2:Y0,stroke:'var(--metin)','stroke-width':4,'stroke-linecap':'round'},svg);
    var ok=(a+b>c)&&(a+c>b)&&(b+c>a);
    var xc=(b*b+c*c-a*a)/(2*c),yc2=b*b-xc*xc;
    var tA=el('text',{x:ax-6,y:Y0+22,'text-anchor':'end','font-size':16,'font-weight':700},svg);tA.textContent='A';
    var tB=el('text',{x:bx+6,y:Y0+22,'font-size':16,'font-weight':700},svg);tB.textContent='B';
    if(ok&&yc2>1e-9){
      var cx=ax+xc*S,cy=Y0-Math.sqrt(yc2)*S;
      el('polygon',{points:[ax,Y0,bx,Y0,cx,cy].join(' '),fill:'var(--gunes)','fill-opacity':.35,stroke:'var(--metin)','stroke-width':3,'stroke-linejoin':'round'},svg);
      el('circle',{cx:cx,cy:cy,r:5,fill:'var(--metin)'},svg);
      var tC=el('text',{x:cx+8,y:cy-6,'font-size':16,'font-weight':700},svg);tC.textContent='C';
    }
    var m=[a,b,c].sort(function(x,y){return x-y});
    var u1=a+b>c,u2=a+c>b,u3=b+c>a;
    var mark=function(v){return v?'✓':'✗'};
    var t;
    if(tur){
      if(!ok){t='Bu uzunluklarla üçgen kurulamaz ('+m[0]+' + '+m[1]+(m[0]+m[1]===m[2]?' = ':' < ')+m[2]+'). Önce üçgen eşitsizliğini sağlayan kenarlar seç.'}
      else{
        var k2=m[0]*m[0]+m[1]*m[1],e2=m[2]*m[2];
        t='En uzun kenar '+m[2]+'. '+m[0]+'² + '+m[1]+'² = '+k2+'; '+m[2]+'² = '+e2+'. ';
        t+=(k2===e2)?'Eşit: <b>dik açılı</b> üçgen.':(e2<k2)?'En uzun kenarın karesi küçük: <b>dar açılı</b> üçgen.':'En uzun kenarın karesi büyük: <b>geniş açılı</b> üçgen.';
      }
    }else{
      t='a + b = '+(a+b)+' '+(u1?'&gt;':'≤')+' c = '+c+' '+mark(u1)+'<br>a + c = '+(a+c)+' '+(u2?'&gt;':'≤')+' b = '+b+' '+mark(u2)+'<br>b + c = '+(b+c)+' '+(u3?'&gt;':'≤')+' a = '+a+' '+mark(u3)+'<br>';
      t+=ok?'<b>Üçgen kurulur.</b> Yaylar C noktasında kesişir.':'<b>Üçgen kurulamaz.</b> '+(m[0]+m[1]===m[2]?'Toplam en uzun kenara eşit: parçalar doğru üzerine yatar.':'İki kısa kenarın toplamı en uzun kenardan küçük; yaylar buluşmaz.');
    }
    oz.innerHTML=t;
  }
  [A,B,C].forEach(function(e){e.addEventListener('input',ciz)});ciz();
}
ucgenKur('e',false);ucgenKur('t',true);
"""
