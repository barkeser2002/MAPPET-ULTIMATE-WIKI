# gojo_skills.js — cast_blue() (satır 232)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cast_blue-2.md)

```javascript
        // Merkez aura
        spawnFx(w, "endRod",     bx, by, bz, 4, 0.2, 0.2, 0.2, 0.05);
        spawnFx(w, "witchMagic", bx, by, bz, 6, 0.3, 0.3, 0.3, 0.02);
        if (t % 4 === 0) {
            w.playSound("minecraft:block.beacon.ambient", bx, by, bz, 0.7, 1.6);
        }

        t++;
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
