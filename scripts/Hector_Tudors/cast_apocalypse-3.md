# Hector_Tudors.js — cast_apocalypse() (satır 536)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cast_apocalypse-2.md)

```javascript
            fx(ww, "largesmoke", px, py, pz, 200, 5, 5, 5, 0.08);
            ww.playSound("minecraft:entity.lightning.thunder", px, py, pz, 6, 0.5);
            nextEx += 16;
        }
        if (pt % 2 === 0) ww.playSound("minecraft:entity.wither.shoot", px, py, pz, 3, 0.4);
        if (dist >= MAX) { boom(ww, px, py, pz, 9.0); return; }
        pt++; ctx.scheduleScript(1, beam);
    }
    c.scheduleScript(1, charge);
}
```
