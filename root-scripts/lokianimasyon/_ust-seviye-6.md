# lokianimasyon.js — üst seviye kod

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
//   bx/by/bz: g\u00f6vde (sadece burulma ve yana sallanma \u00f6nerilir)   hx/hy/hz: kafa (hz = yana yatma)
//   rax/ray/raz: sa\u011f kol (ileri kald\u0131r / d\u00f6nme / d\u0131\u015fa a\u00e7)         lax...: sol kol
//   rlx/rly/rlz: sa\u011f bacak (ileri / d\u00f6nme / d\u0131\u015fa a\u00e7)              llx...: sol bacak
//   ka: 0..1 "eller arkada" a\u011f\u0131rl\u0131\u011f\u0131             kom: 0..1 \u00f6ne e\u011filirken bacaklar\u0131 dik tutma oran\u0131
//   tb: 1 ise karakterin kendi pozu taban al\u0131n\u0131r
// ---------------------------------------------------
var PARAMETRELER = ["tb", "ka", "kom", "ay", "arx", "ary", "arz", "bx", "by", "bz", "hx", "hy", "hz", "rax", "ray", "raz", "lax", "lay", "laz", "rlx", "rly", "rlz", "llx", "lly", "llz"];
// ---------------------------------------------------
//  AN\u0130MASYONLAR (LOK\u0130)
//  d.t: zaman (tick)   d.faz: ad\u0131m faz\u0131   d.vs: yatay h\u0131z (blok/tick)
//  d.vy: dikey h\u0131z     d.dyaw: d\u00f6n\u00fc\u015f h\u0131z\u0131 (derece/tick)
//  \u00d6ne e\u011filmeler anchor ile yap\u0131l\u0131r; bacaklar "kom" ile dik tutulur (g\u00f6vde-bacak kopmaz).
// ---------------------------------------------------
var DURUM_ADLARI = {
    bekle: "Kibirli Duru\u015f", yuru: "Sal\u0131na Y\u00fcr\u00fcy\u00fc\u015f", kosu: "K\u0131vrak Sprint", egil: "Sinsi Av", egil_yuru: "Sinsi Y\u00fcr\u00fcy\u00fc\u015f",
    hover: "Sei\u00f0r B\u00fcy\u00fcs\u00fc", ucus: "S\u00fcz\u00fcl\u00fc\u015f", hizli: "H\u0131zl\u0131 U\u00e7u\u015f", yukselis: "G\u00f6ky\u00fcz\u00fcn\u00fc \u0130\u015faret", dalis: "Dal\u0131\u015f", slam: "S\u0130H\u0130RL\u0130 \u0130N\u0130\u015e + KOPYALAR",
```
