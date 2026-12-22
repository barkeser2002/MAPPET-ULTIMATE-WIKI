# spawn.js — üst seviye kod

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   SPAWN - NECROPLASM & HELLFIRE  (Mappet Script)  v1.0
//   Cehennem enerjisiyle patlamalar, cehennem atesi ve olumcul isinlar
//
//   1) NECROPLASM PATLAMASI : yesil-beyaz bir enerji kuresi firlatir; carptigi yerde patlar,
//                              alan hasari + savrulma + yangin. Boyutu 3 kademe (Kucuk/Orta/Buyuk).
//   2) CEHENNEM ATESI       : bakilan noktada HELLFIRE SUTUNLARI firlar; icindekiler yanar,
//                              yavaslar ve saniyede iki kez hasar alir.
//   3) OLUMCUL ISIN         : gozlerinden/elinden kalin necroplasm isini; yonunu sen belirlersin,
//                              yoldaki herkesi deler (kanalize, 1.5 - 3 sn).
//   + HELLSPAWN AURASI      : yesil cehennem alevleri bedenini sarar, gozlerin yanar, hasarlarin %25 artar.
//
//   NEKROPLAZMA (enerji) her gucte harcanir, kendiliginden dolar.
//   LORE MODU (istege bagli): Spawn'in necroplasm'i SINIRLIDIR - rezerv her kullanimda azalir ve geri dolmaz.
//
//   Script adi Mappet panelinde "spawn_necroplasm" olmali (sonuna .js yazma).
//
//   BAGLANTILAR (Mappet esya olaylari / tuslar)
//   --------------------------------------
//   main        -> GUI (gucler, ayarlar, rehber)
//   patlama     -> Necroplasm patlamasi   (oneri: sol tik)
//   ates        -> Cehennem atesi         (oneri: sag tik)
//   isin        -> Olumcul isin           (oneri: shift + sag tik)
//   aura        -> Hellspawn aurasini ac/kapat
//   hsGiris / hsCikis -> oyuncu girisi / cikisi tetikleyicileri
//   hsAcil      -> yonetici: herkesin etkilerini temizler
// =====================================================================
var AYAR = {
```
