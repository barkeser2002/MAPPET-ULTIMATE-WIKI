# bariskeser_skills.js — cast_apocalypse() (satır 539)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cast_apocalypse-2.md)

```javascript
            boom(ww, px, py, pz, 8.0);
            fx(ww, "hugeexplosion", px, py, pz, 6, 1, 1, 1, 0.1);
            fx(ww, "largesmoke", px, py, pz, 200, 5, 5, 5, 0.08);
            ww.playSound("minecraft:entity.lightning.thunder", px, py, pz, 6, 0.5);
            nextEx += 16;
        }
        if (pt % 2 === 0) ww.playSound("minecraft:entity.wither.shoot", px, py, pz, 3, 0.4);
        if (dist >= MAX) { boom(ww, px, py, pz, 9.0, [0.55, 0.20, 0.70]); try { clearAtmosphere(ctx, caster, 60); } catch (eA) {} return; }
        pt++; ctx.scheduleScript(1, beam);
    }
    c.scheduleScript(1, charge);
}
```
