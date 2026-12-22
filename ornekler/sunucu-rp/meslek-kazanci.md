# Örnek: Meslek kazancı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](meslek-kazanci-2.md)

Oyuncunun `rp_meslek` değerine göre iş başına ödeme yapar. Madenci cevher, oduncu kütük kırınca, çiftçi olgun ürün biçince, avcı canavar öldürünce kazanır. Kazanç envanter çubuğunun üstünde görünür ve günlük bir tavanı vardır.

## Kurulum

1. `meslek-kazanci` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `block_break` tetikleyicisine script bloğu ekle: script `meslek-kazanci`, fonksiyon `main`. [Bölge koruma](bolge-koruma.md) gibi kırmayı iptal eden scriptler bundan önce gelsin.
3. `block_place` tetikleyicisine aynı scripti `koyuldu` fonksiyonuyla ekle.
4. `entity_death` tetikleyicisine aynı scripti `oldurme` fonksiyonuyla ekle.

Denemek için `/mp state set <oyuncu> rp_meslek madenci` yaz ve hayatta kalma modunda doğal bir kömür cevheri kır. Aynı cevheri elinle koyup kırarsan para gelmez.

## Kod

İndir: [meslek-kazanci.js](../../raw/ornekler/sunucu-rp/meslek-kazanci.js)

```javascript
// meslek-kazanci.js: mesleğe göre blok kırma ve avlanma kazancı
// Tetikleyiciler: block_break -> main, block_place -> koyuldu, entity_death -> oldurme

var PARA = "rp_para";
var GUNLUK_TAVAN = 3000;           // bir günde bu yolla kazanılabilecek en çok para
var SAAT_FARKI = 3;                // UTC+3

// meta verilirse yalnız o alt tür ödenir (olgun buğdayın metası 7)
var KIRMA = {
    madenci: { "minecraft:coal_ore": { para: 3 }, "minecraft:iron_ore": { para: 6 }, "minecraft:gold_ore": { para: 12 }, "minecraft:diamond_ore": { para: 40 } },
    oduncu: { "minecraft:log": { para: 3 }, "minecraft:log2": { para: 3 } },
    ciftci: { "minecraft:wheat": { para: 4, meta: 7 }, "minecraft:carrots": { para: 4, meta: 7 }, "minecraft:potatoes": { para: 4, meta: 7 } }
};
```
