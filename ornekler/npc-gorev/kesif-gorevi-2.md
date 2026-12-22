# Örnek: Keşif defteri

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](kesif-gorevi.md) · [sonraki](kesif-gorevi-3.md)

## Kod (devamı)

```javascript
function tik(c)
{
    var oyuncular = c.getServer().getAllPlayers();

    for (var i = 0; i < oyuncular.size(); i++)
    {
        var p = oyuncular.get(i);

        if (p.getDimension() !== 0 || p.getGameMode() === 3) continue;      // yalnız ana dünya, izleyici modu hariç

        var y = p.getPosition();

        for (var j = 0; j < YERLER.length; j++)
        {
            var n = YERLER[j], dx = y.x - n.x, dy = y.y - n.y, dz = y.z - n.z;

            if (dx * dx + dy * dy + dz * dz <= n.r * n.r && !p.getStates().has("kesif." + n.id)) bulundu(c, p, n);
        }
    }
}

function bulundu(c, p, n)
{
    p.getStates().setNumber("kesif." + n.id, 1);
    p.sendTitleDurations(10, 50, 20);
    p.sendSubtitle("§7" + n.not);
    p.sendTitle("§b" + n.ad);
    p.addXp(n.xp);
    p.playStaticSound("minecraft:ui.toast.in", 1, 0.8);

    var adet = bulunan(p);

    p.send("§b✦ §fYeni yer keşfedildi: §b" + n.ad + " §8(" + adet + "/" + YERLER.length + ")");

    if (adet < YERLER.length || p.getStates().getNumber("kesif_odul") === 1) return;

    p.getStates().setNumber("kesif_odul", 1);
    p.giveItem(mappet.createItem(HEPSI.esya, HEPSI.adet), true, true);
    p.playStaticSound("minecraft:ui.toast.challenge_complete", 1, 1);
    c.send("§b✦ §f" + p.getName() + " haritadaki bütün gizli yerleri buldu!");
    p.send("§a" + HEPSI.yazi);
}

function bulunan(p)
{
    var n = 0;

    for (var i = 0; i < YERLER.length; i++)
    {
        if (p.getStates().has("kesif." + YERLER[i].id)) n++;
    }

    return n;
}
```
