# thanosay.js — stepMoon() (satır 509)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](stepMoon-2.md) · [sonraki](stepMoon-4.md)

```javascript
        M.x += M.dx * s;
        M.y += M.dy * s;
        M.z += M.dz * s;
        M.r = cf.boyut;
        drawMoon(w, cf, M, true);
        w.spawnParticles(ptype("flame"), true, M.x - M.dx * M.r, M.y - M.dy * M.r, M.z - M.dz * M.r, 25, M.r * 0.5, M.r * 0.5, M.r * 0.5, 0.06);
        w.spawnParticles(ptype("largesmoke"), true, M.x - M.dx * M.r * 1.5, M.y - M.dy * M.r * 1.5, M.z - M.dz * M.r * 1.5, 18, M.r * 0.5, M.r * 0.5, M.r * 0.5, 0.03);

        if (M.t % 6 === 0) snd(w, "minecraft:entity.generic.explode", M.x, M.y, M.z, 1.2, 0.5);

        // carpma kontrolleri
        var P = null, direct = null;
        var dxT = M.tx - M.x, dyT = M.ty - M.y, dzT = M.tz - M.z;
        var dT = Math.sqrt(dxT * dxT + dyT * dyT + dzT * dzT);
        var list = w.getEntities(M.x, M.y, M.z, M.r + 2);

        for (i = 0; i < list.size(); i++)
        {
            var e = list.get(i);

            if (String(e.getUniqueId()) === M.uid || !livingOk(e, cf)) continue;

            var ep = e.getPosition();
            var ddx = ep.x - M.x, ddy = ep.y + 1 - M.y, ddz = ep.z - M.z;

            if (Math.sqrt(ddx * ddx + ddy * ddy + ddz * ddz) <= M.r + 1.0)
            {
                direct = e;
                P = {x: M.x, y: M.y, z: M.z};

                break;
            }
        }

        if (!P && dT <= s + 0.8)
        {
            P = {x: M.tx, y: M.ty, z: M.tz};
        }

        if (!P && M.t > 240) P = {x: M.x, y: M.y, z: M.z};

        if (P)
        {
            impact(c, cf, M, pl, P, direct);
            M.ph = "boom";
            M.bt = 0;
            M.px = P.x;
            M.py = P.y;
            M.pz = P.z;
        }

        return true;
    }
```
