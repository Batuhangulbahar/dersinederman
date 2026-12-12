# -*- coding: utf-8 -*-
"""Mat 8 sayfalarını üretir.

Kullanım (depo kökünden):
    py -3 araclar/uretici-mat8/build.py            # 1, 2, 3. temanın hepsi
    py -3 araclar/uretici-mat8/build.py 2          # yalnız 2. tema
    py -3 araclar/uretici-mat8/build.py 1 3 --out C:/gecici/cikti   # başka klasöre yaz

Her tema için mat8-uniteN/ altına şunları yazar:
    README.md, ogr-kesif-mat8-uniteN.html, ogr-teshis-mat8-uniteN.html
Dosyalar LF satır sonuyla, UTF-8 (BOM'suz) yazılır. Dış bağımlılık yoktur (yalnız Python 3 standart kütüphane).
"""
import argparse, importlib, os, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import common

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('temalar', nargs='*', type=int, default=[1, 2, 3], help='tema numaraları (varsayılan 1 2 3)')
ap.add_argument('--out', default=str(HERE.parent.parent), help='depo kökü (mat8-uniteN klasörleri burada oluşur)')
a = ap.parse_args()

for n in a.temalar:
    U = importlib.import_module(f'u{n}').U
    out = Path(a.out) / f'mat8-unite{n}'
    out.mkdir(parents=True, exist_ok=True)
    (out / f'ogr-kesif-mat8-unite{n}.html').write_text(common.kesif_page(U), encoding='utf-8', newline='\n')
    (out / f'ogr-teshis-mat8-unite{n}.html').write_text(common.teshis_page(U), encoding='utf-8', newline='\n')
    (out / 'README.md').write_text(common.readme(U), encoding='utf-8', newline='\n')
    print(f'tema {n}: {out} ({sum(len(h["sorular"]) for h in U["halkalar"])} soru)')
