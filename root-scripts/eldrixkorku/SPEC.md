# eldrixkorku.js — SPEC (satır 514)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](SPEC-2.md)

```javascript
var SPEC = {
    golge: {
        lw: 138,
        liste: { k: "morf", o: adlar(MORFLAR), v: "Gölge İnsan" },
        yazilar: [
            { k: "skin", e: "Skin (ad/@hedef/URL)", y: 132, v: "", lib: true },
            { k: "nbt", e: "Özel NBT / klon adı  |  Morph seç →", y: 158, v: "", picker: true },
            { k: "host", e: "Konak oyuncu (üstüne giydir)", y: 184, v: "" }
        ],
        kont: [
            { k: "yon", t: "sec", e: "Yön", y: 0, s: 0, n: 2, o: YONLER, v: Y_ARKA },
            { k: "hareket", t: "sec", e: "Hareket", y: 0, s: 1, n: 2, o: HAREKETLER, v: HR_SABIT },
            { k: "mesafe", t: "sayi", e: "Mesafe", y: 1, min: 0, max: 60, v: 6 },
            { k: "yuk", t: "sayi", e: "Yükseklik", y: 2, min: -10, max: 30, v: 0 },
            { k: "sure", t: "sayi", e: "Süre (sn)", y: 3, min: 1, max: 300, v: 15, tam: true },
            { k: "adet", t: "sayi", e: "Adet", y: 4, min: 1, max: MAKS_ADET, v: 1, tam: true },
            { k: "hiz", t: "sayi", e: "Hız (b/sn)", y: 5, min: 0.5, max: 12, v: 3 },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 6, min: 0, max: 300, v: 0 },
            { k: "bak", t: "ack", e: "Bak", y: 7, s: 0, n: 3, v: true, ip: "Hedefe doğru baksın" },
            { k: "takip", t: "ack", e: "Takip", y: 7, s: 1, n: 3, v: false, ip: "Hedef hareket edince onu izlesin" },
            { k: "zemin", t: "ack", e: "Zemin", y: 7, s: 2, n: 3, v: true, ip: "Zemine otursun" },
            { k: "kaybol", t: "ack", e: "Kaybol", y: 8, s: 0, n: 3, v: false, ip: "Hedef ona bakınca duman olup yok olur" },
            { k: "ayak", t: "ack", e: "Adım", y: 8, s: 1, n: 3, v: false, ip: "Hareket ederken ayak sesi çıkarsın" },
```
