# sonsuzlukeldiveni.js — sakmaAni() (satır 738)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 2) \u015eAK
function sakmaAni(ps, owner)
{
    baslikHerkese(ps, SS + "f" + SS + "l\u2014 \u015eAK \u2014", SS + "7", 0, 25, 25);
    sesHerkese(ps, "minecraft:entity.generic.explode", 1.0, 0.5);
    sesHerkese(ps, "minecraft:entity.lightning.thunder", 1.0, 0.5);
    sesHerkese(ps, "minecraft:entity.wither.death", 0.8, 0.6);

    for (var i = 0; i < ps.length; i++) efektVer(ps[i], "blindness", 40, 0);

    if (owner !== null)
    {
        var w = owner.getWorld();
        var pos = owner.getPosition();

        par(w, "explode", pos.x, pos.y + 1.2, pos.z, 6, 1.5, 1.0, 1.5, 0.0);
        par(w, "endRod", pos.x, pos.y + 1.2, pos.z, 120, 3, 2, 3, 0.4);

        for (var k = 0; k < 90; k++)
        {
            var an = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));

            toz(w, pos.x + Math.sin(ph) * Math.cos(an) * 2.5, pos.y + 1.2 + Math.cos(ph) * 2.5, pos.z + Math.sin(ph) * Math.sin(an) * 2.5, TASLAR[k % 6].c);
        }
    }
}
```
