# Örnek: Market menüsü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](market-menusu-2.md)

Tetik bloğuna ya da NPC'ye tıklayan oyuncuya market menüsü açar. Oyuncu listeden ürün seçer, 1 ya da 16 tane alır, elindekinin birini ya da hepsini satar. Ürünler ve fiyatlar scriptin başındaki `URUNLER` tablosundadır, ödeme `rp_para` ile yapılır.

## Kurulum

1. `market-menusu` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Dükkâna bir tetik bloğu koy ve sağ tık alanına script bloğu ekle: script `market-menusu`, fonksiyon `main`. Satıcı NPC kullanacaksan aynı bloğu NPC'nin etkileşim tetikleyicisine ekle.
3. Oyuncuların parası olsun diye [cüzdan](cuzdan.md) scriptini kur.

Denemek için bloğa sağ tıkla (yaratıcı modda eğilerek), listeden Ekmek seç ve "1 al" düğmesine bas.

## Kod

İndir: [market-menusu.js](../../raw/ornekler/sunucu-rp/market-menusu.js)

```javascript
// market-menusu.js: tabloyla tanımlanan alış ve satış marketi (para: rp_para)
// Tetikleyici: tetik bloğu ya da NPC tıklaması -> main

var PARA = "rp_para";

// al: oyuncunun ödeyeceği, sat: oyuncunun alacağı birim fiyat. 0 = o yön kapalı
var URUNLER = [
    { id: "minecraft:bread",          meta: 0, ad: "Ekmek",        al: 8,   sat: 2 },
    { id: "minecraft:cooked_beef",    meta: 0, ad: "Biftek",       al: 15,  sat: 5 },
    { id: "minecraft:torch",          meta: 0, ad: "Meşale",       al: 3,   sat: 0 },
    { id: "minecraft:planks",         meta: 0, ad: "Meşe tahta",   al: 4,   sat: 1 },
    { id: "minecraft:iron_ingot",     meta: 0, ad: "Demir külçe",  al: 60,  sat: 35 },
    { id: "minecraft:diamond",        meta: 0, ad: "Elmas",        al: 900, sat: 500 }
];
```
