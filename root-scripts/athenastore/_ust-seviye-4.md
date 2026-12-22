# athenastore.js — üst seviye kod

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
        acik: "Omzuna eklenen mavi ışıklı mekanik ek kol; fütüristik bir görünüm.",
        oz: ["Ek kol", "Mavi ışık detayı", "Fütüristik"],
        url: "", morf: ""
    },
    {
        id: "sapka", ad: "Şapka", kat: "Aksesuar", renk: 0xF08A2E,
        acik: "Geniş siperli, amblem detaylı; karakterine zarafet katan şık bir şapka.",
        oz: ["Geniş siper", "Amblem detayı", "Zarif görünüm"],
        url: "", morf: ""
    },
    {
        id: "tavsan", ad: "Tavşan Maskesi", kat: "Aksesuar", renk: 0xF06AA8,
        acik: "Uzun pembe kulaklı, turuncu gözlü gizemli bir tavşan maskesi.",
        oz: ["Uzun kulaklar", "Turuncu gözler", "Gizemli bakış"],
        url: "", morf: ""
    },
    {
        id: "buyukmodel", ad: "Büyük Model", kat: "Büyük Model", renk: 0x3FA0E0,
        acik: "Ekrandan taşan dev boyutlu, çok parçalı, ürkütücü gülümsemeli özel model.",
        oz: ["Dev boyut", "Çok parçalı", "Özel tasarım"],
        url: "", morf: ""
    }
];
var KATEGORILER = ["Aksesuar", "Büyük Model"];
// ---------------------------------------------------
//  GÖRSEL ÇÖZME / ÇİZME
//  Görseller, renk paletli ve satır sıkıştırmalı (RLE) olarak GORSELLER içinde durur.
// ---------------------------------------------------
var PAL_KAR = "0123456789abcdefghijklmnopqrstuvwxyz";
var LEN_KAR = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
// Baykuş (Athena'nın simgesi), 14x14
var BAYKUS = [
    ".GG........GG.",
    ".GGG......GGG.",
    ".GGGGGGGGGGGG.",
    "GGGGGGGGGGGGGG",
    "GGWWWWGGWWWWGG",
    "GGWKKWGGWKKWGG",
    "GGWWWWBBWWWWGG",
    "GGGGGGBBGGGGGG",
    "GGGDGGGGGGDGGG",
    ".GGDDGGGGDDGG.",
```
