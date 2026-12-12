#!/usr/bin/env python3
"""Fen 8 test/teşhis ve (Ü2, Ü3 için) konu anlatımı sayfalarını üretir.

Kullanım (depo kökünden ya da bu klasörden):
    python araclar/uretici-fen8/uret.py            # 1, 2, 3 için teşhis; 2, 3 için keşif
    python araclar/uretici-fen8/uret.py 2          # yalnız Ü2
    python araclar/uretici-fen8/uret.py --kontrol  # üretip yazmadan, depodakiyle karşılaştırır

Gereken: Python 3 ve Node.js (doğru şık harflerini dengelemek için balance.js).
Üretilen dosyalar fenN-uniteN/ klasörlerindeki commitli HTML ile aynıdır.
"""
import pathlib, subprocess, sys

D = pathlib.Path(__file__).resolve().parent
KOK = D.parents[1]
V = D / "veri"

def oku(p): return pathlib.Path(p).read_text(encoding="utf-8")

def teshis(n):
    sablon = oku(D / "sablon-teshis.html")
    dengeli = subprocess.run(["node", str(D / "balance.js"), str(V / f"veri{n}.js")],
                             capture_output=True, text=True, encoding="utf-8", check=True).stdout
    sekil = oku(V / f"sekil{n}.js")
    ad = oku(V / f"baslik{n}.txt").strip()
    kon = oku(V / f"kontrol{n}.txt").rstrip()
    bas = (f"<title>{ad} · Kırık Halka Testi (8. sınıf Fen, {n}. ünite)</title>\n<!--\n"
           f"  Dersime Derman · 8. sınıf Fen Bilimleri · {n}. ünite · Test + Kırık Halka teşhisi (TYMM programı)\n"
           f"  Tek dosya, internetsiz, öğrenci adı yok. Sonuç yalnız localStorage'da (\"dd-fen8u{n}-\" önekli anahtarlar).\n"
           f"  Halka kimlikleri fen8-unite{n}/README.md ile aynıdır; DEĞİŞTİRMEYİN.\n\n"
           f"  KONTROL listesi (öğretmen/ekip bilimsel olarak doğrulasın):\n{kon}\n-->")
    return (sablon.replace("{{BASLIK_VE_YORUM}}", bas)
                  .replace("/*@@VERI@@*/", dengeli).replace("/*@@SEKIL@@*/", sekil))

def kesif(n):
    k = oku(KOK / "fen8-unite1" / "ogr-kesif-fen8-unite1.html")  # CSS ve ortak betik buradan alınır
    css = k[k.index("<style>"):k.index("</style>") + 8]
    ortak = k[k.index("(function(){\n'use strict';"):k.index("/* ---------- kendini yokla ---------- */")]
    yokla = k[k.index("$$('[data-yokla]')"):k.index("/* ---------- (2) ışın açısı")]
    ortak = ortak.replace("var ON='dd-fen8u1-';", f"var ON='dd-fen8u{n}-';")
    cfg = oku(V / f"kesif{n}_cfg.txt").split("\n")
    ad, giris = cfg[0], cfg[1]
    chips = [l for l in cfg[2:] if l.strip()]
    ana = oku(V / f"kesif{n}_main.html"); soru = oku(V / f"kesif{n}_js.js"); etk = oku(V / f"kesif{n}_etk.js")
    chiphtml = "\n".join('      <a href="#h%d"><span class="no">H%d</span> %s <span class="ok" aria-hidden="true">✓</span></a>' % (i + 1, i + 1, c) for i, c in enumerate(chips))
    return f'''<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>8. Sınıf Fen · {ad} · Keşfet</title>
<!-- Taslak: bilimsel içerik öğretmen kontrolünden geçmeden yayına alınmaz. İnternetsiz çalışır; dış kaynak yok. Program: TYMM 8. sınıf Fen Bilimleri, {n}. ünite (tymm.meb.gov.tr/fen-bilimleri-dersi/unite/{434 + int(n)}). -->
{css}
</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>

<header class="ust">
  <span class="rozet">Taslak · öğretmen kontrolü bekliyor</span>
  <h1>{ad} · Keşfet</h1>
  <p class="giris">{giris}</p>
</header>

<nav class="menu" aria-label="Halka içindekiler">
  <div class="menu-ic">
    <div class="ilerleme">
      <span>Okunan: <b id="ilerSayi">0/8</b></span>
      <div class="cubuk" role="progressbar" aria-label="Okunan halka sayısı" aria-valuemin="0" aria-valuemax="8" aria-valuenow="0" id="ilerCubuk"><i></i></div>
      <button type="button" class="btn" id="sifirla">Sıfırla</button>
    </div>
    <div class="chips" id="chips">
{chiphtml}
    </div>
  </div>
</nav>

<main id="icerik">

{ana}
</main>
<footer>
  <p>Sekiz halkayı da okuduktan sonra teşhis testine geçebilirsin: <a href="ogr-teshis-fen8-unite{n}.html">Teşhis testi</a>.</p>
  <p class="not">Bu sayfa taslaktır; içerik öğretmen kontrolünden geçmeden yayına alınmaz.</p>
</footer>

<script>
{ortak}/* ---------- kendini yokla ---------- */
{soru}{yokla}
{etk}
}})();
</script>
</body>
</html>
'''

def main():
    arg = [a for a in sys.argv[1:] if not a.startswith("--")]
    kontrol = "--kontrol" in sys.argv
    n_list = arg or ["1", "2", "3"]
    farkli = 0
    isler = []
    for n in n_list:
        isler.append((KOK / f"fen8-unite{n}" / f"ogr-teshis-fen8-unite{n}.html", lambda n=n: teshis(n)))
        if n in ("2", "3"):
            isler.append((KOK / f"fen8-unite{n}" / f"ogr-kesif-fen8-unite{n}.html", lambda n=n: kesif(n)))
    for hedef, uret in isler:
        icerik = uret()
        if kontrol:
            mevcut = hedef.read_text(encoding="utf-8").replace("\r\n", "\n") if hedef.exists() else None
            durum = "AYNI" if mevcut == icerik.replace("\r\n", "\n") else "FARKLI"
            farkli += durum == "FARKLI"
            print(f"{durum}: {hedef.relative_to(KOK)}")
        else:
            hedef.parent.mkdir(parents=True, exist_ok=True)
            hedef.write_text(icerik, encoding="utf-8", newline="\n")
            print("yazıldı:", hedef.relative_to(KOK))
    sys.exit(1 if farkli else 0)

if __name__ == "__main__":
    main()
