# codemanmorph.js — üst seviye kod

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    dis: 0xff040203, govde: 0xff0b0406, kart: 0xff140608, kart2: 0xff1d0a0d, kart3: 0xff0a0304,
    cizgi: 0xff4a1218, cizgiAcik: 0xff8f2029, kirmizi: 0xffa8161d, acikKirmizi: 0xffff4545,
    kadin: 0xffd83868, erkek: 0xffc92020, yesil: 0xff39c98d, beyaz: 0xfff6ecec,
    soluk: 0xffc9a0a0, silik: 0xff815c5c, hata: 0xffff6b6b
};
 
var ACI_AYARLARI = [
    { ad: "ON", dist: 2.55, rotY: 0, fov: 34 },
    { ad: "SOL", dist: 2.65, rotY: -65, fov: 35 },
    { ad: "SAG", dist: 2.65, rotY: 65, fov: 35 },
    { ad: "YAKIN", dist: 1.75, rotY: 12, fov: 30 }
];
 
var W = 416, H = 232;
var L = {
    erkek: { x: 14, y: 54, w: 90, h: 22 },
    kadin: { x: 108, y: 54, w: 90, h: 22 },
    onizle: { x: 216, y: 52, w: 186, h: 98 },
    aci: { x: 216, y: 154, w: 91, h: 18 },
    bak: { x: 311, y: 154, w: 91, h: 18 },
    skin: { x: 10, y: 190, w: 290, h: 18 },
    muhur: { x: 306, y: 180, w: 102, h: 28 }
};
 
var TASLAK = {};   // oyuncu -> { cinsiyet, skin, aci, durum, zorunlu }
var KONTROL = {};  // oyuncu -> morphKontrol bekleme kimligi

var HARF = { " ": 4, "!": 2, "'": 2, "(": 4, ")": 4, ",": 2, ".": 2, ":": 2, ";": 2, "I": 4, "[": 4, "]": 4, "i": 2, "l": 3, "t": 4, "f": 5, "k": 5, "|": 2, "/": 6 };
```
