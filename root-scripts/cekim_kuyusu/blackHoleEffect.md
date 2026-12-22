# cekim_kuyusu.js — blackHoleEffect() (satır 261)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
/* Karadelik görseli: karanlık çekirdek + girdap diski */
function blackHoleEffect(world, cx, cy, cz)
{
    spawnParticle(world, "SMOKE_NORMAL", cx, cy, cz, 25, 0.8, 0.8, 0.8, 0.01);
    spawnParticle(world, "SPELL_WITCH", cx, cy, cz, 10, 0.5, 0.5, 0.5, 0.01);
    spawnParticle(world, "ENCHANTMENT_TABLE", cx, cy, cz, 8, 1.2, 0.8, 1.2, 0.02);

    var disk = getParticle("PORTAL");
    var core = getParticle("END_ROD");

    var i;
    var angle;
    var radius;
    var x;
    var y;
    var z;

    if (disk)
    {
        for (i = 0; i < 40; i++)
        {
            angle = (Math.PI * 2 / 40) * i;
            radius = 2.2 + Math.random() * 1.8;

            x = cx + Math.cos(angle) * radius;
            z = cz + Math.sin(angle) * radius;
            y = cy + (Math.random() - 0.5) * 0.8;

            world.spawnParticles(disk, true, x, y, z, 1, 0, 0.02, 0, 0);
        }
    }

    if (core)
    {
        for (i = 0; i < 20; i++)
        {
            angle = (Math.PI * 2 / 20) * i;
            radius = 1.2 + Math.random() * 0.8;

            x = cx + Math.cos(angle) * radius;
            z = cz + Math.sin(angle) * radius;
            y = cy + (Math.random() - 0.5) * 2.2;

            world.spawnParticles(core, true, x, y, z, 1, 0, 0.02, 0, 0);
        }
    }
}
```
