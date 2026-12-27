/* 2 · Kartlar: kartları kurar, sürükleme / ok / çubuk ile gezdirir */
(function(){
'use strict';
var H=window.DDH,
  $=function(s,k){return (k||document).querySelector(s)},
  dizi=function(x){return Array.prototype.slice.call(x)},
  sahne=$('.sahne'),ray=$('.ray'),kartlar=dizi(ray.children).filter(function(e){return e.tagName==='SECTION'}),
  cipler=dizi(document.querySelectorAll('#chips a')),onceki=$('#onceki'),sonraki=$('#sonraki'),simdi=$('.simdi'),
  SON=kartlar.length-1,cur=0,adim=1,x=0;

$('#kalabalik').innerHTML=DDINS(9);

/* her konu: solda çizim, sağda başlık + Oku/Dene/Yokla; yalnız parça alanı dikey kayar */
kartlar.forEach(function(s,i){
  s.tabIndex=-1;
  if(!s.classList.contains('halka'))return;
  H.bol(s);
  var sekil=$(':scope>figure',s),yan=document.createElement('div');yan.className='yan';
  dizi(s.children).forEach(function(c){if(c!==sekil)yan.appendChild(c)});s.appendChild(yan);
  $('.parcalar',yan).classList.add('kayan');
  var ileri=document.createElement('button');ileri.type='button';ileri.className='btn sonraki-konu';
  ileri.textContent=i===SON-1?'Test kartına geç':'Sonraki konu';
  ileri.onclick=function(){git(i+1)};
  $('.sag-alt',s).appendChild(ileri);
});

/* altta devamı varsa yumuşak solma */
function solma(k){k.classList.toggle('alti-var',k.scrollHeight-k.scrollTop-k.clientHeight>6)}
dizi(document.querySelectorAll('.parcalar')).forEach(function(k){
  k.addEventListener('scroll',function(){solma(k)},{passive:true});
  if(!window.ResizeObserver)return;
  var ro=new ResizeObserver(function(){solma(k)});ro.observe(k);
  dizi(k.querySelectorAll('.parca,.parca>*')).forEach(function(p){ro.observe(p)});
});

/* son karttaki sayaç */
var sayi=$('#ilerSayi'),sonSayi=$('#sonSayi');
function say(){sonSayi.textContent=sayi.textContent}say();
new MutationObserver(say).observe(sayi,{childList:true,characterData:true,subtree:true});

/* ---------- ray ---------- */
function ciz(v){
  x=v;ray.style.transform='translate3d('+(-v)+'px,0,0)';
  kartlar.forEach(function(k,i){
    var u=i*adim-v,d=Math.min(Math.abs(u)/adim,1);
    k.style.transformOrigin=u>0?'0 50%':'100% 50%';
    k.style.transform=d<.001?'':'scale('+(1-.05*d)+')';
    k.style.opacity=d<.001?'':1-.3*d;
  });
}
var yay=H.yay(0,ciz,{response:.42,sonum:.86});
function sinirla(i){return Math.max(0,Math.min(SON,i))}

function secim(){
  kartlar.forEach(function(k,i){k.inert=i!==cur});
  kartlar[cur].classList.add('gor');
  cipler.forEach(function(a,i){if(i===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  onceki.disabled=cur===0;sonraki.disabled=cur===SON;
  simdi.textContent=cur===SON?'Test':(cur+1)+'. '+$('.ad',cipler[cur]).textContent;
}
function git(i,hiz){
  i=sinirla(i);
  var eski=cur,odakta=kartlar[eski].contains(document.activeElement)||(document.activeElement===onceki&&i===0)||(document.activeElement===sonraki&&i===SON);
  cur=i;secim();yay.git(i*adim,hiz);
  if(i===eski)return;
  if(odakta)kartlar[i].focus({preventScroll:true});
  /* hareket kapalıyken kaydırma yerine kısa bir belirme */
  if(!H.acik&&kartlar[i].animate)kartlar[i].animate([{opacity:.25},{opacity:1}],200);
  history.replaceState(null,'','#'+kartlar[i].id);
}
function olc(){adim=kartlar[1].offsetLeft-kartlar[0].offsetLeft;yay.koy(cur*adim)}

onceki.onclick=function(){git(cur-1)};
sonraki.onclick=function(){git(cur+1)};
cipler.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();git(i)})});
document.addEventListener('keydown',function(e){
  if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  var y=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!y)return;
  e.preventDefault();git(cur+y);
});
function adresten(){for(var i=0;i<kartlar.length;i++)if('#'+kartlar[i].id===location.hash)return i;return -1}
window.addEventListener('hashchange',function(){var i=adresten();if(i>=0)git(i)});

/* ---------- sürükleme ---------- */
var p=null,surukledi=false,yakaladi=false,C=.55;
function lastik(v){
  var en=sahne.clientWidth,maks=SON*adim,tas=v<0?-v:v>maks?v-maks:0;
  if(!tas)return v;
  var az=tas*en*C/(en+C*tas);return v<0?-az:maks+az;
}
/* dirençli bölgede yakalanınca sıçramasın diye lastiğin tersi */
function ham(v){
  var en=sahne.clientWidth,maks=SON*adim,tas=v<0?-v:v>maks?v-maks:0;
  if(!tas)return v;
  var h=tas*en/(C*Math.max(en-tas,1));return v<0?-h:maks+h;
}
sahne.addEventListener('pointerdown',function(e){
  if(p||!e.isPrimary||e.button!==0)return;
  surukledi=false;
  var hareketli=Math.abs(x-cur*adim)>1;
  yakaladi=hareketli;
  if(hareketli)yay.dur(); /* uçarken dokunulan kart parmağın altında durur */
  p={id:e.pointerId,x0:e.clientX,y0:e.clientY,kilit:false,iz:[],hareketli:hareketli};
});
window.addEventListener('pointermove',function(e){
  if(!p||e.pointerId!==p.id)return;
  if(e.pointerType==='mouse'&&!(e.buttons&1)){birak();return}
  if(!p.kilit){
    var dx=e.clientX-p.x0,dy=e.clientY-p.y0;
    if(Math.abs(dx)<10&&Math.abs(dy)<10)return;
    if(Math.abs(dy)>=Math.abs(dx)){birak();return}
    p.kilit=true;yay.dur();p.x0=e.clientX;p.taban=ham(x);p.bas=sinirla(Math.round(x/adim));
    try{sahne.setPointerCapture(p.id)}catch(h){}
    sahne.classList.add('surukleniyor');window.getSelection().removeAllRanges();
    var gelen=kartlar[p.bas+(dx<0?1:-1)];if(gelen)gelen.classList.add('gor');
  }
  yay.koy(lastik(p.taban-(e.clientX-p.x0)));
  p.iz.push([e.timeStamp,x]);
  while(p.iz.length>2&&e.timeStamp-p.iz[0][0]>100)p.iz.shift();
});
function birak(e){
  var q=p;p=null;if(!q)return;
  sahne.classList.remove('surukleniyor');
  if(!q.kilit){if(q.hareketli)yay.git(cur*adim);return}
  surukledi=true;setTimeout(function(){surukledi=false},0);
  var ilk=q.iz[0],son=q.iz[q.iz.length-1],v=0;
  if(ilk&&son&&son[0]>ilk[0]&&(!e||e.timeStamp-son[0]<80))v=(son[1]-ilk[1])/(son[0]-ilk[0])*1000;
  /* hızın götüreceği yere en yakın kart; bir seferde en çok bir kart */
  var hedef=Math.round((x+v*.499)/adim);
  git(Math.max(q.bas-1,Math.min(q.bas+1,hedef)),v);
}
function son(e){if(p&&e.pointerId===p.id)birak(e)}
window.addEventListener('pointerup',son);
window.addEventListener('pointercancel',son);
sahne.addEventListener('dragstart',function(e){e.preventDefault()});
sahne.addEventListener('click',function(e){
  if(surukledi){surukledi=false;e.preventDefault();e.stopPropagation();return}
  /* yandaki kartın kenarına dokunma; uçan rayı tutmak gezinme sayılmaz */
  if(yakaladi||(e.target!==sahne&&e.target!==ray))return;
  var r=kartlar[cur].getBoundingClientRect();
  if(e.clientX<r.left)git(cur-1);else if(e.clientX>r.right)git(cur+1);
},true);

var bas=adresten();cur=bas<0?0:bas;secim();olc();
window.addEventListener('resize',olc);
})();
