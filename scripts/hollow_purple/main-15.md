# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 15/15 · [önceki](main-14.md)

```javascript
            world.playSound("minecraft:entity.enderman.teleport", px, py, pz, VOL_BIG, 0.1);
            spawnFx("largesmoke", px, py, pz, 200, 4.0, 4.0, 4.0, 0.08);
            spawnFx("endRod",     px, py, pz, 100, 2.0, 2.0, 2.0, 0.7);
            // 80 tick (4 sn) sonra dalga dalga geri yükle
            ctx.scheduleScript(80, function(c2) { restoreBatch(c2, 0); });
            return;
        }

        pt++;
        ctx.scheduleScript(1, purpleLoop);
    }

    // ---------- BAŞLAT ----------
    c.scheduleScript(1, chargeLoop);
}
```
