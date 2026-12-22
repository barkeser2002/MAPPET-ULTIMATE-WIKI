# Örnek: Günlük görev panosu

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](gunluk-gorev-panosu.md) · [sonraki](gunluk-gorev-panosu-3.md)

## Kod (devamı)

```javascript
var HAVUZ = [
    { tur: "olum", hedef: ["minecraft:zombie"],    adet: 15, yazi: "15 zombi temizle",       esya: "minecraft:emerald", odul: 3 },
    { tur: "olum", hedef: ["minecraft:skeleton"],  adet: 10, yazi: "10 iskelet avla",        esya: "minecraft:emerald", odul: 3 },
    { tur: "olum", hedef: ["minecraft:spider", "minecraft:cave_spider"], adet: 8, yazi: "8 örümcek ez", esya: "minecraft:emerald", odul: 2 },
    { tur: "olum", hedef: ["haydut"],              adet: 5,  yazi: "5 haydut yakala",        esya: "minecraft:emerald", odul: 5 },
    { tur: "kir",  hedef: ["minecraft:coal_ore"],  adet: 20, yazi: "20 kömür madeni kaz",    esya: "minecraft:iron_ingot", odul: 8 },
    { tur: "kir",  hedef: ["minecraft:log", "minecraft:log2"], adet: 32, yazi: "32 kütük kes", esya: "minecraft:bread", odul: 16 },
    { tur: "kir",  hedef: ["minecraft:wheat"],     adet: 40, yazi: "40 buğday biç",          esya: "minecraft:golden_carrot", odul: 6 }
];

function bugun()
{
    return Math.floor((Date.now() + 3 * 3600000) / 86400000);       // Türkiye saatiyle gün numarası
}

// Gün numarasından türetilen karıştırma: herkes aynı günde aynı görevleri görür
function bugunkuler()
{
    var tohum = bugun() * 7919 + 17;
    var kalan = HAVUZ.slice(0), sonuc = [];

    while (sonuc.length < GUNLUK_ADET && kalan.length > 0)
    {
        tohum = (tohum * 1103 + 12345) % 1000003;
        sonuc.push(kalan.splice(tohum % kalan.length, 1)[0]);
    }

    return sonuc;
}
```
