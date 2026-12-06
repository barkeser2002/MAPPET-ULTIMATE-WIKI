# codemankasilma.js — üst seviye kod

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    dis: 0xff050203, govde: 0xff0c0305, kart: 0xff160508, kartAcik: 0xff22080c,
    koyuKutu: 0xff080203, cizgi: 0xff591117, cizgiParlak: 0xffb51d29,
    koyuKirmizi: 0xff7a0d16, parlakKirmizi: 0xffff2e43,
    hazir: 0xff2ec4b6, hazirKoyu: 0xff114b46,
    beyaz: 0xfffff5f6, soluk: 0xffe0b1b6, silik: 0xff8f5d63, hata: 0xffff5c5c
};
 
var W = 400, H = 232;
var B_AL = { x: 8, y: 190, w: 384, h: 20 };
 
var DURUM = {};   // oyuncu -> son durum mesaji (bellekte)
var SAYAC = {};   // oyuncu -> geri sayim dongusu kimligi

var HARF = { " ": 4, "!": 2, "'": 2, "(": 4, ")": 4, ",": 2, ".": 2, ":": 2, ";": 2, "I": 4, "[": 4, "]": 4, "i": 2, "l": 3, "t": 4, "f": 5, "k": 5, "|": 2 };
// Bekleme zamani SUNUCU state'inde "<anahtar>_<uuid>" olarak tutulur:
// Mohist'te oyuncu state'i boyut degisiminde silinip tekrar alinabiliyordu.
var SS = null;
```
