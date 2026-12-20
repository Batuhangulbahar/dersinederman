/* ---------- ortak etkileşim yardımcıları (Sosyal 5) ---------- */
/* siniflandir: her öğe için kategori düğmeleri; doğru seçilince yeşil, yanlışta o düğme kapanır. */
function siniflandir(kapId,ozetId,ogeler,kats){
  var kap=$('#'+kapId); if(!kap) return;
  var dogru=0;
  ogeler.forEach(function(o,i){
    var s=document.createElement('div');s.className='etk-satir';
    var ad=document.createElement('span');ad.className='ad';ad.textContent=o.t;s.appendChild(ad);
    var g=document.createElement('span');g.setAttribute('role','group');g.setAttribute('aria-label',o.t+' için bir seçenek seç');g.className='etk-satir';
    var msg=document.createElement('p');msg.className='geri';msg.setAttribute('aria-live','polite');
    var bitti=false;
    var sira=(o.kats||kats).map(function(kt,ki){return {kt:kt,ki:ki};});
    for(var m=sira.length-1;m>0;m--){var r=Math.floor(Math.random()*(m+1));var tmp=sira[m];sira[m]=sira[r];sira[r]=tmp;}
    sira.forEach(function(e){var kt=e.kt,ki=e.ki;
      var b=document.createElement('button');b.type='button';b.className='btn';b.textContent=kt;
      b.addEventListener('click',function(){
        if(bitti)return;
        if(ki===o.k){bitti=true;b.classList.add('birincil');msg.className='geri d';msg.textContent='Doğru. '+o.a;dogru++;
          Array.prototype.forEach.call(g.children,function(x){x.disabled=true});
          $('#'+ozetId).textContent='Doğru: '+dogru+'/'+ogeler.length+(dogru===ogeler.length?' — hepsini buldun!':'');}
        else{b.disabled=true;msg.className='geri y';msg.textContent='Henüz değil. Başka bir seçenek dene.';}
      });
      g.appendChild(b);
    });
    var k=document.createElement('div');k.className='kart';k.appendChild(s);k.appendChild(g);k.appendChild(msg);kap.appendChild(k);
  });
  $('#'+ozetId).textContent='Doğru: 0/'+ogeler.length;
}
/* secenekler: işaretlenebilir düğmeler (aria-pressed); seçili sayısını gösterir, cihazda saklanır (ON öneki). */
function isaretle(kapId,ozetId,anahtar,metinFn){
  var kap=$('#'+kapId); if(!kap) return;
  var bs=$$('button[data-i]',kap);
  function ciz(){var n=0;bs.forEach(function(b){if(b.getAttribute('aria-pressed')==='true')n++});$('#'+ozetId).textContent=metinFn(n);}
  bs.forEach(function(b){
    var key=ON+anahtar+'-'+b.getAttribute('data-i');
    b.setAttribute('aria-pressed',ls(function(){return localStorage.getItem(key)})==='1'?'true':'false');
    b.addEventListener('click',function(){var v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v?'true':'false');
      ls(function(){localStorage.setItem(key,v?'1':'0')});ciz();});
  });
  ciz();
}
