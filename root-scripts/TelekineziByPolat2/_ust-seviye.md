# TelekineziByPolat2.js — üst seviye kod

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  TELEKINEZI (v3) - SHIFT + calistir = RENK MENUSU | normal calistir = telekinezi ac/kapa
//
//  * Normal calistirinca: telekinezi acilir/kapanir
//  * SHIFT basili tutarak calistirinca: renk menusu acilir
//  * Menude 2 renk secilir (24 hazir renk + HEX kodu). Telekinezide iki renk BIRDEN gorunur.
//  * Renkler HER OYUNCUYA OZELDIR. "Renk Sifirla" iki rengi de beyaza dondurur.
// =====================================================================
var TELEKINEZI_MENZIL    = 20;
var TELEKINEZI_ACI_ESIGI = 15;
var TELEKINEZI_ARALIK    = -1;
var PARTIKUL     = true;
var SES          = true;
var EFEKT_ARALIK = 2;
var BENDEN_PARTIKUL = false;
var ISIN_NOKTA   = 24;
var VARSAYILAN_RENK = 0xffffff;  // beyaz (Renk Sifirla bunu uygular)
// Hazir renk paleti (24 renk): [ad, 0xRRGGBB]
var PALET = [
    ["Kirmizi",      0xff1a1a], ["Koyu Kirmizi", 0x990000], ["Turuncu",   0xff7a00], ["Amber",     0xffb000],
    ["Sari",         0xffee00], ["Limon",        0xa8ff00], ["Yesil",     0x22dd44], ["Koyu Yesil",0x0a7a2a],
    ["Turkuaz",      0x00c9a7], ["Camgobegi",    0x00e5ff], ["Gok Mavisi",0x3aa0ff], ["Mavi",      0x1a3cff],
    ["Lacivert",     0x1a1a99], ["Indigo",       0x5a2cff], ["Mor",       0x9b30ff], ["Eflatun",   0xff2bd6],
    ["Pembe",        0xff7ab8], ["Fusya",        0xff2f6d], ["Beyaz",     0xffffff], ["Gumus",     0xb0b0b0],
    ["Gri",          0x606060], ["Kahverengi",   0x8a5a2b], ["Altin",     0xffd24a], ["Siyah",     0x111111]
];
// ---------------------------------------------------
//  PARTIKUL / SES YARDIMCILARI
// ---------------------------------------------------
var PT_ONBELLEK = {};
```
