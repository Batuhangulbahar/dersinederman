/* Konu çizimlerinin ortak parçaları: aynı küçük insanlar, tek renk ailesi. Sahneler cizim1.js, cizim2.js, cizim3.js içinde. */
(function(){
/* K ana renk, P açığı, S ve Y yan renkler: her öğrenme alanı kendi ailesinde */
var R={1:['#c8654e','#eab3a4','#e0ac4a','#5f9b83'],2:['#4f8d70','#a9cfb9','#e0ac4a','#c8654e'],3:['#b98d2e','#e8d19a','#c8654e','#5f9b83']}[document.documentElement.getAttribute('data-alan')||1];
var K=R[0],P=R[1],S=R[2],Y=R[3],L='#4b3a44',B='#fff',T=['#f2c9a5','#c98d63','#f6d9bd','#8d5a3c'],SAC=['#3b2a2a','#6b4027','#2b2228','#a8682f'];
var i=0;function ins(x,y,r,o){o=o||{};var t=o.t===undefined?i%4:o.t,s=o.b||1;i++;return '<g transform="translate('+x+' '+y+') scale('+(o.c?-s:s)+' '+s+')"><g class="ins" style="--g:'+(i%8)+'">'+(o.kol||'')+'<path fill="'+r+'" d="M-16 0V-24a16 16 0 0 1 32 0V0a4 4 0 0 1-4 4h-24a4 4 0 0 1-4-4z"/><circle cy="-53" r="14" fill="'+T[t]+'"/><path fill="'+SAC[t]+'" d="M-15-51a15 16 0 0 1 30 0c-5-8-11-9-15-9s-10 1-15 9z"/><circle cx="-5" cy="-51" r="1.7" fill="#2b2228"/><circle cx="5" cy="-51" r="1.7" fill="#2b2228"/><path d="M-4-45q4 4 8 0" fill="none" stroke="#2b2228" stroke-width="1.6" stroke-linecap="round"/>'+(o.ek||'')+'</g></g>'}
function kol(r,d){return '<path d="'+d+'" fill="none" stroke="'+r+'" stroke-width="8" stroke-linecap="round"/>'}
function yer(y){return '<ellipse cx="160" cy="'+y+'" rx="140" ry="13" fill="'+L+'" opacity=".09"/>'}
function kut(x,y,w,h,r,q){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(q||6)+'" fill="'+r+'"/>'}
function yaz(x,y,t,b,r){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+(b||13)+'" font-weight="700" fill="'+(r||L)+'">'+t+'</text>'}
/* DDCIZ.sahneler({h1:function(){return '<svg içi>'},…},{h1:'x y en boy'}): figure[data-cizim="h1"] içine çizer */
window.DDCIZ={ins:ins,kol:kol,yer:yer,kut:kut,yaz:yaz,K:K,P:P,S:S,Y:Y,L:L,B:B,sahneler:function(C,kutu){
  document.querySelectorAll('[data-cizim]').forEach(function(f){var h=f.getAttribute('data-cizim');if(!C[h])return;i=+h.slice(1);
    f.innerHTML='<svg viewBox="'+(kutu&&kutu[h]||'0 4 320 230')+'" aria-hidden="true">'+C[h]()+'</svg>'})}};
window.DDINS=function(n){i=n;var r=[K,S,Y,P];return Array.apply(null,Array(n)).map(function(_,j){var o=n>1?j/(n-1)*2-1:0;return ins(60+j*(680/(n-1)),150-Math.cos(o*1.5)*24,r[j%4],{b:1.35+(j%3===1?-.3:0)})}).join('')};
})();
