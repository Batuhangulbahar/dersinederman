/* Dersime Derman · giriş, sınıf ve ders seçimi. Hash yönlendirmeli, tek sayfa. Ağ isteği yok. */
(function(){
  "use strict";
  var DERSLER = {
    "5": [
      {id:"fen", ad:"Fen Bilimleri", simge:"🔬", renk:"nane", not:"7 üniteli, 3B etkileşimli tek sayfa", dogrudan:"fen5/fen-bilimleri-5.html"},
      {id:"sosyal", ad:"Sosyal Bilgiler", simge:"🌍", renk:"gunes", not:"3 öğrenme alanı: konu anlatımı + teşhis",
        uniteler:[
          {ad:"Birlikte Yaşamak", a:"Gruplar ve roller, kültür, yardımlaşma", k:"sos5-unite1/ogr-kesif-sos5-unite1.html", t:"sos5-unite1/ogr-teshis-sos5-unite1.html"},
          {ad:"Evimiz Dünya", a:"Harita ve konum, çevre, afetler, komşularımız", k:"sos5-unite2/ogr-kesif-sos5-unite2.html", t:"sos5-unite2/ogr-teshis-sos5-unite2.html"},
          {ad:"Ortak Mirasımız", a:"Göbeklitepe, Anadolu ve Mezopotamya, ortak miras", k:"sos5-unite3/ogr-kesif-sos5-unite3.html", t:"sos5-unite3/ogr-teshis-sos5-unite3.html"}
        ]}
    ],
    "8": [
      {id:"fen", ad:"Fen Bilimleri", simge:"🧪", renk:"nane", not:"3 ünite: konu anlatımı + teşhis",
        uniteler:[
          {ad:"Mevsimler ve İklim", a:"Dünya'nın hareketleri, mevsimler, iklim", k:"fen8-unite1/ogr-kesif-fen8-unite1.html", t:"fen8-unite1/ogr-teshis-fen8-unite1.html"},
          {ad:"Yaşamı Kolaylaştıran Kuvvet", a:"Basit makineler ve iş kolaylığı", k:"fen8-unite2/ogr-kesif-fen8-unite2.html", t:"fen8-unite2/ogr-teshis-fen8-unite2.html"},
          {ad:"Yaşamın Gizemi", a:"DNA, kalıtım, mutasyon, adaptasyon", k:"fen8-unite3/ogr-kesif-fen8-unite3.html", t:"fen8-unite3/ogr-teshis-fen8-unite3.html"}
        ]},
      {id:"mat", ad:"Matematik", simge:"📐", renk:"mor", not:"3 tema: konu anlatımı + teşhis",
        uniteler:[
          {ad:"Sayılar ve Nicelikler", a:"Üslü ifadeler, karekök, gerçek sayılar", k:"mat8-unite1/ogr-kesif-mat8-unite1.html", t:"mat8-unite1/ogr-teshis-mat8-unite1.html"},
          {ad:"Cebirsel Düşünme ve Değişimler", a:"Koordinat sistemi, doğrusal fonksiyon, eğim", k:"mat8-unite2/ogr-kesif-mat8-unite2.html", t:"mat8-unite2/ogr-teshis-mat8-unite2.html"},
          {ad:"Geometrik Şekiller", a:"Üçgenler, eşlik ve benzerlik, Pisagor", k:"mat8-unite3/ogr-kesif-mat8-unite3.html", t:"mat8-unite3/ogr-teshis-mat8-unite3.html"}
        ]}
    ]
  };
  var SINIFLAR = [
    {n:"5", renk:"mercan", not:"Fen Bilimleri ve Sosyal Bilgiler"},
    {n:"8", renk:"pembe", not:"Fen Bilimleri ve Matematik"}
  ];
  var ekran = document.getElementById("ekran"), yol = document.getElementById("yol"),
      ana = document.getElementById("ana"), duyuru = document.getElementById("duyuru");

  function e(tag, attrs, kids){
    var el = document.createElement(tag);
    for (var k in (attrs||{})) {
      if (k === "class") el.className = attrs[k];
      else if (k === "text") el.textContent = attrs[k];
      else el.setAttribute(k, attrs[k]);
    }
    (kids||[]).forEach(function(c){ if (c) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function yolCiz(parcalar){
    yol.textContent = "";
    parcalar.forEach(function(p, i){
      yol.appendChild(p.href && i < parcalar.length-1
        ? e("a", {href:p.href, text:p.ad})
        : e("span", {"aria-current":"page", text:p.ad}));
    });
  }
  function bul(sinif){ return DERSLER[sinif]; }

  function girisEkrani(){
    return {baslik:"Dersime Derman", yol:[], dugum:e("section", {class:"ekran giris"}, [
      e("span", {class:"etiket", text:"✨ Oyna, öğren, güçlen"}),
      e("h1", {}, ["Hadi ", e("em", {text:"derse"}), " başlayalım!"]),
      e("p", {class:"alt-baslik", text:"Sınıfını seç, dersini seç; konu anlatımı ve teşhis testleriyle eksiklerini bul, kırık halkaları onar."}),
      e("a", {class:"dugme", href:"#/sinif"}, ["Başla ", e("span", {"aria-hidden":"true", text:"→︎"})]),
      e("ul", {class:"ozellikler"}, [
        e("li", {text:"🔒 Hesap yok"}), e("li", {text:"📱 Telefonda da çalışır"}), e("li", {text:"💾 İlerlemen cihazında kalır"})
      ])
    ])};
  }
  function sinifEkrani(){
    var liste = e("ul", {class:"izgara"}, SINIFLAR.map(function(s){
      return e("li", {}, [e("a", {class:"kart r-"+s.renk, href:"#/sinif/"+s.n}, [
        e("span", {class:"buyuk", text:s.n+"."}),
        e("h2", {text:s.n+". sınıf"}), e("p", {text:s.not}),
        e("span", {class:"git"}, ["Bu sınıfı seç ", e("span", {"aria-hidden":"true", text:"→︎"})])
      ])]);
    }));
    return {baslik:"Sınıfını seç", yol:[{ad:"Sınıf", href:"#/sinif"}], dugum:e("section", {class:"ekran"}, [
      e("div", {class:"baslik-blok"}, [e("h1", {text:"Hangi sınıftasın?"}), e("p", {text:"Birini seç, derslerini gösterelim."})]),
      liste,
      e("p", {class:"geri"}, [e("a", {class:"dugme ikincil", href:"#/", text:"← Ana sayfa"})])
    ])};
  }
  function dersEkrani(sinif){
    var d = bul(sinif); if (!d) return sinifEkrani();
    var liste = e("ul", {class:"izgara"}, d.map(function(c){
      var href = c.dogrudan || ("#/sinif/"+sinif+"/"+c.id);
      return e("li", {}, [e("a", {class:"kart r-"+c.renk, href:href}, [
        e("span", {class:"simge", "aria-hidden":"true", text:c.simge}),
        e("h2", {text:c.ad}), e("p", {text:c.not}),
        e("span", {class:"git"}, [c.dogrudan ? "Derse git " : "Ünitelere bak ", e("span", {"aria-hidden":"true", text:"→︎"})])
      ])]);
    }));
    return {baslik:sinif+". sınıf dersleri", yol:[{ad:"Sınıf", href:"#/sinif"},{ad:sinif+". sınıf", href:"#/sinif/"+sinif}],
      dugum:e("section", {class:"ekran"}, [
        e("div", {class:"baslik-blok"}, [e("h1", {text:sinif+". sınıf · Hangi ders?"}), e("p", {text:"Çalışmak istediğin dersi seç."})]),
        liste,
        e("p", {class:"geri"}, [e("a", {class:"dugme ikincil", href:"#/sinif", text:"← Sınıfı değiştir"})])
      ])};
  }
  function uniteEkrani(sinif, ders){
    var d = bul(sinif), c = d && d.filter(function(x){return x.id===ders;})[0];
    if (!c || !c.uniteler) return dersEkrani(sinif);
    var liste = e("ol", {class:"uniteler r-"+c.renk}, c.uniteler.map(function(u, i){
      return e("li", {class:"unite r-"+c.renk}, [
        e("span", {class:"no", "aria-hidden":"true", text:String(i+1)}),
        e("div", {class:"bilgi"}, [e("h2", {text:u.ad}), e("p", {text:u.a})]),
        e("div", {class:"eylem"}, [
          e("a", {href:u.k, "aria-label":u.ad+": konu anlatımı", text:"📖 Konu anlatımı"}),
          e("a", {class:"bos", href:u.t, "aria-label":u.ad+": teşhis testi", text:"🧩 Teşhis testi"})
        ])
      ]);
    }));
    liste.style.listStyle = "none"; liste.style.padding = "0";
    return {baslik:sinif+". sınıf "+c.ad, yol:[{ad:"Sınıf", href:"#/sinif"},{ad:sinif+". sınıf", href:"#/sinif/"+sinif},{ad:c.ad, href:"#/sinif/"+sinif+"/"+ders}],
      dugum:e("section", {class:"ekran"}, [
        e("div", {class:"baslik-blok"}, [e("h1", {text:sinif+". sınıf "+c.ad}), e("p", {text:"Önce konuyu oku, sonra teşhis testiyle kendini dene."})]),
        liste,
        e("p", {class:"geri"}, [e("a", {class:"dugme ikincil", href:"#/sinif/"+sinif, text:"← Derslere dön"})])
      ])};
  }

  var ilk = true;
  function ciz(){
    var p = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean), v;
    if (p[0] === "sinif" && p[1] && p[2]) v = uniteEkrani(p[1], p[2]);
    else if (p[0] === "sinif" && p[1]) v = dersEkrani(p[1]);
    else if (p[0] === "sinif") v = sinifEkrani();
    else v = girisEkrani();
    ekran.textContent = "";
    ekran.appendChild(v.dugum);
    yolCiz(v.yol.length ? [{ad:"Giriş", href:"#/"}].concat(v.yol) : []);
    document.title = v.baslik === "Dersime Derman" ? "Dersime Derman" : v.baslik + " · Dersime Derman";
    if (!ilk) { window.scrollTo(0, 0); var h = ekran.querySelector("h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({preventScroll:true}); } duyuru.textContent = document.title; }
    ilk = false;
  }
  window.addEventListener("hashchange", ciz);
  ciz();
})();
