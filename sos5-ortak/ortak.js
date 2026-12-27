/* Sosyal 5 konu kartlarının ortak betiği: hareket düğmesi, yay, efektler, "Doğrusu ne?" kutusu, Oku/Dene/Yokla bölmesi */
(function(g){
'use strict';
var kok=document.documentElement,mq=g.matchMedia('(prefers-reduced-motion: reduce)'),AN='dd-sos5-hareket';
function ls(f){try{return f()}catch(e){return null}}
if(/[?&]hareket=1/.test(location.search))ls(function(){localStorage.setItem(AN,'1')});
var secim=ls(function(){return localStorage.getItem(AN)}),acik=secim==='1'||(secim!=='0'&&!mq.matches),dinleyen=[];
kok.classList.toggle('hareket',acik);
var H=g.DDH={get acik(){return acik},dinle:function(f){dinleyen.push(f)},
  degistir:function(){acik=!acik;ls(function(){localStorage.setItem(AN,acik?'1':'0')});kok.classList.toggle('hareket',acik);yaz();dinleyen.forEach(function(f){f(acik)})}};
function yaz(){document.querySelectorAll('[data-hareket]').forEach(function(b){b.textContent=acik?'Hareketi kapat':'Hareketi aç'})}

/* yay: response saniye, sonum 1 = sekmez. Hedef değişince hız korunur, yarıda yakalanabilir. */
H.yay=function(x,ciz,o){o=o||{};var v=0,t=x,w=2*Math.PI/(o.response||.4),z=o.sonum||1,no=0,son=0;
  function tik(n){var dt=Math.min((n-son)/1000,.05);son=n;for(var k=Math.ceil(dt/.004),d=dt/k,i=0;i<k;i++){v+=(-w*w*(x-t)-2*z*w*v)*d;x+=v*d}
    if(Math.abs(x-t)<.3&&Math.abs(v)<4){x=t;v=0;no=0;ciz(x);return}ciz(x);no=requestAnimationFrame(tik)}
  return{git:function(h,hiz){t=h;if(hiz!==undefined)v=hiz;if(!acik){this.dur();x=h;v=0;ciz(x);return}if(!no){son=performance.now();no=requestAnimationFrame(tik)}},
    dur:function(){cancelAnimationFrame(no);no=0;v=0},koy:function(h){this.dur();x=t=h;ciz(x)},get x(){return x}}};

function oynat(el,k,s,e){if(acik&&el&&el.animate)el.animate(k,{duration:s,easing:e||'cubic-bezier(.2,.8,.2,1)'})}
var sevinc=[];
g.DDFX={azalt:function(){return !acik},sevin:function(f){sevinc.push(f)},bant:function(){return null},
  giris:function(l){if(g.DDTEK||!('IntersectionObserver' in g))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('gor');
    oynat(e.target.querySelector('.yazi')||e.target,[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],560)})},{threshold:.12});l.forEach(function(x){io.observe(x)})},
  zipla:function(el){oynat(el,[{transform:'scale(1)'},{transform:'scale(1.035)'},{transform:'scale(1)'}],380);sevinc.forEach(function(f){f()})},
  rozet:function(el){oynat(el,[{transform:'scale(.2)',opacity:0},{transform:'scale(1)',opacity:1}],320)},
  cubuk:function(el,a,b){el.style.width=b+'%'},
  konfeti:function(){if(acik&&g.confetti)g.confetti({particleCount:36,spread:70,startVelocity:30,ticks:110,scalar:.9,origin:{y:.4},colors:['#c8654e','#e8a898','#e0ac4a','#5f9b83']})}};

/* "Doğru sanılan yanlış": önce söz görünür, doğrusu düğmeyle açılır */
document.querySelectorAll('.yanilgi').forEach(function(k){var m=k.textContent.replace(/\s+/g,' ').match(/yanlış\s*(["“].+?["”])\s*(?:Hayır\.\s*)?(.+)$/);if(!m)return;
  k.innerHTML='<span class="ust-yazi">Doğru sanılan yanlış</span><p class="soz"></p><button type="button" class="btn">Doğrusu ne?</button><p class="dogrusu" aria-live="polite"></p>';
  k.querySelector('.soz').textContent=m[1];var b=k.querySelector('button'),d=k.querySelector('.dogrusu');
  b.onclick=function(){d.textContent=m[2].trim();k.classList.add('acildi');b.remove();oynat(d,[{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],320)}});

/* bölümü Oku / Dene / Yokla parçalarına ayırır; üstteki seçici kayan zeminli */
H.bol=function(s){var P={Oku:[],Dene:[],Yokla:[]},bas=s.querySelector('h2');[].slice.call(s.children).forEach(function(c){if(c===bas||c.tagName==='FIGURE')return;P[c.classList.contains('dene')?'Dene':c.matches('.yokla,.sag-alt')?'Yokla':'Oku'].push(c)});
  var ad=Object.keys(P).filter(function(a){return P[a].length}),sec=document.createElement('div');sec.className='secici';sec.setAttribute('role','tablist');sec.innerHTML='<i></i>';sec.style.setProperty('--n',ad.length);bas.after(sec);
  var kap=document.createElement('div');kap.className='parcalar';sec.after(kap);
  var par=ad.map(function(a,i){var d=document.createElement('div'),b=document.createElement('button');d.className='parca';d.id=s.id+'-'+a;d.setAttribute('role','tabpanel');P[a].forEach(function(c){d.appendChild(c)});kap.appendChild(d);
    b.type='button';b.textContent=a;b.setAttribute('role','tab');b.setAttribute('aria-controls',d.id);b.onclick=function(){ac(i,true)};sec.appendChild(b);
    if(i<ad.length-1){var ileri=document.createElement('button');ileri.type='button';ileri.className='btn birincil ileri';ileri.textContent=ad[i+1]==='Dene'?'Şimdi dene':'Kendini yokla';ileri.onclick=function(){ac(i+1,true)};d.appendChild(ileri)}return d});
  var simdi=-1;function ac(i,oyna){var eski=simdi;simdi=i;sec.style.setProperty('--i',i);[].forEach.call(sec.querySelectorAll('button'),function(b,j){b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});par.forEach(function(p,j){p.hidden=j!==i});
    (kap.closest('.kayan')||kap).scrollTop=0;if(oyna&&eski!==i)oynat(par[i],[{opacity:0,transform:'translateX('+(i>eski?24:-24)+'px)'},{opacity:1,transform:'none'}],320)}
  sec.addEventListener('keydown',function(e){var y=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!y)return;e.stopPropagation();ac((simdi+y+ad.length)%ad.length,true);sec.querySelectorAll('button')[simdi].focus()});
  ac(0);return ac};
H.oynat=oynat;
document.addEventListener('click',function(e){if(e.target.closest('[data-hareket]'))H.degistir()});yaz();
})(window);
