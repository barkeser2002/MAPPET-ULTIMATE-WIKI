# codemanbilgisayar.js — üst seviye kod

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 4/12 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
    { ad: "Okyanus", bg: 0xff07141a, pan: 0xff0b1d25, pan2: 0xff0f2731, pan3: 0xff15333f, cizgi: 0xff1d4554,
      yazi: 0xffeaf9fd, soluk: 0xff84aab7, vurgu: 0xff0ea5c6, vurgu2: 0xff7ee3f5, iyi: 0xff3ecf8e, kotu: 0xffef5350, uyari: 0xfff5b83d },
    { ad: "Gun Batimi", bg: 0xff17100c, pan: 0xff201610, pan2: 0xff2a1d14, pan3: 0xff36261a, cizgi: 0xff4a3322,
      yazi: 0xfffff6ee, soluk: 0xffc0a38c, vurgu: 0xffe8772e, vurgu2: 0xffffc48f, iyi: 0xff3ecf8e, kotu: 0xffef5350, uyari: 0xfff5d33d }
];

var DUVARLAR = [
    { ad: "Nebula", tur: "nebula", a: 0xff070b1c, b: 0xff1a1446, c: 0xff6d5dfc },
    { ad: "Sehir Gecesi", tur: "sehir", a: 0xff060912, b: 0xff1a2440, c: 0xfff5b83d },
    { ad: "Aurora", tur: "aurora", a: 0xff030d10, b: 0xff0b2a2c, c: 0xff3fe0a0 },
    { ad: "Gun Batimi", tur: "batim", a: 0xff2b0f2e, b: 0xffe8772e, c: 0xffffd27a },
    { ad: "Kizil Ay", tur: "ay", a: 0xff0c0306, b: 0xff3a0a12, c: 0xffd63a3a },
    { ad: "Sade", tur: "sade", a: 0xff0e1320, b: 0xff1d2840, c: 0xff3d7eea }
];

// id, ad, mclib ikonu, karo rengi (ust, alt), masaustu glifi
var UYGULAMALAR = [
    { id: "posta", ad: "Posta", ikon: "bubble", r1: 0xff4f8dff, r2: 0xff2456c9, glif: "zarf" },
    { id: "dosya", ad: "Dosyalar", ikon: "folder", r1: 0xfff7b84b, r2: 0xffc77c12, glif: "klasor" },
    { id: "cizim", ad: "Cizim", ikon: "edit", r1: 0xffff6f91, r2: 0xffc2185b, glif: "firca" },
    { id: "galeri", ad: "Galeri", ikon: "image", r1: 0xff4dd0e1, r2: 0xff00838f, glif: "resim" },
    { id: "haber", ad: "Haberler", ikon: "bookmark", r1: 0xff66d17a, r2: 0xff2e7d32, glif: "gazete" },
    { id: "hesap", ad: "Hesap", ikon: "code", r1: 0xffb39ddb, r2: 0xff5e35b1, glif: "hesap" },
    { id: "mayin", ad: "Mayin", ikon: "maze", r1: 0xff90a4ae, r2: 0xff455a64, glif: "mayin" },
```
