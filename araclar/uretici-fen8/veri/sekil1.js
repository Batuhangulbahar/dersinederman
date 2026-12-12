var SEKIL = {
  donme:function(){
    var ic=okTanim("ok1")+
      '<ellipse class="sv-yor" cx="150" cy="100" rx="120" ry="60"/>'+
      '<circle class="sv-gunes" cx="150" cy="100" r="24"/>'+
      dunyaSvg(270,100,13,-1,0)+
      '<path class="sv-ok" d="'+yay(270,100,30,-130,130)+'" marker-end="url(#ok1)"/>'+
      '<text class="sv-m" x="306" y="62" font-weight="700">K</text>'+
      '<path class="sv-ok" d="M240,45 C225,38 200,38 175,42" marker-end="url(#ok1)"/>'+
      '<text class="sv-m" x="205" y="28" font-weight="700">L</text>'+
      '<text class="sv-ms" x="12" y="188">● Kuzey Kutbu</text>';
    return svgSar("0 0 360 200","Güneş’in çevresinde dönen bir yörünge üzerinde Dünya. Dünya’nın çevresinde K oku, yörünge üzerinde L oku var.",ic);
  },
  yorunge:function(){
    var ic='<ellipse class="sv-yor" cx="180" cy="100" rx="130" ry="62"/>'+
      '<circle class="sv-gunes" cx="180" cy="100" r="20"/>'+
      dunyaSvg(50,100,13,1,0)+
      dunyaSvg(180,162,13,0,-1)+
      dunyaSvg(310,100,13,-1,0)+
      dunyaSvg(180,40,13,0,1)+
      '<text class="sv-m" x="14" y="104" font-weight="700">K</text>'+
      '<text class="sv-m" x="196" y="184" font-weight="700">L</text>'+
      '<text class="sv-m" x="336" y="104" font-weight="700">M</text>'+
      '<text class="sv-m" x="196" y="36" font-weight="700">N</text>'+
      '<text class="sv-ms" x="12" y="212">● Kuzey Kutbu (koyu yarı: gece)</text>';
    return svgSar("0 0 360 220","Güneş ortada. Çevresinde yörüngede dört Dünya: solda K, altta L, sağda M, üstte N. Her Dünya’nın ekseni aynı yöne eğik çizilmiş; kırmızı nokta Kuzey Kutbu.",ic);
  },
  isin:function(){
    /* K: dik gelen demet (genişlik 60 -> yüzeyde 60); L: yüzeyle 45° yapan demet (yüzeyde ~85) */
    var ic='<line class="sv-g" x1="10" y1="150" x2="150" y2="150"/>'+
      '<polygon class="sv-isin" points="50,20 110,20 110,150 50,150"/>'+
      '<line class="sv-isinc" x1="50" y1="20" x2="50" y2="150"/><line class="sv-isinc" x1="110" y1="20" x2="110" y2="150"/>'+
      '<line class="sv-yuz" x1="10" y1="150" x2="150" y2="150"/>'+
      '<line class="sv-yuzv" x1="50" y1="150" x2="110" y2="150"/>'+
      '<text class="sv-m" x="72" y="176" font-weight="700">K</text>'+
      '<line class="sv-g" x1="180" y1="150" x2="410" y2="150"/>'+
      '<polygon class="sv-isin" points="170,20 255,20 345,150 260,150"/>'.replace("170,20 255,20 345,150 260,150","205,20 290,20 380,150 295,150")+
      '<line class="sv-isinc" x1="205" y1="20" x2="295" y2="150"/><line class="sv-isinc" x1="290" y1="20" x2="380" y2="150"/>'+
      '<line class="sv-yuz" x1="180" y1="150" x2="410" y2="150"/>'+
      '<line class="sv-yuzv" x1="295" y1="150" x2="380" y2="150"/>'+
      '<text class="sv-m" x="332" y="176" font-weight="700">L</text>';
    return svgSar("0 0 420 190","İki yüzey. K yüzeyine Güneş ışınları dik geliyor, aydınlanan kısım kısa. L yüzeyine ışınlar eğik geliyor, aydınlanan kısım daha uzun. İki ışın demetinin genişliği eşit.",ic);
  },
  hafta:function(){
    var g=["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"], t=[12,15,9,7,11,16,14], s='';
    for(var k=0;k<=20;k+=5){var y=170-k/20*140; s+='<line class="sv-g" x1="40" y1="'+y+'" x2="340" y2="'+y+'"/><text class="sv-ms" x="8" y="'+(y+4)+'">'+k+'</text>';}
    var pts=[];
    for(var i=0;i<7;i++){var x=62+i*43, yy=170-t[i]/20*140; pts.push(x+","+yy); s+='<circle class="sv-nokta" cx="'+x+'" cy="'+yy+'" r="4"/><text class="sv-ms" x="'+(x-12)+'" y="192">'+g[i]+'</text><text class="sv-m" x="'+(x-9)+'" y="'+(yy-9)+'">'+t[i]+'</text>';}
    s+='<polyline class="sv-cizgi2" points="'+pts.join(" ")+'"/><text class="sv-ms" x="8" y="18">Sıcaklık (°C)</text>';
    return svgSar("0 0 360 205","Bir haftalık günlük en yüksek sıcaklık grafiği: Pazartesi 12, Salı 15, Çarşamba 9, Perşembe 7, Cuma 11, Cumartesi 16, Pazar 14 derece.",s);
  },
  iklim:function(){
    var ay=["O","Ş","M","N","M","H","T","A","E","E","K","A"];
    var yag=[110,95,80,55,35,15,5,5,25,65,95,120], sic=[9,10,12,16,21,25,28,28,24,19,14,10], s='', pts=[];
    var taban=180;
    for(var k=0;k<=150;k+=50){var y=taban-k;s+='<line class="sv-g" x1="46" y1="'+y+'" x2="340" y2="'+y+'"/><text class="sv-ms" x="6" y="'+(y+4)+'">'+k+'</text>';}
    for(var k2=0;k2<=30;k2+=10){var y2=taban-k2/30*150;s+='<text class="sv-ms" x="346" y="'+(y2+4)+'">'+k2+'</text>';}
    for(var i=0;i<12;i++){var x=52+i*24;
      s+='<rect class="sv-bar" x="'+x+'" y="'+(taban-yag[i])+'" width="16" height="'+yag[i]+'"/><text class="sv-ms" x="'+(x+3)+'" y="198">'+ay[i]+'</text>';
      pts.push((x+8)+","+(taban-sic[i]/30*150));}
    s+='<polyline class="sv-cizgi2" points="'+pts.join(" ")+'"/>';
    s+='<text class="sv-ms" x="6" y="12">Yağış (mm) ▮</text><text class="sv-ms" x="226" y="12" style="fill:var(--yanlis)">— Sıcaklık (°C)</text>';
    return svgSar("0 0 380 210","Aylık grafik, Ocak’tan Aralık’a. Çubuklar yağış: Ocak 110 mm, Şubat 95, Mart 80, Nisan 55, Mayıs 35, Haziran 15, Temmuz 5, Ağustos 5, Eylül 25, Ekim 65, Kasım 95, Aralık 120. Çizgi sıcaklık: Ocak 9 derece, Temmuz 28 derece, Aralık 10 derece.",s);
  },
  golge:function(){
    function panel(yb,xs,ys,etiket,al){
      var top=yb-80, a=al*Math.PI/180, uz=80/Math.tan(a), sx=100-90*Math.cos(a), sy=top-90*Math.sin(a);
      return '<line class="sv-g" x1="10" y1="'+yb+'" x2="350" y2="'+yb+'"/>'+
        '<line class="sv-yuz" x1="100" y1="'+yb+'" x2="100" y2="'+top+'"/>'+
        '<line class="sv-isinc" x1="'+f1(sx)+'" y1="'+f1(sy)+'" x2="'+f1(100+uz)+'" y2="'+yb+'" marker-end="url(#okg)"/>'+
        '<circle class="sv-gunes" cx="'+f1(sx)+'" cy="'+f1(sy)+'" r="14"/>'+
        '<line class="sv-yuzv" x1="100" y1="'+yb+'" x2="'+f1(100+uz)+'" y2="'+yb+'"/>'+
        '<text class="sv-m" x="250" y="'+(yb+22)+'" font-weight="700">'+etiket+'</text>';
    }
    var ic=okTanim("okg")+panel(170,0,0,"K · sabah",30)+panel(360,0,0,"L · öğle",70);
    return svgSar("0 0 360 390","İki çizim. Üstte K, sabah: Güneş alçakta, dik çubuğun gölgesi uzun. Altta L, öğle: Güneş yüksekte, aynı çubuğun gölgesi kısa. Kırmızı çizgi gölgeyi gösteriyor.",ic);
  }
};
