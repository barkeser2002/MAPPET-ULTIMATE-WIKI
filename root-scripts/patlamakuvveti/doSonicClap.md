# patlamakuvveti.js — doSonicClap() (satır 64)

[← patlamakuvveti.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](doSonicClap-2.md)

```javascript
function doSonicClap(c)
{
    var world   = c.getWorld();
    var subject = c.getSubject();

    var x = c.getValue("clapX");
    var y = c.getValue("clapY");
    var z = c.getValue("clapZ");

    var cx = Math.floor(x);
    var cy = Math.floor(y);
    var cz = Math.floor(z);

    // ---- 1) Ses + particle efekti (sonic boom hissi) ----
    world.playSound("minecraft:entity.generic.explode", x, y, z, 2.0, 0.6);
    world.playSound("minecraft:entity.lightning.thunder", x, y, z, 1.0, 1.6);

    var burst = mappet.getParticleType("explode");
    world.spawnParticles(burst, true, x, y, z, 1, 0, 0, 0, 0);

    var ring = mappet.getParticleType("cloud");
    world.spawnParticles(ring, true, x, y, z, 60, RADIUS * 0.6, 0.5, RADIUS * 0.6, 0.35);

    // ---- 2) Yarıçap içindeki tüm canlılara 120 hasar + itme ----
    var entities = world.getEntities(x, y, z, RADIUS);

    for (var i = 0; i < entities.size(); i++)
    {
        var entity = entities.get(i);

        if (!AFFECT_CASTER && subject && entity.isSame(subject))
        {
            continue;
        }

        entity.damage(DAMAGE);

        var epos = entity.getPosition();
        var dx = epos.x - x;
        var dy = epos.y - y;
        var dz = epos.z - z;
        var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < 0.1)
        {
            dist = 0.1;
        }

        entity.addMotion((dx / dist) * KNOCKBACK, 0.4, (dz / dist) * KNOCKBACK);
    }

    // ---- 3) Yarıçap içindeki (küre şeklinde) blokları kaydet ve kaldır ----
    var savedBlocks = [];
```
