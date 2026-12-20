(function(){
'use strict';
var ON='@@ON@@';
var $=function(s,k){return (k||document).querySelector(s)};
var $$=function(s,k){return Array.prototype.slice.call((k||document).querySelectorAll(s))};
var NS='http://www.w3.org/2000/svg';
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function sayi(x,o){return x.toFixed(o===undefined?1:o).replace('.',',')}
function ls(f){try{return f()}catch(e){return null}}

/* ---------- ilerleme ---------- */
var H=['h1','h2','h3','h4','h5','h6','h7','h8'];
var okunan={};
function oku(){H.forEach(function(h){okunan[h]=ls(function(){return localStorage.getItem(ON+'okundu-'+h)})==='1'})}
var oncekiN=-1;
function ciz(tik){
  var n=0;
  H.forEach(function(h){
    if(okunan[h])n++;
    var b=$('[data-okundu="'+h+'"]');
    b.setAttribute('aria-pressed',okunan[h]?'true':'false');
    b.textContent=okunan[h]?'✓ Okudum (geri almak için dokun)':'Bu halkayı okudum';
    $('#chips a[href="#'+h+'"]').classList.toggle('okundu',okunan[h]);
  });
  $('#ilerSayi').textContent=n+'/8';
  var c=$('#ilerCubuk');c.setAttribute('aria-valuenow',n);
  var dolgu=c.firstElementChild,once=oncekiN<0?0:oncekiN/8*100;
  if(tik)DDFX.cubuk(dolgu,once,n/8*100);else dolgu.style.width=(n/8*100)+'%';
  if(tik&&oncekiN>=0&&n>oncekiN){
    $$('#chips a.okundu .ok').forEach(function(x){if(x.parentNode.getAttribute('href')==='#'+tik)DDFX.rozet(x)});
    if(n===8)DDFX.konfeti();
  }
  oncekiN=n;
}
$$('[data-okundu]').forEach(function(b){
  b.addEventListener('click',function(){
    var h=b.getAttribute('data-okundu');okunan[h]=!okunan[h];
    ls(function(){localStorage.setItem(ON+'okundu-'+h,okunan[h]?'1':'0')});ciz(h);
  });
});
$('#sifirla').addEventListener('click',function(){
  if(!window.confirm('Okundu işaretlerinin hepsi silinsin mi?'))return;
  H.forEach(function(h){okunan[h]=false;ls(function(){localStorage.removeItem(ON+'okundu-'+h)})});ciz();
});
oku();ciz();
DDFX.giris($$('section.halka'));DDFX.bant($('#bant'));

/* menüde bulunulan bölümü işaretle */
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        $$('#chips a').forEach(function(a){a.removeAttribute('aria-current')});
        var a=$('#chips a[href="#'+e.target.id+'"]');
        a.setAttribute('aria-current','true');
        var ch=$('#chips');
        if(ch.scrollWidth>ch.clientWidth){ch.scrollLeft=a.offsetLeft-ch.clientWidth/2+a.offsetWidth/2}
      }
    });
  },{rootMargin:'-30% 0px -60% 0px'});
  $$('section.halka').forEach(function(s){io.observe(s)});
}

