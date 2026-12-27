#!/usr/bin/env python3
"""Sosyal Bilgiler 5 teşhis ve konu anlatımı sayfalarını üretir.

Kullanım (depo kökünden ya da bu klasörden):
    python araclar/uretici-sos5/uret.py            # 1, 2, 3 için teşhis ve keşif
    python araclar/uretici-sos5/uret.py 2          # yalnız Öğrenme Alanı 2
    python araclar/uretici-sos5/uret.py --kontrol  # üretip yazmadan, depodakiyle karşılaştırır

Gereken: Python 3 ve Node.js (doğru şık harflerini dengelemek için balance.js).
Üretilen dosyalar sos5-uniteN/ klasörlerindeki commitli HTML ile aynıdır.
"""
import pathlib, re, subprocess, sys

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
    bas = (f"<title>{ad} · Kırık Halka Testi (5. sınıf Sosyal Bilgiler, {n}. öğrenme alanı)</title>\n<!--\n"
           f"  Dersime Derman · 5. sınıf Sosyal Bilgiler · {n}. öğrenme alanı · Test + Kırık Halka teşhisi (TYMM programı)\n"
           f"  Tek dosya, internetsiz, öğrenci adı yok. Sonuç yalnız localStorage'da (\"dd-sos5u{n}-\" önekli anahtarlar).\n"
           f"  Halka kimlikleri sos5-unite{n}/README.md ile aynıdır; DEĞİŞTİRMEYİN.\n\n"
           f"  KONTROL listesi (öğretmen/ekip doğrulasın):\n{kon}\n-->")
    sablon = sablon.replace("</style>", oku(D / "tema-pastel.css") + "</style>", 1)
    sablon = sablon.replace("<html lang=\"tr\">", f"<html lang=\"tr\" data-alan=\"{n}\">", 1)
    sablon = sablon.replace("{{EFEKT}}", oku(D / "efekt.js"))
    return (sablon.replace("{{BASLIK_VE_YORUM}}", bas)
                  .replace("/*@@VERI@@*/", dengeli).replace("/*@@SEKIL@@*/", sekil))

def kesif(n):
    """Kartlar tasarımı: her konu bir kart. Görünüm ve davranış sos5-ortak/ içindedir."""
    cfg = oku(V / f"kesif{n}_cfg.txt").split("\n")
    ad = cfg[0]
    chips = [l for l in cfg[2:] if l.strip()]
    ana = oku(V / f"kesif{n}_main.html")
    ana = re.sub(r'<span class="no">H(\d)</span>', r'<span class="no">\1</span> ', ana)
    ana = re.sub(r'(<section class="halka" id="(h\d)"[^>]*>)', r'\1\n  <figure data-cizim="\2"></figure>', ana)
    soru, etk = oku(V / f"kesif{n}_js.js"), oku(V / f"kesif{n}_etk.js")
    ortak = oku(D / "kesif-ortak.js").replace("@@ON@@", f"dd-sos5u{n}-")
    yokla, yardimci = oku(D / "kesif-yokla.js"), oku(D / "kesif-yardimci.js")
    ch = "\n".join(f'    <a href="#h{i}"><span class="no">{i}</span> <span class="ad">{c}</span> <span class="ok" aria-hidden="true">✓</span></a>' for i, c in enumerate(chips, 1))
    ok = lambda kimlik, etiket, yol: f'<button type="button" class="yon bas-tepki" id="{kimlik}" aria-label="{etiket}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="{yol}"/></svg></button>'
    return f"""<!doctype html>
<html lang="tr" data-alan="{n}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{ad} · 5. sınıf Sosyal Bilgiler</title>
<!-- Taslak: içerik öğretmen kontrolünden geçmeden yayına alınmaz. İnternetsiz çalışır; dış kaynak yok. Program: TYMM Sosyal Bilgiler Dersi Öğretim Programı, 5. sınıf, {n}. öğrenme alanı (tymm.meb.gov.tr/ogretim-programlari/ders/sosyal-bilgiler-dersi). Bu dosya üretilir: araclar/uretici-sos5/uret.py -->
<link rel="stylesheet" href="../sos5-ortak/ortak.css">
<link rel="stylesheet" href="../sos5-ortak/kart.css">
</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust">
  <a class="don bas-tepki" href="../index.html#/sinif/5/sosyal">‹ Dersler</a>
  <div class="baslik"><h1>{ad}</h1><span>5. sınıf Sosyal Bilgiler</span></div>
  <span class="ilerleme"><b id="ilerSayi">0/8</b><span class="cubuk" role="progressbar" aria-label="Biten konu sayısı" aria-valuemin="0" aria-valuemax="8" aria-valuenow="0" id="ilerCubuk"><i></i></span></span>
  <button type="button" class="btn kucuk" data-hareket>Hareketi aç</button>
</header>
<main id="icerik" class="sahne" tabindex="-1"><div class="ray">
{ana}
<section class="son" id="son" aria-labelledby="sonb">
  <div class="son-ic">
    <svg id="kalabalik" viewBox="0 0 800 170" aria-hidden="true"></svg>
    <h2 id="sonb">Sekiz konu bitti mi?</h2>
    <p class="sayac"><strong id="sonSayi">0/8</strong> konu bitti</p>
    <p>Kırık Halka testi hangi konuda takıldığını gösterir.</p>
    <div class="satir orta"><a class="btn birincil basla" href="ogr-teshis-sos5-unite{n}.html">Teste geç</a><button type="button" class="btn kucuk" id="sifirla">Sıfırla</button></div>
    <p class="not">Ad yazman gerekmez; ilerlemen yalnız bu cihazda kalır. Taslak: içerik öğretmen kontrolünden geçmeden yayına alınmaz.</p>
  </div>
</section>
</div></main>
<footer class="alt">
  {ok("onceki", "Önceki konu", "M15 5l-7 7 7 7")}
  <nav class="chips" id="chips" aria-label="Konular">
{ch}
    <a href="#son" class="test"><span class="no">Test</span></a>
  </nav>
  {ok("sonraki", "Sonraki konu", "M9 5l7 7-7 7")}
  <p class="simdi" aria-live="polite"></p>
</footer>
<script src="../vendor/confetti.browser.js"></script>
<script>window.DDTEK=1</script>
<script src="../sos5-ortak/ortak.js"></script>
<script src="../sos5-ortak/cizim.js"></script>
<script src="../sos5-ortak/cizim{n}.js"></script>
<script>
{ortak}/* ---------- kendini yokla ---------- */
{soru}{yokla}
{yardimci}
{etk}
}})();
</script>
<script src="../sos5-ortak/kart.js"></script>
</body>
</html>
"""

KULLANIM = """Kullanım:
    python araclar/uretici-sos5/uret.py [N ...] [--kontrol]
      N          alan numarası (1, 2, 3); verilmezse veri dosyası olan tüm alanlar
      --kontrol  yazmaz; depodaki HTML ile aynı mı diye bakar (fark varsa çıkış kodu 1)
      --help     bu yardımı gösterir
"""

def main():
    args = sys.argv[1:]
    if "--help" in args or "-h" in args:
        print(KULLANIM); sys.exit(0)
    bilinmeyen = [a for a in args if a != "--kontrol" and not a.isdigit()]
    if bilinmeyen:
        print("Bilinmeyen argüman:", " ".join(bilinmeyen), file=sys.stderr); print(KULLANIM, file=sys.stderr); sys.exit(2)
    kontrol = "--kontrol" in args
    arg = [a for a in args if a.isdigit()]
    mevcut = [n for n in ("1", "2", "3") if (V / f"veri{n}.js").exists()]
    yok = [n for n in arg if n not in mevcut]
    if yok:
        print("Veri dosyası yok:", " ".join(yok), file=sys.stderr); sys.exit(2)
    n_list = arg or mevcut
    farkli = 0
    isler = []
    for n in n_list:
        isler.append((KOK / f"sos5-unite{n}" / f"ogr-teshis-sos5-unite{n}.html", lambda n=n: teshis(n)))
        if (V / f"kesif{n}_main.html").exists():
            isler.append((KOK / f"sos5-unite{n}" / f"ogr-kesif-sos5-unite{n}.html", lambda n=n: kesif(n)))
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
