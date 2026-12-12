var SEKIL = {
  kaldirac:function(){
    var ic=okTanim("okk")+
      '<polygon points="104,104 90,134 118,134" style="fill:var(--soluk)"/>'+
      '<rect x="40" y="96" width="320" height="8" rx="2" style="fill:var(--metin)"/>'+
      '<rect x="22" y="56" width="36" height="40" rx="3" class="sv-pt"/><text class="sv-m" x="26" y="81" font-weight="700">80 N</text>'+
      '<line class="sv-ok" x1="360" y1="30" x2="360" y2="92" marker-end="url(#okk)"/><text class="sv-m" x="338" y="22" font-weight="700">F = ?</text>'+
      '<line class="sv-g" x1="40" y1="150" x2="104" y2="150"/><text class="sv-ms" x="46" y="168">20 cm</text>'+
      '<line class="sv-g" x1="104" y1="150" x2="360" y2="150"/><text class="sv-ms" x="212" y="168">80 cm</text>'+
      '<text class="sv-ms" x="76" y="152" style="display:none"></text>'+
      '<text class="sv-ms" x="122" y="128">destek</text>';
    return svgSar("0 0 400 180","Bir kaldıraç çubuğu. Soldan 20 santimetre uzakta destek noktası var. Çubuğun sol ucunda 80 Newton'luk yük asılı. Çubuğun sağ ucunda, destek noktasına 80 santimetre uzakta, aşağı yönlü bilinmeyen F kuvveti uygulanıyor.",ic);
  },
  makara:function(){
    var ic=okTanim("okm")+
      '<line x1="60" y1="10" x2="260" y2="10" style="stroke:var(--metin);stroke-width:5"/>'+
      '<line class="sv-c" x1="152" y1="10" x2="152" y2="34"/>'+
      '<circle class="sv-pt" cx="152" cy="50" r="16"/><circle cx="152" cy="50" r="2.5" style="fill:var(--metin)"/>'+
      '<circle class="sv-pt" cx="120" cy="120" r="16"/><circle cx="120" cy="120" r="2.5" style="fill:var(--metin)"/>'+
      '<path class="sv-c" d="M104,10 V120 A16,16 0 0 0 136,120 V50 A16,16 0 0 1 168,50 V150" style="stroke-width:2"/>'+
      '<line class="sv-c" x1="120" y1="136" x2="120" y2="156"/>'+
      '<rect x="98" y="156" width="44" height="28" rx="3" class="sv-pt"/><text class="sv-m" x="104" y="175" font-weight="700">60 N</text>'+
      '<line class="sv-ok" x1="168" y1="150" x2="168" y2="196" marker-end="url(#okm)"/><text class="sv-m" x="180" y="186" font-weight="700">F = ?</text>'+
      '<text class="sv-ms" x="178" y="54">sabit</text><text class="sv-ms" x="12" y="124">hareketli</text>';
    return svgSar("0 0 260 205","Tavana bağlı bir makara düzeneği. Üstte bir sabit makara, altta bir hareketli makara var. Hareketli makaradan 60 Newton'luk yük asılı. İpin bir ucu tavana bağlı, ip hareketli makaranın altından geçip sabit makaranın üstünden aşağı iniyor ve ucunda F kuvveti uygulanıyor.",ic);
  },
  egik:function(){
    var ic='<line class="sv-g" x1="10" y1="150" x2="410" y2="150"/>'+
      '<polygon points="20,150 106.6,150 106.6,100" class="sv-isin"/>'.replace('106.6,150 106.6,100','106.6,150 106.6,100')+
      '<line class="sv-yuz" x1="20" y1="150" x2="106.6" y2="100" /><line class="sv-g" x1="106.6" y1="100" x2="106.6" y2="150"/>'+
      '<text class="sv-m" x="30" y="86" font-weight="700">K · 2 m</text>'+
      '<polygon points="150,150 343.6,150 343.6,100" class="sv-isin"/>'+
      '<line class="sv-yuz" x1="150" y1="150" x2="343.6" y2="100"/><line class="sv-g" x1="343.6" y1="100" x2="343.6" y2="150"/>'+
      '<text class="sv-m" x="200" y="86" font-weight="700">L · 4 m</text>'+
      '<text class="sv-ms" x="108" y="172">Yükseklik iki rampada da aynı</text>';
    return svgSar("0 0 420 185","İki rampa. K rampası 2 metre uzunlukta ve daha dik. L rampası 4 metre uzunlukta ve daha yatık. İki rampa da aynı yüksekliğe çıkıyor.",ic);
  }
};
