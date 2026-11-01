# ezoic_viltrumite.js — doStomp() (satır 674)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](doStomp-2.md)

```javascript
                var ga = (gi / gpts) * Math.PI * 2;
                var gx = cx + Math.cos(ga) * gr;
                var gz = cz + Math.sin(ga) * gr;
                spawnFx(sw, "cloud",         gx, cy+0.15, gz, 2, 0.05, 0.02, 0.05, 0.01);
                spawnFx(sw, "fireworksSpark", gx, cy+0.1,  gz, 1, 0, 0, 0, 0.02);
            }
            if (wt % 2 === 0) {
                sw.playSound("minecraft:entity.blaze.shoot", cx, cy, cz, 0.6, 1.5 - gr*0.06);
            }
            wt++;
            sc.scheduleScript(1, groundWave);
        }
        ctx.scheduleScript(1, groundWave);
    }
    c.scheduleScript(3, stompWait);
}
```
