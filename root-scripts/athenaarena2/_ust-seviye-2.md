# athenaarena2.js — üst seviye kod

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
var IMG_BASE = "";                              // yuksek cozunurluklu resimlerin klasor URL'si (opsiyonel)
var PW = 480, PH = 300;
var CATS = [
    { name: "T\u00fcm\u00fc", short: "T\u00fcm\u00fc", color: 0xe8c35a, icon: "all" },
    { name: "Aksesuarlar", short: "Aksesuarlar", color: 0x26c6da, icon: "acc" },
    { name: "B\u00fcy\u00fck Modeller", short: "Modeller", color: 0xab47bc, icon: "model" },
    { name: "Favorilerim", short: "Favorilerim", color: 0xff5252, icon: "fav" }
];
// cat: 1 = aksesuar, 2 = buyuk model.   views: ayni urunun farkli acilardan resimleri
var ITEMS = [
    { id: "cape", name: ["Pelerin"], cat: 1, tag: "AKSESUAR", col: 0xe53935,
      views: [{ k: "cape", n: "Arka", file: "pelerin.png", img: "" }, { k: "cape2", n: "\u00d6n", file: "pelerin_on.png", img: "" }],
      desc: "Omuzlar\u0131ndan yere s\u00fc\u015f\u00fclen koyu k\u0131rm\u0131z\u0131 kadife pelerin. Her ad\u0131mda karakterine asil bir hava katar.",
      feats: ["Asil ve g\u00f6steri\u015fli", "Her k\u0131yafetle uyumlu"] },
    { id: "eyes", name: ["Parlak G\u00f6z"], cat: 1, tag: "AKSESUAR", col: 0xeceff1,
      views: [{ k: "eyes", n: "", file: "parlak_goz.png", img: "" }],
      desc: "Karanl\u0131kta bile \u0131\u015f\u0131ldayan bembeyaz g\u00f6zler. Gece her bak\u0131\u015f\u0131n dikkat \u00e7eker.",
      feats: ["I\u015f\u0131ldayan bak\u0131\u015flar", "Gizemli g\u00f6r\u00fcn\u00fcm"] },
    { id: "horns", name: ["Boynuz"], cat: 1, tag: "AKSESUAR", col: 0xff5252,
      views: [{ k: "horns", n: "", file: "boynuz.png", img: "" }],
      desc: "Ba\u015f\u0131na yerle\u015fen k\u0131z\u0131l \u015feytan boynuzlar\u0131. Korkutucu ve bir o kadar karizmatik.",
```
