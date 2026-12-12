/* ---------- (2) DNA baz eşleştirme ---------- */
(function(){
  var kap=$('#dnaOyun'); if(!kap) return;
  var ES={A:'T',T:'A',G:'C',C:'G'}, B=['A','T','G','C'], dizi=[], dogru=0;
  function yeni(){
    dizi=[];for(var i=0;i<6;i++)dizi.push(B[Math.floor(Math.random()*4)]);
    dogru=0;kap.innerHTML='';
    dizi.forEach(function(b,i){
      var k=document.createElement('div');k.className='kart';
      var h=document.createElement('h4');h.textContent='Üst zincir: '+b;k.appendChild(h);
      var g=document.createElement('div');g.className='satir';g.setAttribute('role','group');g.setAttribute('aria-label',(i+1)+'. baz '+b+' için eş');
      var msg=document.createElement('p');msg.className='geri';msg.setAttribute('aria-live','polite');
      var tamam=false;
      B.forEach(function(x){
        var bt=document.createElement('button');bt.type='button';bt.className='btn';bt.textContent=x;
        bt.addEventListener('click',function(){
          if(tamam)return;
          if(x===ES[b]){tamam=true;bt.classList.add('birincil');msg.className='geri d';msg.textContent='Doğru: '+b+' ile '+x+' eşleşir.';dogru++;
            Array.prototype.forEach.call(g.children,function(c){c.disabled=true});updateOzet();}
          else{bt.disabled=true;msg.className='geri y';msg.textContent='Olmadı. A ile T, G ile C eşleşir.';}
        });
        g.appendChild(bt);
      });
      k.appendChild(g);k.appendChild(msg);kap.appendChild(k);
    });
    updateOzet();
  }
  function updateOzet(){$('#dnaOzet').textContent='Doğru eşleşme: '+dogru+'/6'+(dogru===6?' — hepsini buldun!':'')}
  $('#dnaYeni').addEventListener('click',yeni);yeni();
})();
/* ---------- (3) çaprazlama karesi ---------- */
(function(){
  var sa=$('#cpAnne'),sb=$('#cpBaba'),tb=$('#cpKare'); if(!sa||!sb||!tb) return;
  function sirala(g){return g.charAt(0)===g.charAt(1)?g:'Aa'}
  function ciz(){
    var a=sa.value,b=sb.value, ga=[a.charAt(0),a.charAt(1)], gb=[b.charAt(0),b.charAt(1)];
    var cell=function(x,y){var s=[x,y].sort();return s[0]+s[1]}; /* 'A' < 'a' */
    var sonuc=[], say={AA:0,Aa:0,aa:0};
    var h='<thead><tr><th style="border:1px solid var(--cizgi);padding:.4rem" scope="col"></th>';
    gb.forEach(function(x){h+='<th scope="col" style="border:1px solid var(--cizgi);padding:.4rem;text-align:center">'+x+' (baba)</th>'});
    h+='</tr></thead><tbody>';
    ga.forEach(function(x){
      h+='<tr><th scope="row" style="border:1px solid var(--cizgi);padding:.4rem">'+x+' (anne)</th>';
      gb.forEach(function(y){var c=cell(x,y);say[c]++;h+='<td style="border:1px solid var(--cizgi);padding:.4rem;text-align:center;font-size:1.2rem;font-weight:700">'+c+'<br><span style="font-size:.9rem;font-weight:400">'+(c==='aa'?'kırışık':'yuvarlak')+'</span></td>'});
      h+='</tr>';
    });
    h+='</tbody>';
    tb.innerHTML='<caption class="not" style="text-align:left">Çaprazlama karesi (A: yuvarlak, baskın; a: kırışık, çekinik)</caption>'+h;
    var g=[];['AA','Aa','aa'].forEach(function(k){if(say[k])g.push(say[k]+' '+k)});
    $('#cpGeno').textContent=g.join(' : ');
    var yu=say.AA+say.Aa,kr=say.aa;
    $('#cpFeno').textContent=kr===0?'4 yuvarlak : 0 kırışık':yu===0?'0 yuvarlak : 4 kırışık':yu+' yuvarlak : '+kr+' kırışık';
    $('#cpOzet').textContent= a+' × '+b+': her kutu yavruların %25\'idir. '+(kr===0?'Hiç kırışık tohum beklenmez.':yu===0?'Bütün yavrular kırışık olur.':'Kırışık tohumlu yavru olasılığı %'+(kr*25)+'.');
  }
  sa.addEventListener('change',ciz);sb.addEventListener('change',ciz);ciz();
})();
