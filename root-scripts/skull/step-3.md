# skull.js — step() (satır 415)

[← skull.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](step-2.md)

```javascript
            if (fxOn) part(world, T.dust, mouths[i].x, mouths[i].y, mouths[i].z, 1.0, 0.7, 0.6);
        }

        if (fxOn)
        {
            world.spawnParticles(T.flame, true, ax, ay, az, isSalvo ? 12 : 5, 0.25, 0.25, 0.25, 0.02);
            world.spawnParticles(T.smoke, true, ax, ay, az, 1, 0.2, 0.2, 0.2, 0.0);
        }
    }

    if (fxOn && L.age % 24 === 0) snd(world, "minecraft:entity.guardian.attack", F.px, F.py, F.pz, 0.35, 0.6);

    // --- hasar (yarim saniyede bir)
    var dmg = cfg(p, "dmg");

    if (dmg > 0 && (L.age % 10 === 0) && ents)
    {
        var hp2 = dmg * 2 * (isSalvo ? 2 : 1), hitNow = 0;

        for (var k = 0; k < ents.length; k++)
        {
            var t = ents[k];

            if (!validTarget(p, t, mobs, players)) continue;

            var tc = entityCenter(t), tw = t.getWidth() * 0.5 + 0.85, hit = false;

            for (i = 0; i < FORM.length && !hit; i++)
            {
                if (distPointSeg(tc.x, tc.y, tc.z, mouths[i].x, mouths[i].y, mouths[i].z, ax, ay, az) < tw) hit = true;
            }

            if (hit)
            {
                t.damageAs(p, hp2);
                hitNow++;
                L.hits = (L.hits || 0) + 1;

                var nmv = String(t.getName());

                L.names = L.names || [];

                if (L.names.indexOf(nmv) < 0) { L.names.push(nmv); if (L.names.length > 3) L.names.shift(); }
            }
        }

        if (hitNow > 0 && fxOn) snd(world, "minecraft:entity.generic.explode", ax, ay, az, 0.25, 1.6);
    }
}
```
