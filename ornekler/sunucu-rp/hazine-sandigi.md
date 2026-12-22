# Örnek: Hazine sandığı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](hazine-sandigi-2.md)

30 dakikada bir `YERLER` listesinden bir nokta seçer ve ipucunu herkese yazar. Oyuncular 10 dakika içinde sandığı bulmaya çalışır. Sandığı ilk açanın adı duyurulur, bir dakika sonra sandık kaldırılır.

## Kurulum

1. Mappet panelinde `hazine-sandigi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `YERLER` listesine kendi haritandan noktalar yaz. Nokta boş olmalı, altında dolu bir blok bulunmalı.
3. Ayarlardaki `server_tick` tetikleyicisine script bloğu ekle: script `hazine-sandigi`, fonksiyon `main`, `Frequency` 20.
4. `block_interact` tetikleyicisine aynı scripti `acildi` fonksiyonuyla ekle.

Denemek için `ARA_DK` değerini 1 yap, duyuruyu bekle ve ipucundaki noktaya git.

## Kod

İndir: [hazine-sandigi.js](../../raw/ornekler/sunucu-rp/hazine-sandigi.js)

```javascript
// hazine-sandigi.js: aralıklarla rastgele bir noktada ganimet sandığı çıkarır, ipucu duyurur
// Tetikleyiciler: server_tick (Frequency 20) -> main, block_interact -> acildi

var ARA_DK = 30, OMUR_DK = 10;

// Sandığın çıkabileceği yerler: hava bloğu, altı dolu olmalı
var YERLER = [
    { x: 120, y: 70, z: -40, ipucu: "Değirmenin arkasında" },
    { x: -65, y: 64, z: 210, ipucu: "Eski iskelede" },
    { x: 300, y: 82, z: 95, ipucu: "Tepedeki mezarlıkta" }
];

// [eşya, en az, en çok, şans]. İlk satırın şansı 1: sandık hiç boş çıkmaz
var GANIMET = [
    ["minecraft:gold_ingot", 2, 8, 1],
    ["minecraft:emerald", 1, 4, 0.6],
    ["minecraft:diamond", 1, 2, 0.3],
    ["minecraft:golden_apple", 1, 1, 0.25]
];

var HAVA = "minecraft:air", SANDIK = "minecraft:chest";
var KAYIT = "rp_hazine", ESKI = "rp_hazine_eski";
```
