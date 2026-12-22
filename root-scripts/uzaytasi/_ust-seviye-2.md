# uzaytasi.js — üst seviye kod

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
    portalIzinSn: 1.5,              // aynı varlığın portaldan tekrar geçme bekleme süresi
    kafesMaxKisi: 12                // kafes başına en fazla hapsedilen varlık
};
var YETENEKLER = {
    blink: { ad: "Işınlanma", maliyet: 8, bekleme: 600 },
    cek: { ad: "Uzay Çek", maliyet: 15, bekleme: 1500 },
    yer: { ad: "Yer Değiştir", maliyet: 15, bekleme: 1500 },
    portal: { ad: "Portal", maliyet: 30, bekleme: 2000 },
    kuyu: { ad: "Çekim Kuyusu", maliyet: 35, bekleme: 3000 },
    kafes: { ad: "Uzay Kafesi", maliyet: 40, bekleme: 3000 },
    boyut: { ad: "Boyut Kapısı", maliyet: 25, bekleme: 2000 },
    konum: { ad: "Konuma Işınlan", maliyet: 10, bekleme: 1000 },
    geri: { ad: "Geri Dön", maliyet: 5, bekleme: 800 }
};
var PORTAL_BOYUTLARI = [["Küçük", 1.3], ["Orta", 1.8], ["Büyük", 2.5]];
var PORTAL_SURELERI = [["15 sn", 15], ["30 sn", 30], ["60 sn", 60], ["2 dk", 120], ["Sınırsız", 0]];
var EFEKT_STILLERI = [
    { ad: "Tesseract", p: ["endRod", "portal"] },
    { ad: "Mor Boşluk", p: ["portal", "witchMagic"] },
    { ad: "Kıvılcım", p: ["fireworksSpark", "crit"] },
    { ad: "Efektsiz", p: [] }
];
var BOYUTLAR = [["Ana Dünya", 0], ["Nether", -1], ["End", 1]];
var MAKS_KONUM = 20;
var MAKS_GECMIS = 6;
// =====================================================================
//   ARAYÜZ ÇATISI
// =====================================================================
var W = 470, H = 272, SB = 96, CX = 104, CW = 358;
var C_ARKA = 0x050a1a, C_YAN = 0x030712, C_KART = 0x0d1832, C_CIZGI = 0x1d3a6b, C_MAVI = 0x2ec4ff, C_MOR = 0x7b5cff, C_ALTIN = 0xf2c14e;
```
