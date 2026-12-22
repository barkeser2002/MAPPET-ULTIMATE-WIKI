# zihintasi.js — üst seviye kod

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
    { id: "kontrol", ad: "Zihin Kontrol\u00fc", kisa: "Kontrol", ikon: "\u25ce", maliyet: 20, bekle: 3000, renk: 0xffcc33, tip: "Bakt\u0131\u011f\u0131n\u0131 ele ge\u00e7ir: kukla ya da takip\u00e7i yap" },
    { id: "okuma", ad: "Telepati", kisa: "Okuma", ikon: "\u2726", maliyet: 5, bekle: 1500, renk: 0x7df9ff, tip: "Zihnini oku: can, e\u015fya, konum ve d\u00fc\u015f\u00fcnceler" },
    { id: "isin", ad: "Psi\u015fik I\u015f\u0131n", kisa: "I\u015f\u0131n", ikon: "\u26a1", maliyet: 25, bekle: 2500, renk: 0xff9f1c, tip: "Sar\u0131 zihin \u0131\u015f\u0131n\u0131: hasar + sersemletme" },
    { id: "kaldir", ad: "Telekinezi", kisa: "Kald\u0131r", ikon: "\u25b2", maliyet: 15, bekle: 2000, renk: 0xb388ff, tip: "Havaya kald\u0131r, ta\u015f\u0131, tekrar kullan\u0131nca f\u0131rlat" },
    { id: "yanil", ad: "Yan\u0131lsama", kisa: "Yan\u0131lsama", ikon: "\u2601", maliyet: 15, bekle: 3000, renk: 0xff6f91, tip: "Sahte sesler, patlamalar ve g\u00f6lgeler g\u00f6sterir" },
    { id: "ses", ad: "Zihin Sesi", kisa: "Ses", ikon: "\u2709", maliyet: 3, bekle: 1000, renk: 0x69f0ae, tip: "Hedefin zihnine telepatik mesaj f\u0131s\u0131lda" },
    { id: "kalkan", ad: "Zihin Kalkan\u0131", kisa: "Kalkan", ikon: "\u25c6", maliyet: 10, bekle: 1000, renk: 0x4fc3f7, tip: "Zihnini korur; zihin g\u00fc\u00e7leri sana i\u015flemez" }
];
var SS = "\u00a7";
var ALTIN = [1.0, 0.82, 0.12];
var ACIK = [1.0, 0.95, 0.55];
var MAVI = [0.3, 0.65, 1.0];
var PT = {};
var YANIL_SES = ["minecraft:entity.creeper.primed", "minecraft:entity.skeleton.ambient", "minecraft:entity.zombie.ambient", "minecraft:ambient.cave",
```
