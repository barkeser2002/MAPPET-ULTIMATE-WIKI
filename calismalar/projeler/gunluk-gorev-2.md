# Proje P8: Günlük görevler

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](gunluk-gorev.md) · [sonraki](gunluk-gorev-3.md)

## Adım 1: havuz ve günün görevleri

```javascript
var HAVUZ = [
    { ad: "30 taş kır", tur: "kir", id: "minecraft:stone", adet: 30, odul: ["minecraft:coal", 16] },
    { ad: "20 odun kır", tur: "kir", id: "minecraft:log", adet: 20, odul: ["minecraft:apple", 8] },
    { ad: "5 demir cevheri kır", tur: "kir", id: "minecraft:iron_ore", adet: 5, odul: ["minecraft:iron_ingot", 6] },
    { ad: "10 zombi öldür", tur: "oldur", id: "minecraft:zombie", adet: 10, odul: ["minecraft:gold_ingot", 4] },
    { ad: "8 iskelet öldür", tur: "oldur", id: "minecraft:skeleton", adet: 8, odul: ["minecraft:arrow", 32] },
    { ad: "3 creeper öldür", tur: "oldur", id: "minecraft:creeper", adet: 3, odul: ["minecraft:tnt", 2] }
];

function gunNo() { return Math.floor((Date.now() + 3 * 3600000) / 86400000); }   // Türkiye saatiyle

function gununGorevleri()
{
    var kalan = HAVUZ.slice(), secilen = [], tohum = gunNo();

    while (secilen.length < 3)
    {
        tohum = (tohum * 9301 + 49297) % 233280;
        secilen.push(kalan.splice(tohum % kalan.length, 1)[0]);
    }

    return secilen;
}
```

`Math.random` her çağrıda başka sonuç verir; burada ise aynı gün hep aynı sonuç gerekir. `tohum` satırı küçük bir sözde rastgele üreteçtir: gün numarasından başlar, her adımda karışık görünen ama tekrarlanabilir bir sayı verir. `splice` seçileni listeden çıkardığı için aynı görev iki kez gelmez.
