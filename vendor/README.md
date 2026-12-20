# vendor/ — dış paketler (yerel kopya, CDN yok)

Sosyal 5 sayfalarının görsel efektleri için kullanılır. Dosyalar resmî npm kayıt defterinden (`npm pack <paket>@<sürüm> --ignore-scripts`) alınan paket arşivlerinin içinden, **değiştirilmeden** kopyalanmıştır. Sürümler sabittir; güncellemek için sürümü, sha256'yı ve bu dosyayı birlikte değiştirin. Hiçbiri ağa istek yapmaz; sayfalar çevrimdışı çalışır.

| Dosya | Paket | Sürüm | Lisans | Kaynak | sha256 |
|---|---|---|---|---|---|
| `anime.umd.min.js` | animejs (Julian Garnier) | 5.1.0 | MIT | https://registry.npmjs.org/animejs/-/animejs-5.1.0.tgz (`dist/bundles/anime.umd.min.js`) | `9df840054841d06180fd6c745210647316baaef08b63b066497c38c4590defd2` |
| `confetti.browser.js` | canvas-confetti | 1.9.4 | ISC | https://registry.npmjs.org/canvas-confetti/-/canvas-confetti-1.9.4.tgz (`dist/confetti.browser.js`) | `49f4bcbc56e7ceb5c3d25d13db1d0da965b6cd1c8a54a707bb055be0685b0a95` |
| `three.min.js` | three | 0.134.0 | MIT | https://registry.npmjs.org/three/-/three-0.134.0.tgz (`build/three.min.js`) | `74782bdbcf6518f7745ed77035968fcae95ed4ab5c9a0f90cf646a69c20785ec` |
| `vanta.waves.min.js` | vanta | 0.5.24 | MIT | https://registry.npmjs.org/vanta/-/vanta-0.5.24.tgz (`dist/vanta.waves.min.js`) | `60a30382a898ae570dd0e88ac903fac9273fd188ae8c8d1984200b9ebd89237d` |

Lisans metinleri: `LICENSE-*` dosyaları.

**three sürümü neden 0.134.0:** Vanta 0.5.x, three r134 genel (`THREE`) nesnesine göre yazılmıştır; yeni three sürümleri `build/three.min.js` dosyasını artık sunmaz.

## Kullanım
- Keşif sayfaları: anime + confetti + three + vanta (başlık bandı).
- Teşhis sayfaları: yalnız anime + confetti (shader yok).
- `index.html` Sosyal sekmesi: sekme ilk açılınca three/vanta/anime tembel yüklenir; diğer sekmeler ağır dosyayı indirmez.
- `prefers-reduced-motion: reduce` iken animasyon, konfeti ve shader kapalıdır; WebGL yoksa CSS gradyan zemin kalır.
- Doğrulama: `sha256sum vendor/*.js` değerleri yukarıdakiyle eşleşmeli.
