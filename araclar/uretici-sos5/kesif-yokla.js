$$('[data-yokla]').forEach(function(kutu){
  var h=kutu.getAttribute('data-yokla');
  SORU[h].forEach(function(q,qi){
    var fs=document.createElement('fieldset');fs.className='soru';
    var lg=document.createElement('legend');lg.textContent=(qi+1)+'. '+q.q;fs.appendChild(lg);
    var ipB=document.createElement('button');ipB.type='button';ipB.className='btn';ipB.textContent='İpucu';
    var gec=document.createElement('p');gec.className='geri';gec.setAttribute('aria-live','polite');
    var yanlisSay=0,bitti=false;
    var ipuT=document.createElement('p');ipuT.className='geri i';ipuT.hidden=true;ipuT.textContent='İpucu: '+q.i;
    var btns=q.s.map(function(t,i){
      var b=document.createElement('button');b.type='button';b.className='sik';b.textContent=t;
      b.addEventListener('click',function(){
        if(bitti)return;
        if(i===q.d){
          bitti=true;b.classList.add('dogru');DDFX.zipla(b);b.setAttribute('aria-label',t+' (doğru)');
          gec.className='geri d';gec.textContent='Doğru. '+q.a;
          btns.forEach(function(x){x.disabled=true});ipB.hidden=true;ipuT.hidden=true;
          if(gosB.parentNode)gosB.parentNode.removeChild(gosB);
        }else{
          yanlisSay++;b.classList.add('yanlis');b.disabled=true;b.setAttribute('aria-label',t+' (yanlış)');
          gec.className='geri y';
          gec.textContent='Henüz değil. Bir kez daha düşün; ipucuna bakabilirsin.';
          ipuT.hidden=false;
          if(yanlisSay>=2&&!gosB.parentNode){fs.appendChild(gosB)}
        }
      });
      fs.appendChild(b);return b;
    });
    var gosB=document.createElement('button');gosB.type='button';gosB.className='btn';gosB.textContent='Cevabı göster';
    gosB.addEventListener('click',function(){
      bitti=true;btns.forEach(function(x,i){x.disabled=true;if(i===q.d)x.classList.add('dogru')});
      gec.className='geri i';gec.textContent='Cevap: '+q.s[q.d]+'. '+q.a;ipB.hidden=true;ipuT.hidden=true;
      if(gosB.parentNode)gosB.parentNode.removeChild(gosB);
    });
    ipB.addEventListener('click',function(){ipuT.hidden=!ipuT.hidden});
    /* şıklar her açılışta karışır (kaynakta doğru şık ilk sırada) */
    for(var m=btns.length-1,sr=btns.slice();m>0;m--){var r=Math.floor(Math.random()*(m+1)),t=sr[m];sr[m]=sr[r];sr[r]=t}
    sr.forEach(function(b){fs.appendChild(b)});
    fs.appendChild(ipB);fs.appendChild(ipuT);fs.appendChild(gec);
    kutu.appendChild(fs);
  });
});

