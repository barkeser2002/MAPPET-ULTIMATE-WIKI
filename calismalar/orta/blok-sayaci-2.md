# Çalışma O9: Madenci sayacı ve ödül eşikleri

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](blok-sayaci.md) · [sonraki](blok-sayaci-3.md)

## Çözüm

```javascript
var PUAN = {
    "minecraft:coal_ore": 1,
    "minecraft:iron_ore": 3,
    "minecraft:gold_ore": 5,
    "minecraft:diamond_ore": 20
};

var ESIKLER = [
    { puan: 100, esya: "minecraft:iron_pickaxe", adet: 1, ad: "Çırak" },
    { puan: 500, esya: "minecraft:gold_ingot", adet: 16, ad: "Kalfa" },
    { puan: 2000, esya: "minecraft:diamond", adet: 8, ad: "Usta" }
];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getGameMode() !== 0) return;

    var blok = String(c.getValue("block"));

    if (!PUAN.hasOwnProperty(blok)) return;

    var yeni = p.getStates().add("maden_puan", PUAN[blok]);
    var eski = yeni - PUAN[blok];

    p.sendActionBar("§7Madenci puanı §e" + yeni + " §8(+" + PUAN[blok] + ")");

    for (var i = 0; i < ESIKLER.length; i++)
    {
        if (eski < ESIKLER[i].puan && yeni >= ESIKLER[i].puan) odul(c, p, ESIKLER[i]);
    }
}

function odul(c, p, e)
{
    p.giveItem(mappet.createItem(e.esya, e.adet));
    p.sendTitle("§6" + e.ad);
    p.sendSubtitle("§7" + e.puan + " madenci puanı");
    c.send("§6" + p.getName() + " §emadencilikte §6" + e.ad + " §eoldu!");
}
```
