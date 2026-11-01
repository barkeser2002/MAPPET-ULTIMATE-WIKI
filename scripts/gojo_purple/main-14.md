# gojo_purple.js — main() (satır 9)

[← gojo_purple.js](index.md) · [← Master](../../wiki.md)

Parça 14/14 · [önceki](main-13.md)

```javascript
        world.playSound("minecraft:block.beacon.deactivate", px, py, pz, VOL_AMB, 0.4 + impStep * 0.05);

        impStep++;
        ctx.scheduleScript(1, implosionLoop);
    }

    // ---------- BAŞLA -----------------------------------------------
    c.scheduleScript(1, chargeLoop);
}
```
