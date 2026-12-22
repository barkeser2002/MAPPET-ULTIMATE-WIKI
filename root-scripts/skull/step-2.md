# skull.js — step() (satır 415)

[← skull.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](step.md) · [sonraki](step-3.md)

```javascript
        if (rt.isEntity()) hitEnt = rt.getEntity();
    }
    else
    {
        ax = F.px + look.x * range; ay = eyeY + look.y * range; az = F.pz + look.z * range;
    }

    var mobs = cfg(p, "mobs") > 0, players = cfg(p, "players") > 0;
    var ents = null;

    if ((assist && !hitEnt) || (cfg(p, "dmg") > 0 && L.age % 10 === 0))
    {
        if (L.age % 4 === 0 || (L.age % 10 === 0)) ents = scanEntities(world, F.px, eyeY, F.pz, range);
    }

    // nisan yardimi: crosshair'e yakin en uygun canli
    if (assist && !hitEnt)
    {
        if (ents)
        {
            var best = -1, bx = 0, by = 0, bz = 0;

            for (i = 0; i < ents.length; i++)
            {
                var en = ents[i];

                if (!validTarget(p, en, mobs, players)) continue;

                var cc = entityCenter(en);
                var vx = cc.x - F.px, vy = cc.y - eyeY, vz = cc.z - F.pz;
                var d = Math.sqrt(vx * vx + vy * vy + vz * vz);

                if (d < 1 || d > range) continue;

                var cs = (vx * look.x + vy * look.y + vz * look.z) / d;

                if (cs > 0.965 && cs > best) { best = cs; bx = cc.x; by = cc.y; bz = cc.z; }
            }

            if (best > 0) { L.ax = bx; L.ay = by; L.az = bz; L.has = true; }
            else L.has = false;
        }

        if (L.has) { ax = L.ax; ay = L.ay; az = L.az; }
    }
    else if (hitEnt) { var hc = entityCenter(hitEnt); ax = hc.x; ay = hc.y; az = hc.z; L.has = false; }

    // --- isinlari ciz
    if (L.age % BEAM_EVERY[q] === 0)
    {
        for (i = 0; i < FORM.length; i++)
        {
            drawBeam(world, T, mouths[i].x, mouths[i].y, mouths[i].z, ax, ay, az, BEAM_STEP[q], isSalvo);
```
