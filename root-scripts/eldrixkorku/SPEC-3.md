# eldrixkorku.js — SPEC (satır 514)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](SPEC-2.md) · [sonraki](SPEC-4.md)

```javascript
            { k: "yukseklik", t: "sayi", e: "Yükseklik", y: 3, min: 1, max: 10, v: 3, tam: true },
            { k: "sure", t: "sayi", e: "Süre (sn)", y: 4, min: 1, max: 300, v: 20, tam: true },
            { k: "gec", t: "sayi", e: "Gecikme (sn)", y: 5, min: 0, max: 300, v: 0 },
            { k: "ses", t: "ack", e: "Yerleşme sesi", y: 6, s: 0, n: 1, v: true, ip: "Blok belirirken yerleştirme sesi çal" }
        ]
    },
    mesaj: {
        lw: 0,
        kont: [
            { k: "tur", t: "sec", e: "Tür", y: 0, s: 0, n: 2, o: TURLER, v: MT_SOHBET },
            { k: "olum", t: "sec", e: "Ölüm", y: 0, s: 1, n: 2, o: adlar(OLUMLER), v: 0 },
            { k: "isim", t: "yazi", e: "Gönderen", y: 1, v: "Herobrine", max: 24 },
            { k: "mesaj", t: "yazi", e: "Mesaj", y: 2, v: "Arkana bak...", max: 120 },
            { k: "alt", t: "yazi", e: "Alt başlık", y: 3, v: "", max: 80 },
            { k: "sure", t: "sayi", e: "Süre", y: 4, s: 0, n: 2, min: 1, max: 30, v: 3, tam: true },
            { k: "gec", t: "sayi", e: "Gecik.", y: 4, s: 1, n: 2, min: 0, max: 300, v: 0 },
            { k: "hazir", t: "sec", e: "Hazır", y: 5, s: 0, n: 1, o: HAZIR_MESAJLAR, v: 0 },
            { k: "bozuk", t: "ack", e: "Bozuk yazı", y: 6, s: 0, n: 2, v: false, ip: "Bazı kelimeler titreyen bozuk yazıya dönüşsün" },
            { k: "daktilo", t: "ack", e: "Daktilo", y: 6, s: 1, n: 2, v: false, ip: "Başlık ve Action Bar harf harf yazılsın" }
        ]
    },
    ekran: {
        lw: 140,
        liste: { k: "sahne", o: SAHNE_ADLARI, v: "Glitch" },
        acik: { y: 4, h: 80 },
        kont: [
            { k: "metin", t: "yazi", e: "Metin", y: 0, v: "", max: 160, lw: 38 },
```
