/* Efektler: anime.js (animasyon), canvas-confetti (kutlama), vanta+three (başlık bandı). Hepsi isteğe bağlı:
   paket yoksa, WebGL yoksa ya da prefers-reduced-motion açıksa sessizce atlanır; sayfa aynen çalışır. */
(function(g){
'use strict';
var mq=g.matchMedia?g.matchMedia('(prefers-reduced-motion: reduce)'):null;
function azalt(){return !!(mq&&mq.matches)}
function can(){return !azalt()&&g.anime&&typeof g.anime.animate==='function'}
function guvenli(f){try{return f()}catch(e){return null}}
var FX={
  azalt:azalt,
  /* kartların girişi: görününce bir kez, hafifçe yukarıdan */
  giris:function(liste){
    if(!can()||!('IntersectionObserver' in g))return;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;io.unobserve(e.target);
      guvenli(function(){g.anime.animate(e.target,{opacity:[0,1],translateY:[16,0],duration:420,ease:'outCubic'})});
    })},{threshold:.05});
    liste.forEach(function(el){io.observe(el)});
  },
  /* doğru cevapta şık zıplaması */
  zipla:function(el){
    if(!can()||!el)return;
    guvenli(function(){g.anime.animate(el,{scale:[1,1.06,.98,1],duration:480,ease:'outQuad'})});
  },
  /* rozet açılması */
  rozet:function(el){
    if(!can()||!el)return;
    guvenli(function(){g.anime.animate(el,{scale:[0,1.4,1],rotate:[-25,0],duration:520,ease:'outBack'})});
  },
  /* ilerleme çubuğunun dolması (son değer her durumda satır içi atanır) */
  cubuk:function(el,once,simdi){
    el.style.width=simdi+'%';
    if(!can())return;
    guvenli(function(){g.anime.animate(el,{width:[once+'%',simdi+'%'],duration:500,ease:'outCubic'})});
  },
  /* kısa konfeti: en çok bir kez çağrılır; küçük, 28 parça */
  konfeti:function(){
    if(azalt()||typeof g.confetti!=='function')return;
    guvenli(function(){
      g.confetti({particleCount:28,spread:60,startVelocity:28,ticks:90,gravity:1.1,scalar:.9,origin:{y:.35},disableForReducedMotion:true,
        colors:['#ff7a59','#ffb703','#2a9d8f','#7aa7ff','#c58bff']});
    });
  },
  /* başlık bandında yumuşak dalga: Vanta WAVES; renkler tema değişkeninden */
  bant:function(el){
    if(!el||azalt()||!g.VANTA||!g.THREE||!g.VANTA.WAVES)return null;
    var cv=document.createElement('canvas');
    try{if(!(cv.getContext('webgl')||cv.getContext('experimental-webgl')))return null}catch(e){return null}
    var ef=guvenli(function(){
      var renk=getComputedStyle(el).getPropertyValue('--bant').trim()||'#ffa98a';
      return g.VANTA.WAVES({el:el,mouseControls:false,touchControls:false,gyroControls:false,
        color:parseInt(renk.replace('#',''),16),shininess:18,waveHeight:9,waveSpeed:.5,zoom:.9,scale:1,scaleMobile:1,forceAnimate:false});
    });
    if(!ef)return null;
    /* düşük FPS (~25) */
    var son=0,eski=ef.animationLoop;
    ef.animationLoop=function(){var n=performance.now();if(n-son<40){ef.req=requestAnimationFrame(ef.animationLoop);return}son=n;return eski.call(ef)};
    /* yönetim: azaltılmış hareket açılırsa kapat; renk şeması değişirse yeniden başlat */
    var kapat=function(){guvenli(function(){ef.destroy()})};
    if(mq&&mq.addEventListener)mq.addEventListener('change',function(){if(azalt())kapat()});
    return ef;
  }
};
g.DDFX=FX;
})(window);
