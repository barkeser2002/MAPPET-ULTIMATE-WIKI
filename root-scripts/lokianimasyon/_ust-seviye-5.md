# lokianimasyon.js — üst seviye kod

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
var EFEKT = true;             // Par\u00e7ac\u0131k efektleri (ye\u015fil-alt\u0131n sihir, iz, kopyalar)
var SES = true;               // Sesler
var HIZ_GOSTER = false;       // true: actionbar'a h\u0131zlar\u0131 yazar (e\u015fikleri ayarlamak i\u00e7in)
var DEBUG = false;            // true: durum de\u011fi\u015fimlerini actionbar'a yazar
// Oyuncu hi\u00e7bir morph'ta de\u011filse ve okunam\u0131yorsa kullan\u0131lacak yedek morph (bo\u015f = kullanma)
var YEDEK_MORPH = '';
var K_AKTIF = "loki_aktif";   // Oyuncu state: paket a\u00e7\u0131k m\u0131
var K_LOOP = "loki_loop";     // Oyuncu state: d\u00f6ng\u00fc kimli\u011fi
var K_NABIZ = "loki_nabiz";   // Oyuncu state: d\u00f6ng\u00fcn\u00fcn son \u00e7al\u0131\u015fma zaman\u0131
var K_ORIJ = "loki_orijinal"; // Oyuncu state: paketten \u00f6nceki morph (geri d\u00f6nmek i\u00e7in)
// Varsay\u0131lan Alex/Steve pozu (morph'ta CustomPose yoksa kullan\u0131l\u0131r)
var UZUV_SIRASI = ["anchor", "body", "head", "left_arm", "right_arm", "left_leg", "right_leg", "bodywear", "left_armwear", "right_armwear", "left_legwear", "right_legwear", "outer"];
var ALEX_P = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0],
    left_arm: [5.5, -2, 0], right_arm: [-5.5, -2, 0], left_leg: [2, -12, 0], right_leg: [-2, -12, 0],
    bodywear: [0, -6, 0], left_armwear: [0, -4, 0], right_armwear: [0, -4, 0],
    left_legwear: [0, -6, 0], right_legwear: [0, -6, 0], outer: [0, 4, 0]
};
// ---------------------------------------------------
//  POZ PARAMETRELER\u0130 (niyet cinsinden; i\u015faretler yazarken uygulan\u0131r)
//   ay: kal\u00e7a y\u00fcksekli\u011fi (piksel)      arx/ary/arz: g\u00f6vde+bacak e\u011fimi (anchor): \u00f6ne / d\u00f6nme / yana yatma
```
