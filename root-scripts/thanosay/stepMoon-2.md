# thanosay.js — stepMoon() (satır 509)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](stepMoon.md) · [sonraki](stepMoon-3.md)

```javascript
            abar(pl, mappet.style("light_purple", "bold") + "AY EL\u0130NDE  \u2022  " + left + " sn  \u2022  tekrar bas: FIRLAT");
        }

        if (M.t >= cf.tutmaSn * 20)
        {
            M.ph = "fade";
            M.t = 0;
            mappet.set(NS + "cd." + M.uid, nowMs() + 4000);
        }

        return true;
    }

    if (M.ph === "fade")
    {
        M.t++;
        M.r = cf.boyut * Math.max(0.05, 1 - M.t / 24);
        drawMoon(w, cf, M, false);
        w.spawnParticles(ptype("largesmoke"), true, M.x, M.y, M.z, 10, M.r * 0.6, M.r * 0.6, M.r * 0.6, 0.05);

        return M.t < 24;
    }

    if (M.ph === "fly")
    {
        M.t++;

        var s = Math.min(cf.hiz, 0.9 + M.t * 0.14);
        var tgt = M.tu ? findEntity(c, w, M.tu, {x: M.x, y: M.y, z: M.z}) : null;

        if (tgt)
        {
            var tp = tgt.getPosition();

            M.tx = tp.x;
            M.ty = tp.y + 1;
            M.tz = tp.z;

            var nx = M.tx - M.x, ny = M.ty - M.y, nz = M.tz - M.z;
            var nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;

            M.dx += (nx / nl - M.dx) * cf.yon;
            M.dy += (ny / nl - M.dy) * cf.yon;
            M.dz += (nz / nl - M.dz) * cf.yon;

            var dl = Math.sqrt(M.dx * M.dx + M.dy * M.dy + M.dz * M.dz) || 1;

            M.dx /= dl;
            M.dy /= dl;
            M.dz /= dl;
        }
```
