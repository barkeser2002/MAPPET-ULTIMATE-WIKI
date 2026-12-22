# IstanbulBeyefendisi.js — üst seviye kod

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var K_NABIZ = "bey_nabiz";
var K_ORIJ = "bey_orijinal";
// Varsayilan Alex/Steve pozu (morph'ta CustomPose yoksa kullanilir)
var UZUV_SIRASI = ["anchor", "body", "head", "left_arm", "right_arm", "left_leg", "right_leg", "bodywear", "left_armwear", "right_armwear", "left_legwear", "right_legwear", "outer"];
var ALEX_P = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0],
    left_arm: [5.5, -2, 0], right_arm: [-5.5, -2, 0], left_leg: [2, -12, 0], right_leg: [-2, -12, 0],
    bodywear: [0, -6, 0], left_armwear: [0, -4, 0], right_armwear: [0, -4, 0],
    left_legwear: [0, -6, 0], right_legwear: [0, -6, 0], outer: [0, 4, 0]
};
// ---------------------------------------------------
//  POZ PARAMETRELERI (niyet cinsinden; isaretler yazarken uygulanir)
//   ay: kalca yuksekligi (piksel)   arx/ary/arz: govde+bacak egimi: one / donme / yana yatma
//   bx/by/bz: govde (burulma, yana sallanma)   hx/hy/hz: kafa (hx pozitif = asagi bakis)
//   rax/ray/raz: sag kol (ileri kaldir / donme / disa ac)    lax...: sol kol
//   rlx/rly/rlz: sag bacak                                    llx...: sol bacak
//   ka: 0..1 "eller arkada" agirligi      kom: 0..1 one egilirken bacaklari dik tutma orani
//   tb: 1 ise karakterin kendi pozu taban alinir
// ---------------------------------------------------
var PARAMETRELER = ["tb", "ka", "kom", "ay", "arx", "ary", "arz", "bx", "by", "bz", "hx", "hy", "hz", "rax", "ray", "raz", "lax", "lay", "laz", "rlx", "rly", "rlz", "llx", "lly", "llz"];
// ---------------------------------------------------
//  ANIMASYONLAR (ISTANBUL BEYEFENDISI)
//  d.t: zaman (tick)   d.faz: adim fazi   d.vs: yatay hiz (blok/tick)
//  d.vy: dikey hiz     d.dyaw: donus hizi (derece/tick)
```
