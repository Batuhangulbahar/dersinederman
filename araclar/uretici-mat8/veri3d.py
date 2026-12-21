# -*- coding: utf-8 -*-
"""mat8/veri.js dosyasını üretir: 3B derslerin anlatım metinleri ve soruları.

    py -3 araclar/uretici-mat8/veri3d.py

Metinler u1.py, u2.py, u3.py içindedir; yazılı anlatımla 3B dersler aynı kaynağı kullanır.
"""
import importlib, json, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import m, mj

temalar = []
for n in (1, 2, 3):
    U = importlib.import_module(f'u{n}').U
    temalar.append(dict(ad=U['tema'], dersler=[
        dict(id=h['id'], kisa=h['kisa'], ad=m(h['ad']), anlatim=m(h['anlatim']), ornek=m(h['ornek']), cozum=m(h['cozum']), yanilgi=m(h['yanilgi']), yokla=mj(h['yokla']))
        for h in U['halkalar']]))

hedef = HERE.parent.parent / 'mat8' / 'veri.js'
hedef.write_text('/* Üretilen dosya: elle değiştirme. Kaynak: araclar/uretici-mat8/u1-3.py, üretici: veri3d.py */\nDD.VERI=' + json.dumps(temalar, ensure_ascii=False, indent=1).replace('</', '<\\/') + ';\n', encoding='utf-8', newline='\n')
print(hedef, sum(len(t['dersler']) for t in temalar), 'ders')
