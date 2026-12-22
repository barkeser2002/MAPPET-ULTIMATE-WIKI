# eldrixkorku.js — SPEC (satır 514)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](SPEC.md) · [sonraki](SPEC-3.md)

```javascript
            { k: "duman", t: "ack", e: "Duman", y: 8, s: 2, n: 3, v: false, ip: "Etrafında kara duman çıksın" }
        ]
    },
    ses: {
        lw: 138,
        liste: { k: "ses", o: adlar(SESLER), v: "Ayak Sesi (Taş)" },
        yazilar: [
            { k: "ozel", e: "Özel ses kimliği (isteğe bağlı)", y: 176, v: "" }
        ],
        kont: [
            { k: "yon", t: "sec", e: "Yön", y: 0, s: 0, n: 2, o: YONLER, v: Y_ARKA },
            { k: "hareket", t: "sec", e: "Hareket", y: 0, s: 1, n: 2, o: SES_HAREKETLERI, v: HR_SABIT },
            { k: "mesafe", t: "sayi", e: "Mesafe", y: 1, min: 0, max: 60, v: 8 },
            { k: "seviye", t: "sayi", e: "Ses", y: 2, min: 0.1, max: 4, v: 1 },
            { k: "perde", t: "sayi", e: "Perde", y: 3, min: 0.5, max: 2, v: 1 },
            { k: "tekrar", t: "sayi", e: "Tekrar", y: 4, min: 1, max: 60, v: 1, tam: true },
            { k: "aralik", t: "sayi", e: "Aralık (sn)", y: 5, min: 0.1, max: 10, v: 0.5 },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 6, min: 0, max: 300, v: 0 }
        ]
    },
    blok: {
        lw: 138,
        liste: { k: "blok", o: adlar(BLOKLAR), v: "Magma (Lav Görünümü)" },
        yazilar: [
            { k: "ozel", e: "Özel blok (id veya id:meta)", y: 176, v: "" }
        ],
        kont: [
            { k: "sekil", t: "sec", e: "Şekil", y: 0, s: 0, n: 2, o: SEKILLER, v: SK_DUVAR },
            { k: "yon", t: "sec", e: "Yön", y: 0, s: 1, n: 2, o: YONLER, v: Y_ON },
            { k: "mesafe", t: "sayi", e: "Mesafe", y: 1, min: 0, max: 30, v: 3 },
            { k: "genislik", t: "sayi", e: "Genişlik", y: 2, min: 1, max: 15, v: 5, tam: true },
```
