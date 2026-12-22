# lokipaket.js — üst seviye kod

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
// ---------------------------------------------------
//  SNBT AYRISTIRMA
// ---------------------------------------------------
// ---------------------------------------------------
//  KARAKTERE EKLI ANIMASYON (Animation blogu) - yakala / geri yaz
// ---------------------------------------------------
// ---------------------------------------------------
//  POZ PARAMETRELERI
//   tb: 1 ise karakterin kendi pozu taban alinir (hicbir sey eklenmezse "pozu degistirme")
//   ka: 0..1 "eller arkada" agirligi      kom: 0..1 one egilirken bacaklari dik tutma orani
//   ay: kalca yuksekligi (piksel)         arx/ary/arz: gövde+bacak egimi (anchor): one / donme / yana yatma
//   bx/by/bz: govde   hx/hy/hz: kafa
//   rax/ray/raz: sag kol (ileri / donme / disa ac)     lax...: sol kol
//   rlx/rly/rlz: sag bacak (ileri / donme / disa ac)   llx...: sol bacak
// ---------------------------------------------------
var PARAMETRELER = ["tb", "ka", "kom", "ay", "arx", "ary", "arz", "bx", "by", "bz", "hx", "hy", "hz", "rax", "ray", "raz", "lax", "lay", "laz", "rlx", "rly", "rlz", "llx", "lly", "llz"];
// ---------------------------------------------------
//  ANIMASYONLAR
//  d.t: zaman (tick)   d.faz: adim fazi   d.vs: yatay hiz (blok/tick)
//  d.vy: dikey hiz     d.dyaw: donus hizi (derece/tick)   d.vlat: yana hiz (sag + / sol -)
// ---------------------------------------------------
var DURUM_ADLARI = {
    bekle: "Yerinde (animasyon yok)", yuru: "Yavas yuruyus (eller arkada)", kosu: "Kosu",
    ucus: "Ucus (elytra)", yavasucus: "Yavas ucus", hover: "Havada duragan", inis: "Kahraman inisi", selam: "Loki selami"
};
// Test modunda sirayla oynatilan durumlar: [durum, sahte yatay hiz, sahte dikey hiz, etiket]
```
