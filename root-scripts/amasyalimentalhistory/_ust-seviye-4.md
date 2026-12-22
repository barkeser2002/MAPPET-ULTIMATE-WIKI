# amasyalimentalhistory.js — üst seviye kod

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
    // Bölge adları: konumlar bu kutulara göre isimlendirilir. d: boyut (0 Ana Dünya, -1 Nether, 1 End)
    bolgeler: [
        // { ad: "Başkent", x1: -200, z1: -200, x2: 200, z2: 200, d: 0 }
    ]
};
// Olay kategorileri: ad, renk, akış (o: önemli | r: rutin)
var KAT = {
    dogum: { ad: "İLK ADIM", renk: 0xe8b84a, a: "o" },
    ani: { ad: "ANI", renk: 0xc77dff, a: "o" },
    olum: { ad: "ÖLÜM", renk: 0xe5484d, a: "o" },
    oldurme: { ad: "SAVAŞ", renk: 0xf5793a, a: "o" },
    ceza: { ad: "SİCİL", renk: 0xff6b9a, a: "o" },
    rp: { ad: "RP", renk: 0x4fd1c5, a: "o" },
    gorev: { ad: "GÖREV", renk: 0x7be07b, a: "o" },
    giris: { ad: "GİRİŞ", renk: 0x5b8def, a: "r" },
    cikis: { ad: "ÇIKIŞ", renk: 0x4a6bb8, a: "r" },
    sohbet: { ad: "SÖZ", renk: 0xd9d9d9, a: "r" },
    mekan: { ad: "MEKÂN", renk: 0x2fb89a, a: "r" },
    sifreli: { ad: "ŞİFRELİ", renk: 0x555b6e, a: "o" }
};
// Film filtreleri: [anahtar, ad, kategoriler]
var FILTRELER = [
    ["hepsi", "Hepsi", null],
    ["ani", "Anılar", ["ani", "sifreli", "dogum"]],
    ["savas", "Savaş", ["olum", "oldurme", "ceza"]],
    ["yasam", "Yaşam", ["giris", "cikis", "mekan", "rp", "gorev"]],
    ["soz", "Söz", ["sohbet"]]
];
var GIZLILIK = ["", "Sıradan", "Gizli", "Çok Gizli"];
// ---- ekran ----
var W = 470, H = 272, SB = 92, CX = 100, CW = 362;
var C_MOR = 0xb057ff, C_CYAN = 0x4fd1c5, C_ARKA = 0x0a0814, C_YAN = 0x07050f, C_KART = 0x15112a, C_CIZGI = 0x2d2650;
var C_YAZI = 0xe9e6f5, C_SOLUK = 0x8d86ad, C_YESIL = 0x3fae6a, C_KIRMIZI = 0xd9534f, C_TURUNCU = 0xe08a3c, C_SECILI = 0x241b4d;
var C_DUGME = 0x2a2250, C_ALTIN = 0xe8b84a;
```
