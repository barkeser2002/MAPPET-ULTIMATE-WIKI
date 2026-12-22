# Örnek: Dalga savaşı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](dalga-savasi-2.md) · [sonraki](dalga-savasi-4.md)

## Kod (devamı)

```javascript
function dalgaCikar(c, s, ekip)
{
    s.dalga++;

    var d = DALGALAR[s.dalga], sayac = 0;
    var kat = 1 + Math.max(0, ekip.length - 1) * 0.25;      // her ek oyuncu için %25 fazla düşman

    for (var i = 0; i < d.dusman.length; i++)
    {
        var adet = d.dusman[i][1] === 1 ? 1 : Math.round(d.dusman[i][1] * kat);

        for (var j = 0; j < adet; j++)
        {
            var n = DOGUSLAR[sayac++ % DOGUSLAR.length];
            var npc = c.getWorld().spawnNpc(d.dusman[i][0], n.x + Math.random() * 4 - 2, n.y, n.z + Math.random() * 4 - 2);

            if (!npc) continue;

            s.dusman.push(String(npc.getUniqueId()));
            npc.getEntityData().setInt("dalga", 1);

            if (ekip.length > 0) npc.setTarget(ekip[sayac % ekip.length]);
        }
    }

    for (var k = 0; k < ekip.length; k++)
    {
        ekip[k].sendTitle("§c" + d.ad);
        ekip[k].sendSubtitle("§7Dalga " + (s.dalga + 1) + "/" + DALGALAR.length);
        ekip[k].playStaticSound("minecraft:entity.wither.spawn", 0.4, 1.4);
    }
}
```
