var SEKIL = {
  dna:function(){
    var yl=[["A","T"],["G","C"],["T","A"],["C","G"],["A","T"],["G","C"]], s='';
    s+='<line class="sv-c" x1="80" y1="24" x2="80" y2="216" style="stroke-width:6;stroke:var(--ana)"/>'+
       '<line class="sv-c" x1="220" y1="24" x2="220" y2="216" style="stroke-width:6;stroke:var(--ana)"/>';
    yl.forEach(function(p,i){
      var y=44+i*32;
      s+='<line class="sv-c" x1="100" y1="'+y+'" x2="200" y2="'+y+'" style="stroke-width:3;stroke:var(--yanlis)"/>'+
         '<text class="sv-m" x="88" y="'+(y+5)+'" font-weight="700">'+p[0]+'</text>'+
         '<text class="sv-m" x="204" y="'+(y+5)+'" font-weight="700">'+p[1]+'</text>';
    });
    s+='<text class="sv-m" x="22" y="124" font-weight="700">K</text><line class="sv-c" x1="40" y1="120" x2="76" y2="120"/>'+
       '<text class="sv-m" x="146" y="30" font-weight="700">L</text><line class="sv-c" x1="150" y1="34" x2="150" y2="41"/>';
    return svgSar("0 0 300 240","DNA'nın sadeleştirilmiş modeli: iki yanda uzun zincirler (K), aralarında basamaklar (L). Basamaklarda A–T, G–C, T–A, C–G, A–T, G–C baz çiftleri yazıyor.",s);
  },
  punnett:function(){
    var s='<text class="sv-ms" x="170" y="20" text-anchor="middle">Baba (Aa)</text>'+
      '<text class="sv-ms" x="12" y="140" transform="rotate(-90 12 140)" text-anchor="middle">Anne (Aa)</text>';
    var x0=90,y0=50,w=80,h=60;
    var cols=["A","a"], rows=["A","a"];
    cols.forEach(function(c,i){s+='<text class="sv-m" x="'+(x0+w*i+w/2)+'" y="'+(y0-6)+'" text-anchor="middle" font-weight="700">'+c+'</text>'});
    rows.forEach(function(r,j){s+='<text class="sv-m" x="'+(x0-14)+'" y="'+(y0+h*j+h/2+5)+'" text-anchor="middle" font-weight="700">'+r+'</text>'});
    var hu=[["AA","Aa"],["?","aa"]];
    for(var j=0;j<2;j++)for(var i=0;i<2;i++){
      s+='<rect x="'+(x0+w*i)+'" y="'+(y0+h*j)+'" width="'+w+'" height="'+h+'" class="sv-pt"/>'+
         '<text class="sv-m" x="'+(x0+w*i+w/2)+'" y="'+(y0+h*j+h/2+7)+'" text-anchor="middle" font-size="22" font-weight="700">'+hu[j][i]+'</text>';
    }
    return svgSar("0 0 340 190","Çaprazlama karesi. Üstte baba gametleri A ve a, solda anne gametleri A ve a. Kutular: sol üstte AA, sağ üstte Aa, sol altta soru işareti, sağ altta aa.",s);
  }
};
