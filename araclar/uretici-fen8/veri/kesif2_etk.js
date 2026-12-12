function say(x){return (Math.round(x*10)/10).toString().replace('.',',')}
/* ---------- (2) kaldıraç ---------- */
(function(){
  var kayd=$('#kalKayd'); if(!kayd) return;
  var X0=110, OLC=3.5;
  function ciz(){
    var kol=+kayd.value, xf=X0+kol*OLC, F=60*20/kol;
    $('#kalDestek').setAttribute('points',X0+',102 '+(X0-14)+',132 '+(X0+14)+',132');
    var c=$('#kalCubuk');c.setAttribute('x',30);c.setAttribute('width',xf-30+8);
    $('#kalYuk').setAttribute('x',X0-20*OLC-23);$('#kalYukY').setAttribute('x',X0-20*OLC);
    $('#kalOk').setAttribute('x1',xf);$('#kalOk').setAttribute('x2',xf);$('#kalOk').setAttribute('y2',82);
    $('#kalOkU').setAttribute('points',(xf-8)+',80 '+(xf+8)+',80 '+xf+',94');
    $('#kalFY').setAttribute('x',xf);$('#kalFY').textContent='F = '+say(F)+' N';
    $('#kalKol1').setAttribute('x',X0-20*OLC/2);$('#kalKol1').textContent='yük kolu 20 cm';
    $('#kalKol2').setAttribute('x',X0+kol*OLC/2);$('#kalKol2').textContent='kuvvet kolu '+kol+' cm';
    $('#kalKol').textContent=kol+' cm';
    $('#kalOran').textContent=say(kol/20)+' kat';
    $('#kalKuv').textContent=say(F)+' N';
    var o=kol/20;
    $('#kalOzet').textContent= kol<20 ? 'Kuvvet kolu yük kolundan kısa: kuvvet yükten büyük olur, kuvvetten kazanç yoktur.'
      : kol===20 ? 'Kollar eşit: kuvvet yüke eşittir.'
      : 'Kuvvet kolu yük kolunun '+say(o)+' katı: kuvvet '+say(o)+' kat azalır.';
  }
  kayd.addEventListener('input',ciz);ciz();
})();
/* ---------- (3) makaralar ---------- */
(function(){
  var btn=$$('[data-mak]'); if(!btn.length) return;
  var V={sabit:['60 N','1 m','Değişir: ipi aşağı çekersin, yük yukarı çıkar','Sabit makara yalnızca yönü değiştirir; kuvvet ve yol aynı kalır.'],
         hareketli:['30 N','2 m','Aynı: yukarı çekersin','Hareketli makara kuvveti yarıya indirir; karşılığında ip iki kat uzun çekilir.'],
         sistem:['30 N','2 m','Değişir: aşağı çekersin','Sabit makara yönü değiştirir, hareketli makara kuvveti yarıya indirir.']};
  btn.forEach(function(b){b.addEventListener('click',function(){
    var k=b.getAttribute('data-mak'),v=V[k];
    btn.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    $('#makKuv').textContent=v[0];$('#makYol').textContent=v[1];$('#makYon').textContent=v[2];$('#makOzet').textContent=v[3];
  })});
})();
/* ---------- (4) eğik düzlem ---------- */
(function(){
  var kayd=$('#egKayd'); if(!kayd) return;
  function ciz(){
    var L=+kayd.value, F=200/L, h=Math.sqrt(L*L-1)*60, x0=30;
    $('#egUcgen').setAttribute('points',x0+',140 '+(x0+h)+',140 '+(x0+h)+',80');
    var e=$('#egEgim');e.setAttribute('x1',x0);e.setAttribute('y1',140);e.setAttribute('x2',x0+h);e.setAttribute('y2',80);
    var t=0.6, cx=x0+h*t, cy=140-60*t;
    var y=$('#egYuk');y.setAttribute('x',cx-11);y.setAttribute('y',cy-24);
    $('#egUz').textContent=say(L)+' m';$('#egKuv').textContent=say(F)+' N';$('#egIs').textContent=say(L)+' m';
    $('#egOzet').textContent='Rampa '+say(L)+' m: kuvvet '+say(F)+' N, yol '+say(L)+' m. Rampa uzadıkça kuvvet aynı oranda azalır, yol aynı oranda uzar; ikisi birbirini dengeler, iş azalmaz.';
  }
  kayd.addEventListener('input',ciz);ciz();
})();
