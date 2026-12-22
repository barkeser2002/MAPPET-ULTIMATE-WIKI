# seismic.js — scheduleColumn() (satır 82)

[← seismic.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](scheduleColumn-2.md)

```javascript
function scheduleColumn(c, x, groundY, z, dirX, dirZ, stepIndex)
{
    var openDelay = stepIndex * STEP_DELAY;

    c.scheduleScript(openDelay, function(ev)
    {
        var w = ev.getWorld();
        if (!w) return;

        // --- üstte duran canlıları bul, fırlat ve hasar ver ---
        var victims = w.getEntities(x - 0.5, groundY, z - 0.5, x + 1.5, groundY + 3, z + 1.5);

        if (victims)
        {
            for (var v = 0; v < victims.length; v++)
            {
                var victim = victims[v];
                if (!victim) continue;

                var vPos = victim.getPosition();
                var fx = vPos.x - (x + 0.5);
                var fz = vPos.z - (z + 0.5);
                var flen = Math.sqrt(fx * fx + fz * fz);

                if (flen < 0.001)
                {
                    // tam ortadaysa, yarığın gidiş yönüne dik uzağa fırlat
                    fx = -dirZ;
                    fz = dirX;
                    flen = 1;
                }

                victim.setMotion((fx / flen) * LAUNCH_SIDE, LAUNCH_UP, (fz / flen) * LAUNCH_SIDE);
                victim.damage(DAMAGE);
            }
        }

        // --- patlama efekti (görsel + ses) ---
        var explodeParticle = mappet.getParticleType("explode");
        w.spawnParticles(explodeParticle, true, x + 0.5, groundY + 0.5, z + 0.5, 20, 0.3, 0.4, 0.3, 0.02);
        w.playSound(x + 0.5, groundY + 0.5, z + 0.5, "entity.generic.explode", 1.0, 1.0);

        // --- sütunu aç: eski blokları kaydet, sonra hava yap ---
        var savedBlocks = [];
```
