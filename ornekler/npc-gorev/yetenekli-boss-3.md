# Örnek: Yetenekli arena boss'u

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](yetenekli-boss-2.md) · [sonraki](yetenekli-boss-4.md)

## Kod (devamı)

```javascript
// Yerdeki halka genişler; vuruş anında havada olan (zıplayan) kurtulur
function sarsinti(c, npc, ekip, kat)
{
    var y = npc.getPosition();

    herkese(ekip, "§6⚠ Yer titriyor! §eZıpla!");

    for (var i = 1; i <= 4; i++) halkaPlanla(c, y, i * 2, i * 7);

    c.scheduleScript(32, function (c)
    {
        if (npc.getHp() <= 0) return;

        c.getWorld().playSound("minecraft:entity.generic.explode", y.x, y.y, y.z, 1.5, 0.6);

        var hedef = arenadakiler(c);

        for (var i = 0; i < hedef.length; i++)
        {
            if (!hedef[i].isOnGround() || uzaklik(hedef[i].getPosition(), y) > 9) continue;

            hedef[i].damageAs(npc, 7 * kat);
            hedef[i].addMotion(0, 0.7, 0);
        }
    });
}

function halkaPlanla(c, y, r, gecikme)
{
    c.scheduleScript(gecikme, function (c) { halka(c, "flame", y, r); });
}
```
