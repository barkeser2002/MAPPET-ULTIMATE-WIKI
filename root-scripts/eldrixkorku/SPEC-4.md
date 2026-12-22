# eldrixkorku.js — SPEC (satır 514)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](SPEC-3.md) · [sonraki](SPEC-5.md)

```javascript
            { k: "sure", t: "sayi", e: "Süre (sn)", y: 1, min: 1, max: MAKS_KILIT_SN, v: 4, tam: true },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 2, min: 0, max: 300, v: 0 },
            { k: "kilit", t: "ack", e: "Kaçış kilidi (ESC yok)", y: 3, s: 0, n: 1, v: true, ip: "Açıkken hedef ESC veya düğmeyle çıkamaz; süre dolunca otomatik kapanır" }
        ]
    },
    etki: {
        lw: 140,
        liste: { k: "etki", o: adlar(ETKILER, "ad"), v: "Mide Bulantısı" },
        acik: { y: 3, h: 84 },
        kont: [
            { k: "sure", t: "sayi", e: "Süre (sn)", y: 0, min: 1, max: 300, v: 10, tam: true },
            { k: "seviye", t: "sayi", e: "Seviye", y: 1, min: 1, max: 10, v: 1, tam: true },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 2, min: 0, max: 300, v: 0 }
        ]
    },
    parcacik: {
        lw: 140,
        liste: { k: "parcacik", o: adlar(PARCACIKLAR), v: "Duman" },
        kont: [
            { k: "yon", t: "sec", e: "Yön", y: 0, s: 0, n: 1, o: YONLER, v: Y_ON },
            { k: "mesafe", t: "sayi", e: "Mesafe", y: 1, min: 0, max: 30, v: 3 },
            { k: "yuk", t: "sayi", e: "Yükseklik", y: 2, min: -3, max: 10, v: 1 },
            { k: "adet", t: "sayi", e: "Adet", y: 3, min: 1, max: 400, v: 30, tam: true },
            { k: "yayilim", t: "sayi", e: "Yayılma", y: 4, min: 0, max: 5, v: 0.5 },
            { k: "tekrar", t: "sayi", e: "Tekrar", y: 5, min: 1, max: 40, v: 1, tam: true },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 6, min: 0, max: 300, v: 0 }
        ]
    },
    gosteri: {
        lw: 146,
        liste: { k: "show", o: [], v: "" },
        yazilar: [],
        kont: []
    },
    skin: {
```
