# eldrixkorku.js — üst seviye kod

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 10/11 · [önceki](_ust-seviye-9.md) · [sonraki](_ust-seviye-11.md)

```javascript
    "Sistem Uyarısı": "Sahte sistem penceresi. Satırları | ile ayır.",
    "Çökme Raporu": "Sahte Minecraft çökme raporu ekranı."
};
// [anahtar, ad, genişlik]
var SEKMELER = [
    ["golge", "Gölge", 44], ["ses", "Ses", 36], ["blok", "Blok", 40], ["mesaj", "Mesaj", 44],
    ["ekran", "Ekran", 42], ["etki", "Etki", 38], ["parcacik", "Parçacık", 62], ["gosteri", "Gösteri", 52],
    ["skin", "Skin", 38]
];
var PICKER_BOS_NBT = '{Name:"item"}';   // morph secici bos iken gosterilen yer tutucu (secim sayilmaz)
// Ad -> { yap, plan(sureTick, satirSayisi) -> {n: kare sayısı, t: kare aralığı (tick)} }
// n * t, sureTick'i aşmaz; son kare süre dolana kadar ekranda kalır.
var SAHNELER = {
    "Kanlı Ekran": { yap: sahne_kan, plan: function (s) { return { n: aralikKare(s, 6, 2, 600), t: 6 }; } },
    "Glitch": { yap: sahne_glitch, plan: function (s) { return { n: aralikKare(s, GLITCH_ARALIK, 2, 600), t: GLITCH_ARALIK }; } },
    "Karanlık Fısıltı": { yap: sahne_karanlik, plan: function (s, satir) { var n = satir + 1; return { n: n, t: Math.max(4, Math.floor(s / n)) }; } },
    "Gözler": { yap: sahne_gozler, plan: function (s) { return { n: 9, t: Math.max(3, Math.floor(s / 9)) }; } },
    "Büyük Göz": { yap: sahne_buyukgoz, plan: function (s) { return { n: aralikKare(s, 4, 8, 600), t: 4 }; } },
    "Fener Karanlığı": { yap: sahne_fener, plan: function (s) { return { n: aralikKare(s, 4, 6, 600), t: 4 }; } },
    "Çatlak Ekran": { yap: sahne_catlak, plan: function (s) { return { n: 7, t: 2 }; } },
    "Beyaz Flaş": { yap: sahne_flas, plan: function (s) { return { n: 6, t: 2 }; } },
    "Ölüm Ekranı": { yap: sahne_olum, plan: function (s) { return { n: 1, t: 1 }; } },
```
