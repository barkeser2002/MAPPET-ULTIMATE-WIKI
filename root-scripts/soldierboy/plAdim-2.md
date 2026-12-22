# soldierboy.js — plAdim() (satır 780)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](plAdim.md) · [sonraki](plAdim-3.md)

```javascript
        sesYakin(ps, rec.x, rec.z, R * 3 + 80, "minecraft:entity.generic.explode", 1.0, 0.5);
        sesYakin(ps, rec.x, rec.z, R * 3 + 80, "minecraft:entity.lightning.thunder", 1.0, 0.5);
        sesYakin(ps, rec.x, rec.z, R * 3 + 80, "minecraft:entity.wither.death", 1.0, 0.5);
        sesYakin(ps, rec.x, rec.z, R * 3 + 80, "minecraft:entity.enderdragon.death", 0.8, 0.5);

        par(w, "explode", rec.x, cy, rec.z, 8, 2, 1.5, 2, 0.0);
        par(w, "flame", rec.x, cy, rec.z, 60, 2.5, 2, 2.5, 0.25);

        // beyaz kure patlamasi
        for (i = 0; i < 160; i++)
        {
            var fa = rnd(0, Math.PI * 2), fp = Math.acos(rnd(-1, 1)), fr = rnd(0.2, 3);

            toz(w, rec.x + Math.sin(fp) * Math.cos(fa) * fr, cy + Math.cos(fp) * fr, rec.z + Math.sin(fp) * Math.sin(fa) * fr, i % 2 ? BEYAZ : SARI);
        }
    }

    var t = age - 20;
    var k2 = clamp(t / T, 0, 1);
    var r = R * (1 - Math.pow(1 - k2, 2.2));       // hizli baslar, yavaslar

    // ---- 3) sok dalgasi
    if (t <= T + 6)
    {
        sokGorseli(w, rec, cy, r, k2, tt);
        sokHasari(c, p, w, rec, ps, cy, r, ayar, st);

        // zemin sarsintisi (yakin oyuncular)
        if (t % 4 === 0)
        {
            for (var s = 0; s < ps.length; s++)
            {
                var sp = ps[s].getPosition();

                if (Math.sqrt(Math.pow(sp.x - rec.x, 2) + Math.pow(sp.z - rec.z, 2)) < R * 1.5) efektVer(ps[s], "nausea", 80, 0);
            }
        }
    }

    // ---- yikim asamalari (%25, %50, %75, %100)
    var esik = [0.25, 0.5, 0.75, 1.0];
```
