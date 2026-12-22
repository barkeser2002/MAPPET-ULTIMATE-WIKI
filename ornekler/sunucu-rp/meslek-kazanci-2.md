# Örnek: Meslek kazancı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](meslek-kazanci.md) · [sonraki](meslek-kazanci-3.md)

## Kod (devam)

```javascript
var AV = { "minecraft:zombie": 8, "minecraft:skeleton": 10, "minecraft:spider": 8, "minecraft:creeper": 15 };

// Oyuncunun koyduğu bloklar: aynı bloğu koyup kırarak para basılmasın
var KOYULAN_SINIR = 20000;

function koyulanlar()
{
    var k = mappet.get("meslek.koyulan");

    if (!k || k.sayi > KOYULAN_SINIR) { k = { sayi: 0, yer: {} }; mappet.set("meslek.koyulan", k); }

    return k;
}

function yer(c, p)
{
    return p.getDimension() + ":" + Number(c.getValue("x")) + "," + Number(c.getValue("y")) + "," + Number(c.getValue("z"));
}

// Yalnız metası sorulmayan ödemeli bloklar (cevher, kütük) izlenir; ev yapan oyuncu listeyi doldurmaz
function izlenirMi(id)
{
    for (var m in KIRMA) if (KIRMA[m][id] && KIRMA[m][id].meta === undefined) return true;

    return false;
}

function koyuldu(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !izlenirMi(String(c.getValue("block")))) return;

    var k = koyulanlar(), anahtar = yer(c, p);

    if (!k.yer[anahtar]) { k.yer[anahtar] = 1; k.sayi++; }
}
```
