# guctasi.js — tick() (satır 831)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tick.md)

```javascript
                cw.spawnParticles(ptype("smoke"), true, f.x + Math.cos(an) * rr, f.y, f.z + Math.sin(an) * rr, 2, 0.15, 0.05, 0.15, 0);
                cw.spawnParticles(ptype("crit"), true, f.x + Math.cos(an) * rr, f.y + 0.1, f.z + Math.sin(an) * rr, 1, 0.1, 0.05, 0.1, 0.1);
            }
        }

        nfx.push(f);
    }

    mset(NS + "fx", nfx);

    if (nfx.length > 0) work = true;

    if (work) c.scheduleScript("tick", 1);
}
```
